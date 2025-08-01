'use client';

import { useMetaTags, WalletProvider, NextJSMetaTags } from 'rainbow-wallet-meta-package';
import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { getDefaultConfig, RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { mainnet } from 'wagmi/chains';
import '@rainbow-me/rainbowkit/styles.css';

const config = getDefaultConfig({
  appName: 'My App',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'demo-project-id',
  chains: [mainnet],
  ssr: false,
});

const queryClient = new QueryClient();

function App() {
  const metaTags = useMetaTags({});
  
  return (
    <div>
      <NextJSMetaTags />
      <h1>My App</h1>
      <p>Rainbow Wallet meta tags are automatically applied</p>
    </div>
  );
}

export default function Home() {
  const walletConfig = {
    projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'demo-project-id',
    appName: 'My App',
    appDescription: 'Simple app with Rainbow Wallet',
    appUrl: 'https://myapp.com',
    appIcon: 'https://myapp.com/icon.png',
  };

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          <WalletProvider config={walletConfig}>
            <App />
          </WalletProvider>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
