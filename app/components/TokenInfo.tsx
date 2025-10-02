"use client"

import { useEffect, useState } from "react"
import { Copy } from "lucide-react"

export default function TokenInfo({ address }: { address: string }) {
  const [info, setInfo] = useState<any>(null) // Ethplorer data
  const [cgInfo, setCgInfo] = useState<any>(null) // CoinGecko data
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    async function fetchInfo() {
      try {
        // 1️⃣ Fetch Ethplorer token info (supply, decimals)
        const res = await fetch(
          `https://api.ethplorer.io/getTokenInfo/${address}?apiKey=freekey`
        )
        if (!res.ok) throw new Error(`Ethplorer API error: ${res.status}`)
        const data = await res.json()
        setInfo(data)

        // 2️⃣ Fetch CoinGecko token info (logo, price)
        const resCg = await fetch(
          `https://api.coingecko.com/api/v3/coins/ethereum/contract/${address}`
        )
        if (!resCg.ok) throw new Error(`CoinGecko API error: ${resCg.status}`)
        const dataCg = await resCg.json()
        setCgInfo(dataCg)
      } catch (err: any) {
        setError(err.message)
      }
    }

    if (address) fetchInfo()
  }, [address])

  function copyAddress() {
    navigator.clipboard.writeText(address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (error) return <p className="text-red-500">⚠️ {error}</p>
  if (!info || !cgInfo) return <p>Loading token info...</p>

  return (
    <div className="p-4 border rounded shadow space-y-3">
      {/* Token Header */}
      <div className="flex items-center space-x-3">
        {cgInfo.image?.large && (
          <img
            src={cgInfo.image.large}
            alt={info.name}
            className="w-12 h-12 rounded-full border"
          />
        )}
        <div>
          <h2 className="text-xl font-bold">
            {info.name} ({info.symbol})
          </h2>
          <p className="text-gray-600 text-sm">
            Decimals: {info.decimals || "N/A"}
          </p>
        </div>
      </div>

      {/* Contract Address with Copy */}
      <div className="flex items-center space-x-2">
        <p className="text-sm break-all">
          <span className="font-semibold">Contract:</span> {address}
        </p>
        <button
          onClick={copyAddress}
          className="p-1 rounded bg-gray-100 hover:bg-gray-200"
          title="Copy contract address"
        >
          <Copy size={16} />
        </button>
        {copied && <span className="text-green-600 text-xs">Copied!</span>}
      </div>

      {/* Supply Info */}
      <div>
        <p>
          <span className="font-semibold">Total Supply:</span>{" "}
          {info.totalSupply
            ? Number(info.totalSupply / 10 ** info.decimals).toLocaleString()
            : "N/A"}
        </p>
      </div>

      {/* Market Info */}
      {cgInfo.market_data && (
        <div>
          <p>
            <span className="font-semibold">Price (USD):</span>{" "}
            ${cgInfo.market_data.current_price.usd.toLocaleString()}
          </p>
          <p>
            <span className="font-semibold">Market Cap:</span>{" "}
            ${cgInfo.market_data.market_cap.usd.toLocaleString()}
          </p>
        </div>
      )}
    </div>
  )
}
