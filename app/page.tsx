"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import EthereumTokenList from "./components/EthTokenList";

export default function HomePage() {
  const [address, setAddress] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (address) {
      router.push(`/token/${address}`);
    }
  };

  return (
    <>
    <EthereumTokenList top={10}/>
    <main className="flex flex-col items-center justify-center min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-4">Ethereum Token Explorer</h1>
      <input
        type="text"
        placeholder="Paste token contract address"
        className="border p-2 rounded w-96 mb-4"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={handleSearch}
      >
        Search
      </button>
    </main>
    </>
  );
}
