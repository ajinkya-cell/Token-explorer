"use client"

import { useEffect, useState } from "react"

export default function TokenHolders({ address }: { address: string }) {
  const [holders, setHolders] = useState<any[]>([])
  const [holdersCount, setHoldersCount] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchHolders() {
      try {
        const res = await fetch(
          `https://api.ethplorer.io/getTokenInfo/${address}?apiKey=freekey`
        )

        if (!res.ok) throw new Error(`API error: ${res.status}`)

        const data = await res.json()

        if (!data.holdersCount) throw new Error("No holder count found")

        setHoldersCount(data.holdersCount)

        // Fetch top 10 holders separately
        const resTop = await fetch(
          `https://api.ethplorer.io/getTopTokenHolders/${address}?apiKey=freekey&limit=10`
        )
        const dataTop = await resTop.json()

        if (!dataTop.holders) throw new Error("No top holders found")

        setHolders(dataTop.holders)
      } catch (err: any) {
        setError(err.message)
      }
    }

    if (address) {
      fetchHolders()
    }
  }, [address])

  if (error) return <p className="text-red-500">⚠️ {error}</p>
  if (!holdersCount && holders.length === 0) return <p>Loading holders...</p>

  return (
    <div className="p-4 border rounded shadow space-y-2">
      <h2 className="text-lg font-bold">Token Holders</h2>
      {holdersCount !== null && (
        <p className="text-sm text-gray-600">
          📊 Total Holders: <span className="font-semibold">{holdersCount.toLocaleString()}</span>
        </p>
      )}
      <h3 className="text-md font-semibold mt-2">Top 10 Holders</h3>
      <ul className="space-y-1">
        {holders.map((h, i) => (
          <li key={i} className="text-sm">
            #{i + 1} → {h.address.slice(0, 6)}...{h.address.slice(-4)} |{" "}
            <span className="font-semibold">
              {Number(h.balance).toLocaleString()} tokens
            </span>{" "}
            ({h.share.toFixed(2)}%)
          </li>
        ))}
      </ul>
    </div>
  )
}
