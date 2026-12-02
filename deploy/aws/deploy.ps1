<#
  Builds the site and publishes it to AWS: a private S3 bucket behind CloudFront (HTTPS).
  Run it from the repository root:   powershell -File deploy/aws/deploy.ps1

  It needs working AWS credentials in your own terminal (aws configure, or aws sso login).
  Re-run it any time to publish a new version. The address stays the same.
#>
param(
  [string]$StackName = 'tampa-bay-visitors-bureau',
  [string]$Region = 'us-east-1'
)

$ErrorActionPreference = 'Stop'
$template = Join-Path $PSScriptRoot 'template.yaml'

function Invoke-Aws {
  & aws @args
  if ($LASTEXITCODE -ne 0) { throw "aws $($args -join ' ') failed (exit $LASTEXITCODE)" }
}

Write-Host '1/6 Checking AWS credentials...'
Invoke-Aws sts get-caller-identity --region $Region --query 'Account' --output text | Out-Null

Write-Host '2/6 Building the site...'
& pnpm build
if ($LASTEXITCODE -ne 0) { throw 'pnpm build failed' }

Write-Host '3/6 Creating or updating the AWS stack (this takes a few minutes the first time)...'
Invoke-Aws cloudformation deploy --template-file $template --stack-name $StackName --region $Region --no-fail-on-empty-changeset

$outputs = & aws cloudformation describe-stacks --stack-name $StackName --region $Region --query 'Stacks[0].Outputs' --output json | ConvertFrom-Json
$bucket = ($outputs | Where-Object OutputKey -eq 'BucketName').OutputValue
$distribution = ($outputs | Where-Object OutputKey -eq 'DistributionId').OutputValue
$url = ($outputs | Where-Object OutputKey -eq 'SiteUrl').OutputValue

Write-Host '4/6 Uploading files...'
# Hashed build files never change under the same name, so browsers may keep them for a year.
Invoke-Aws s3 sync dist/assets "s3://$bucket/assets" --delete --cache-control 'public,max-age=31536000,immutable' --region $Region
# Photos and other static files keep their names between versions, so they get a day.
Invoke-Aws s3 sync dist "s3://$bucket" --delete --exclude 'assets/*' --exclude 'index.html' --cache-control 'public,max-age=86400' --region $Region
# The page itself is always fetched fresh so a new version appears straight away.
Invoke-Aws s3 cp dist/index.html "s3://$bucket/index.html" --cache-control 'no-cache' --content-type 'text/html; charset=utf-8' --region $Region

Write-Host '5/6 Clearing the CloudFront cache...'
Invoke-Aws cloudfront create-invalidation --distribution-id $distribution --paths '/*' --query 'Invalidation.Id' --output text

Write-Host '6/6 Done.'
Write-Host "Public address: $url"
