"use client"

import HomeContent from "@/components/ui/HomeContent";
import { useAccount, useConnection } from "wagmi";

export default function Home() {

  const { isConnected } = useConnection()
  return (
    <div>
      {!isConnected ? (
        <div>
          Please connect a wallet ...</div>
      ) : (
        <div>
          <HomeContent />
        </div>
      )}
    </div>
  );
}
