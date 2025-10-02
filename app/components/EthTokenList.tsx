"use client"

import { useEffect, useState } from "react"

interface Token {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap_rank: number
}

export default function EthereumTokenList({ top = 10 }: { top?: number }) {
  const [tokens, setTokens] = useState<Token[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchTokens() {
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${top}&page=1&sparkline=false&category=ethereum-ecosystem`
        )
        if (!res.ok) throw new Error(`API error: ${res.status}`)
        const data = await res.json()
        setTokens(data)
      } catch (err: any) {
        setError(err.message)
      }
    }

    fetchTokens()
  }, [top])

  if (error) return <p className="text-red-500">⚠️ {error}</p>
  if (!tokens.length) return <p>Loading tokens...</p>

  return (
    <div className="p-4 space-y-3">
      <h2 className="text-xl font-bold mb-2">Popular Ethereum Tokens</h2>
      <ul className="space-y-2">
        {tokens.map((token, i) => (
          <li
            key={token.id}
            className="flex items-center justify-between p-2 border rounded hover:bg-gray-50 transition"
          >
            <div className="flex items-center space-x-3">
              <img src={token.image} alt={token.name} className="w-8 h-8 rounded-full" />
              <div>
                <p className="font-semibold">{token.name} ({token.symbol.toUpperCase()})</p>
                <p className="text-xs text-gray-500">Rank #{token.market_cap_rank}</p>
              </div>
            </div>
            <p className="font-semibold">${token.current_price.toLocaleString()}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
