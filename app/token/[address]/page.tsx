"use client";
import TokenInfo from "@/app/components/TokenInfo";
import { useParams } from "next/navigation";
import { WagmiProvider } from 'wagmi'
import { config } from "@/utils/wagmi";
import TokenHolders from "@/app/components/Holders";
import TokenTransfers from "@/app/components/Transfers";
import TokenMarketInfo from "@/app/components/TokenMarketInfo";
import TokenPriceChart from "@/app/components/TokenPrizeChart";


export default function TokenPage() {
  const params = useParams();
  const tokenAddress = params?.address as string;

  return (
     <WagmiProvider config={config}>
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Token Details</h1>
      <TokenInfo address={tokenAddress} />
      <TokenHolders address = {tokenAddress}/>
      <TokenTransfers address={tokenAddress}/>
      <TokenMarketInfo address = {tokenAddress}/>
      <div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  <TokenPriceChart address={tokenAddress} days={1} />   {/* 1 day */}
  <TokenPriceChart address={tokenAddress} days={7} />   {/* 7 days */}
  <TokenPriceChart address={tokenAddress} days={30} />  {/* 30 days */}
</div>

      </div>
    </main>
    </WagmiProvider>
  );
}
