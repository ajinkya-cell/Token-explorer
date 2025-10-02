"use client"

import { useEffect, useState } from "react"

const ETHERSCAN_API_KEY = "VZFDUWB3YGQ1YCDKTCU1D6DDSS"

export default function TokenTransfers({ address }: { address: string }) {
  const [txs, setTxs] = useState<any[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchTransfers() {
      try {
        const res = await fetch(
          `https://api.etherscan.io/api?module=account&action=tokentx&contractaddress=${address}&page=1&offset=10&sort=desc&apikey=${ETHERSCAN_API_KEY}`
        )

        if (!res.ok) throw new Error(`API error: ${res.status}`)

        const data = await res.json()

        if (!Array.isArray(data.result)) throw new Error("No transfer data found")

        setTxs(data.result)
      } catch (err: any) {
        setError(err.message)
      }
    }

    if (address) {
      fetchTransfers()
    }
  }, [address])

  if (error) return <p className="text-red-500">⚠️ {error}</p>
  if (txs.length === 0) return <p>Loading transfers...</p>

  return (
    <div className="p-4 border rounded shadow space-y-2">
      <h2 className="text-lg font-bold">Recent Transfers</h2>
      <ul className="space-y-1">
        {txs.map((tx, i) => (
          <li key={i} className="text-xs">
            <span className="font-semibold">From:</span>{" "}
            {tx.from.slice(0, 6)}...{tx.from.slice(-4)} →{" "}
            <span className="font-semibold">To:</span>{" "}
            {tx.to.slice(0, 6)}...{tx.to.slice(-4)} |{" "}
            <span className="font-semibold">Value:</span>{" "}
            {Number(tx.value) / 10 ** Number(tx.tokenDecimal)} {tx.tokenSymbol}
          </li>
        ))}
      </ul>
    </div>
  )
}
