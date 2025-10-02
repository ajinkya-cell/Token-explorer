"use client"

import { useEffect, useState } from "react"

export default function TokenMarketInfo({ address }: { address: string }) {
  const [data, setData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window === "undefined") return // ✅ block SSR fetch

    async function fetchData() {
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/ethereum/contract/${address}`
        )

        if (!res.ok) throw new Error(`CoinGecko error: ${res.status}`)

        const json = await res.json()

        if (!json.market_data) throw new Error("No market data found")

        setData(json.market_data)
      } catch (err: any) {
        setError(err.message)
      }
    }

    fetchData()
  }, [address])

  if (error) return <p className="text-red-500">⚠️ {error}</p>
  if (!data) return <p>Loading market info...</p>

  return (
    <div className="p-4 border rounded shadow space-y-2">
      <h2 className="text-lg font-bold">Market Info</h2>
      <p>
        💵 Price (USD):{" "}
        <span className="font-semibold">${data.current_price.usd.toLocaleString()}</span>
      </p>
      <p>
        📊 Market Cap:{" "}
        <span className="font-semibold">${data.market_cap.usd.toLocaleString()}</span>
      </p>
    </div>
  )
}
