"use client"

import { useEffect, useState } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

export default function TokenPriceChart({ address, days }: { address: string; days: number }) {
  const [prices, setPrices] = useState<any[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window === "undefined") return // ✅ don't fetch during SSR

    async function fetchPrices() {
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/ethereum/contract/${address}/market_chart/?vs_currency=usd&days=${days}`
        )

        if (!res.ok) {
          throw new Error(`CoinGecko error: ${res.status}`)
        }

        const json = await res.json()

        if (!json.prices) {
          throw new Error("No price data found")
        }

        const formatted = json.prices.map((p: any) => ({
          time: new Date(p[0]).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
          price: p[1],
        }))

        setPrices(formatted)
      } catch (err: any) {
        setError(err.message)
      }
    }

    fetchPrices()
  }, [address, days])

  if (error) return <p className="text-red-500">⚠️ {error}</p>
  if (prices.length === 0) return <p>Loading chart...</p>

  return (
    <div className="p-4 border rounded shadow">
      <h2 className="text-lg font-bold mb-2">Price Chart ({days}d)</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={prices}>
          <XAxis dataKey="time" hide />
          <YAxis domain={["auto", "auto"]} />
          <Tooltip />
          <Line type="monotone" dataKey="price" stroke="#2563eb" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
