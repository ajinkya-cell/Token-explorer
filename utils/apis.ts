import axios from "axios";

// Get token price from CoinGecko
export async function getTokenPrice(id: string) {
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd`;
  const res = await axios.get(url);
  return res.data[id]?.usd;
}

// Get recent token transfers from Etherscan
export async function getTransfers(tokenAddress: string, apiKey: string) {
  const url = `https://api.etherscan.io/api?module=account&action=tokentx&contractaddress=${tokenAddress}&page=1&offset=10&sort=desc&apikey=${apiKey}`;
  const res = await axios.get(url);
  return res.data.result;
}

export async function fetchHolders(address: string) {
  // Etherscan doesn’t provide holders directly
  // Suggest: use Covalent or Alchemy. Example below with Covalent:
  const res = await fetch(
    `https://api.covalenthq.com/v1/eth-mainnet/tokens/${address}/token_holders/?page-size=10&key=${process.env.NEXT_PUBLIC_COVALENT_API_KEY}`
  )
  const data = await res.json()
  return data.data?.items || []
}

const ETHERSCAN_API_KEY = "VZFDUWB3YGQ1YCDKTCU1D6DDSS"

export async function fetchTransfers(address: string) {
  const res = await fetch(
    `https://api.etherscan.io/api?module=account&action=tokentx&contractaddress=${address}&page=1&offset=10&sort=desc&apikey=${ETHERSCAN_API_KEY}`
  )
  const data = await res.json()
return Array.isArray(data.result) ? data.result : []
}