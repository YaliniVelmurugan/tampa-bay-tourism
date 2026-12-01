// Current conditions in Tampa from Open-Meteo (https://open-meteo.com).
//
// The API needs no key and sends CORS headers, so — unlike the That's So Tampa events feed —
// this works straight from the browser in dev and in a static production build, with no proxy.

export type WeatherCondition =
  | 'clear'
  | 'partly-cloudy'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'thunderstorm'
  | 'snow'

export type CurrentWeather = {
  fahrenheit: number
  celsius: number
  condition: WeatherCondition
  /** Short description of the sky, e.g. "Partly cloudy". */
  label: string
  isDay: boolean
}

/** Downtown Tampa. */
const TAMPA = { latitude: 27.9506, longitude: -82.4572 }

const ENDPOINT =
  `https://api.open-meteo.com/v1/forecast?latitude=${TAMPA.latitude}&longitude=${TAMPA.longitude}` +
  '&current=temperature_2m,is_day,weather_code&temperature_unit=fahrenheit&timezone=America%2FNew_York'

/** How often the badge re-reads the feed. Open-Meteo updates roughly every 15 minutes. */
export const WEATHER_REFRESH_MS = 10 * 60 * 1000

// WMO weather interpretation codes, as documented by Open-Meteo.
const weatherCodes: Record<number, { condition: WeatherCondition; label: string }> = {
  0: { condition: 'clear', label: 'Clear sky' },
  1: { condition: 'clear', label: 'Mainly clear' },
  2: { condition: 'partly-cloudy', label: 'Partly cloudy' },
  3: { condition: 'cloudy', label: 'Overcast' },
  45: { condition: 'fog', label: 'Fog' },
  48: { condition: 'fog', label: 'Freezing fog' },
  51: { condition: 'drizzle', label: 'Light drizzle' },
  53: { condition: 'drizzle', label: 'Drizzle' },
  55: { condition: 'drizzle', label: 'Heavy drizzle' },
  56: { condition: 'drizzle', label: 'Freezing drizzle' },
  57: { condition: 'drizzle', label: 'Freezing drizzle' },
  61: { condition: 'rain', label: 'Light rain' },
  63: { condition: 'rain', label: 'Rain' },
  65: { condition: 'rain', label: 'Heavy rain' },
  66: { condition: 'rain', label: 'Freezing rain' },
  67: { condition: 'rain', label: 'Freezing rain' },
  71: { condition: 'snow', label: 'Light snow' },
  73: { condition: 'snow', label: 'Snow' },
  75: { condition: 'snow', label: 'Heavy snow' },
  77: { condition: 'snow', label: 'Snow grains' },
  80: { condition: 'rain', label: 'Light showers' },
  81: { condition: 'rain', label: 'Showers' },
  82: { condition: 'rain', label: 'Heavy showers' },
  85: { condition: 'snow', label: 'Snow showers' },
  86: { condition: 'snow', label: 'Snow showers' },
  95: { condition: 'thunderstorm', label: 'Thunderstorm' },
  96: { condition: 'thunderstorm', label: 'Thunderstorm with hail' },
  99: { condition: 'thunderstorm', label: 'Thunderstorm with hail' },
}

const shortLabels: Record<WeatherCondition, string> = {
  clear: 'Sunny',
  'partly-cloudy': 'Partly cloudy',
  cloudy: 'Cloudy',
  fog: 'Foggy',
  drizzle: 'Drizzly',
  rain: 'Rainy',
  thunderstorm: 'Stormy',
  snow: 'Snowy',
}

/** One word for the "84° & Sunny" line. "Sunny" only makes sense in daylight. */
export function shortCondition(weather: CurrentWeather): string {
  if (weather.condition === 'clear') return weather.isDay ? 'Sunny' : 'Clear'
  return shortLabels[weather.condition]
}

type CurrentReading = { temperature_2m: number; is_day: number; weather_code: number }

function isCurrentReading(value: unknown): value is CurrentReading {
  if (typeof value !== 'object' || value === null) return false
  const record = value as Record<string, unknown>
  return (
    typeof record.temperature_2m === 'number' &&
    typeof record.is_day === 'number' &&
    typeof record.weather_code === 'number'
  )
}

export async function fetchCurrentWeather(signal: AbortSignal): Promise<CurrentWeather> {
  const response = await fetch(ENDPOINT, { signal })
  if (!response.ok) throw new Error(`Weather request failed with ${response.status}`)

  const payload: unknown = await response.json()
  const current = (payload as { current?: unknown } | null)?.current
  if (!isCurrentReading(current)) throw new Error('Unexpected weather response from Open-Meteo')

  const { condition, label } = weatherCodes[current.weather_code] ?? {
    condition: 'cloudy' as const,
    label: 'Tampa weather',
  }

  return {
    fahrenheit: Math.round(current.temperature_2m),
    celsius: Math.round(((current.temperature_2m - 32) * 5) / 9),
    condition,
    label,
    isDay: current.is_day === 1,
  }
}
