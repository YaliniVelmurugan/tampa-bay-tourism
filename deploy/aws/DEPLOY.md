# Hosting on AWS

The live site is **https://tampabayvisitorsbureau.com** (also `www.`). It is the static `dist/` folder in a private S3
bucket, served by CloudFront over HTTPS. The live setup was made by hand in the AWS console; this file records it.

## What is set up

| Piece | Setting |
|---|---|
| S3 bucket | Private (Block all public access on). CloudFront reads it through an origin access control and a bucket policy. |
| CloudFront distribution | `fbla-web`, domain `d2io7db5vcou15.cloudfront.net`, default root object `index.html`, HTTP → HTTPS redirect |
| Error pages | 403 and 404 → `/index.html`, response code 200, error caching TTL 0 (the app reads the address itself) |
| Events proxy | Origin `thatssotampa.com` (HTTPS only); behaviour `/api/tampa-events`; policies CachingDisabled + AllViewerExceptHostHeader; viewer-request function `events-rewrite` |
| Domain | `tampabayvisitorsbureau.com` and `www.` registered in Route 53; ACM certificate (DNS validated, us-east-1); A and AAAA alias records to the distribution |

The `events-rewrite` function (CloudFront Functions, runtime cloudfront-js-2.0, published and attached to the viewer
request):

```js
function handler(event) {
  var request = event.request;
  request.uri = '/wp-json/tribe/events/v1/events';
  return request;
}
```

The browser calls `/api/tampa-events?…`; CloudFront sends the query string on and rewrites the path, as `vite.config.ts` does
in development. Do not use the CachingOptimized policy on this behaviour: it ignores query strings, so every search
would get the same answer.

## Publish a change

1. Build: `pnpm build` (makes `dist/`).
2. In the S3 console open the bucket → **Upload** → add the contents of `dist/` (`index.html`, `assets/`, `images/`) and
   overwrite. `index.html` must stay at the top level. Delete old files in `assets/` if you like; hashed names mean old
   ones are simply unused.
3. In CloudFront → the distribution → **Invalidations** → **Create invalidation** with `/*`.
4. Wait a minute, then open the site and a deep page such as `/festivals`.

## Check it

Home page, `/festivals`, `/events` (the list should fill in) and a nonsense address (should show the site's own "Page
not found"). From a terminal, `curl -s https://tampabayvisitorsbureau.com/api/tampa-events?per_page=1` should print JSON.
If a computer says the name cannot be found right after a change, it is holding an old DNS answer: wait, or flush DNS.

## If something breaks

- **"AccessDenied" XML:** the bucket policy is missing or the origin points at the S3 website endpoint; or the 403/404
  error pages are not set.
- **Blank page:** `index.html` is not at the top of the bucket, or the old page is cached (invalidate `/*`).
- **Events show an error but the rest works:** the function is not published or not attached to the `/api/tampa-events`
  behaviour, or the behaviour sits below the default one.
- **Browser warns about the certificate:** the certificate does not cover the name being used; both names must be on it.

## Infrastructure as code (not used)

`template.yaml` (CloudFormation) and `deploy.ps1` describe the same bucket, distribution, error pages and events proxy.
They were written but never run, because the live site was built by hand. If you adopt them, run them in a fresh stack, not
over the hand-made one, and fix anything the first deploy reports.

## Cost and safety

The site uses S3 and CloudFront (free plan) plus a Route 53 hosted zone (about $0.50 a month) and the yearly domain fee.
Never put AWS access keys in this repository or in chat; use `aws configure` or SSO in your own terminal.
