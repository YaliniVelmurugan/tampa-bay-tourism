import { useEffect, useState } from 'react'
import { WEATHER_REFRESH_MS, fetchCurrentWeather, shortCondition, type CurrentWeather, type WeatherCondition } from './tampaWeather'

const cloud = <path d="M7 18h9.5a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 7.2 12 3 3 0 0 0 7 18Z" />

function WeatherGlyph({ condition, isDay, className }: { condition: WeatherCondition; isDay: boolean; className?: string }) {
  const glyphs: Record<WeatherCondition, React.ReactNode> = {
    clear: isDay ? (
      <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>
    ) : (
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
    ),
    'partly-cloudy': <><circle cx="8" cy="7.5" r="2.4" /><path d="M8 2.8V1.8M3.3 7.5h-1M4.6 4.1l-.7-.7M11.4 4.1l.7-.7" />{cloud}</>,
    cloudy: <>{cloud}</>,
    fog: <><path d="M6 20.5h12M8 23h8" />{cloud}</>,
    drizzle: <><path d="M9 20v1.4M13 20v1.4M17 20v1.4" />{cloud}</>,
    rain: <><path d="m9.4 19.8-1 2.4M13.4 19.8l-1 2.4M17.4 19.8l-1 2.4" />{cloud}</>,
    thunderstorm: <><path d="m12.6 18.6-2 2.7h2l-.9 2.2" />{cloud}</>,
    snow: <><path d="M9.5 20.4v.01M13.5 20.4v.01M11.5 22.6v.01M15.5 22.6v.01" />{cloud}</>,
  }

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {glyphs[condition]}
    </svg>
  )
}

/**
 * The "Right now in Tampa" card, driven by live conditions from Open-Meteo: read on mount and
 * refreshed every 10 minutes. It renders nothing until the first reading arrives, and nothing at all
 * if the feed is unavailable, so the page never shows a stale or invented temperature.
 */
export default function WeatherCard({ className = '' }: { className?: string }) {
  const [weather, setWeather] = useState<CurrentWeather | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    const load = () => {
      fetchCurrentWeather(controller.signal)
        .then(setWeather)
        .catch(() => {
          /* leave the card hidden: the photo reads fine without it */
        })
    }

    load()
    const timer = setInterval(load, WEATHER_REFRESH_MS)
    return () => {
      controller.abort()
      clearInterval(timer)
    }
  }, [])

  if (!weather) return null

  return (
    <div
      className={`rounded-xl bg-[#ffcf63] px-5 py-3 text-[#113b3d] shadow-lg ${className}`}
      title={`${weather.fahrenheit}°F / ${weather.celsius}°C in Tampa — ${weather.label}`}
    >
      <p className="text-[9px] font-bold tracking-[.18em]">RIGHT NOW IN TAMPA</p>
      <p className="mt-1 flex items-center gap-2 font-display text-2xl">
        <WeatherGlyph condition={weather.condition} isDay={weather.isDay} className="h-5 w-5 shrink-0" />
        {weather.fahrenheit}° &amp; {shortCondition(weather)}
      </p>
    </div>
  )
}
