'use client';

import { useWallet, RainbowWalletSDK } from 'rainbow-wallet-meta-package';
import { useState } from 'react';

export default function CustomWalletComponent() {
  const { metadata, connect, disconnect, isLoading, error, generateMetaTags, updateMetadata } = useWallet();
  const [jsonLD, setJsonLD] = useState<any>(null);
  const [metaTags, setMetaTags] = useState<any>(null);

  const handleGenerateMetaTags = () => {
    if (metadata?.isConnected) {
      const tags = generateMetaTags();
      setMetaTags(tags);
      console.log('Generated Meta Tags:', tags);
    }
  };

  const handleGenerateJSONLD = () => {
    if (metadata?.isConnected) {
      // Create a mock SDK instance to demonstrate JSON-LD generation
      const walletConfig = {
        projectId: 'demo-project-id',
        appName: 'Rainbow Wallet Demo',
        appDescription: 'Demo app for wallet metadata',
        appUrl: 'https://demo.com',
        appIcon: 'https://demo.com/icon.png',
      };
      
      const metaConfig = {
        siteName: 'Rainbow Wallet Demo',
        title: 'Connected Wallet Demo',
        description: 'Wallet connected successfully',
      };

      const sdk = new RainbowWalletSDK(walletConfig, metaConfig);
      if (metadata) {
        sdk.setWalletMetadata(metadata);
      }
      const structuredData = sdk.generateJSONLD();
      setJsonLD(structuredData);
      console.log('Generated JSON-LD:', structuredData);
    }
  };

  const formatAddress = (address: string) => {
    return RainbowWalletSDK.formatAddress(address, 6, 4);
  };

  const getChainName = (chainId: number) => {
    return RainbowWalletSDK.getChainName(chainId);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Advanced Wallet SDK Demo
      </h3>
      
      {metadata?.isConnected ? (
        <div className="space-y-4">
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
            <h4 className="font-semibold text-green-800 dark:text-green-200 mb-3">
              ✅ Wallet Connected
            </h4>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-1">
                <div><strong>Name:</strong> {metadata.name}</div>
                <div><strong>Address:</strong> {formatAddress(metadata.address)}</div>
                <div><strong>Full Address:</strong> 
                  <code className="text-xs bg-gray-100 dark:bg-gray-700 px-1 rounded ml-1">
                    {metadata.address}
                  </code>
                </div>
                {metadata.ensName && <div><strong>ENS:</strong> {metadata.ensName}</div>}
              </div>
              <div className="space-y-1">
                <div><strong>Chain:</strong> {getChainName(metadata.chainId)} ({metadata.chainId})</div>
                {metadata.balance && <div><strong>Balance:</strong> {metadata.balance} ETH</div>}
                <div><strong>Connector:</strong> {metadata.connector}</div>
                {metadata.nftCount && <div><strong>NFTs:</strong> {metadata.nftCount}</div>}
                {metadata.tokenCount && <div><strong>Tokens:</strong> {metadata.tokenCount}</div>}
                {metadata.lastActivity && (
                  <div><strong>Last Activity:</strong> {new Date(metadata.lastActivity).toLocaleDateString()}</div>
                )}
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-2">
            <button
              onClick={disconnect}
              className="px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors text-sm"
            >
              Disconnect
            </button>
            <button
              onClick={handleGenerateMetaTags}
              className="px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm"
            >
              Generate Meta Tags
            </button>
            <button
              onClick={handleGenerateJSONLD}
              className="px-3 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors text-sm"
            >
              Generate JSON-LD
            </button>
          </div>

          {/* Display Generated Meta Tags */}
          {metaTags && (
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <h5 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
                🏷️ Generated Meta Tags
              </h5>
              <pre className="text-xs bg-white dark:bg-gray-800 p-2 rounded overflow-x-auto">
                {JSON.stringify(metaTags, null, 2)}
              </pre>
            </div>
          )}

          {/* Display Generated JSON-LD */}
          {jsonLD && (
            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
              <h5 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">
                📊 Generated JSON-LD Structured Data
              </h5>
              <pre className="text-xs bg-white dark:bg-gray-800 p-2 rounded overflow-x-auto">
                {JSON.stringify(jsonLD, null, 2)}
              </pre>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              No wallet connected. Connect your wallet to see advanced metadata tracking, 
              meta tag generation, and JSON-LD structured data in action.
            </p>
          </div>
          
          <button
            onClick={connect}
            disabled={isLoading}
            className="w-full px-4 py-2 bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 text-white rounded-lg transition-colors"
          >
            {isLoading ? 'Connecting...' : 'Connect Wallet (Advanced SDK Demo)'}
          </button>
        </div>
      )}
      
      {error && (
        <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400 text-sm">
            <strong>Error:</strong> {error}
          </p>
        </div>
      )}
    </div>
  );
}
