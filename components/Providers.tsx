"use client";

import { WagmiProvider, createConfig, http } from "wagmi";
import { mainnet, polygon, arbitrum, optimism } from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { getDefaultConfig, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { WalletProvider } from "rainbow-wallet-meta-package";
import { ReactNode } from "react";

// Configure Wagmi
const config = getDefaultConfig({
  appName: "Rainbow Wallet Demo",
  projectId:
    process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "demo-project-id",
  chains: [mainnet, polygon, arbitrum, optimism],
  ssr: false, // Important for server-side rendering
});

const queryClient = new QueryClient();

interface ProvidersProps {
  children: ReactNode;
  walletConfig: any;
  metaTagsConfig: any;
}

export default function Providers({
  children,
  walletConfig,
  metaTagsConfig,
}: ProvidersProps) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          <WalletProvider config={walletConfig} metaTagsConfig={metaTagsConfig}>
            {children}
          </WalletProvider>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
