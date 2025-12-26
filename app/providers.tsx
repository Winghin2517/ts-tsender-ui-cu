"use client"

import { type ReactNode } from "react";
import config from "../src/rainbowKitCofig";
import { WagmiProvider } from "wagmi";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { propagateServerField } from "next/dist/server/lib/render-server";
import { useState } from "react";
import "@rainbow-me/rainbowkit/styles.css";

export function Providers(props: { children: ReactNode }) {
    const [queryClient] = useState(() => new QueryClient());
    return (<WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
            <RainbowKitProvider>

                {props.children}
            </RainbowKitProvider>
        </QueryClientProvider>
    </WagmiProvider>

    )

}