'use client';

import { useMetaTags, useWallet } from 'rainbow-wallet-meta-package';
import { useState, useEffect, useMemo } from 'react';

export default function MetaTagsDemo() {
  const [metadata, setMetadata] = useState<any>(null);
  const [metaTags, setMetaTags] = useState<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Get wallet state from the wallet hook
  const { metadata: walletMetadata } = useWallet();

  // Dynamic base config that updates based on wallet connection
  const baseConfig = useMemo(() => {
    if (walletMetadata?.isConnected) {
      return {
        siteName: 'Rainbow Wallet Demo',
        title: `Connected Wallet: ${walletMetadata.name || 'Unknown'} - ${walletMetadata.address}`,
        description: `Wallet connected on ${walletMetadata.chainId ? `Chain ${walletMetadata.chainId}` : 'Unknown Chain'} with balance ${walletMetadata.balance || 'Unknown'} ETH`,
        image: walletMetadata.avatar || 'https://rainbow.me/assets/rainbow-logo.png',
        url: 'https://demo.com',
        // Add wallet-specific metadata
        walletAddress: walletMetadata.address,
        chainId: walletMetadata.chainId,
        balance: walletMetadata.balance,
        ensName: walletMetadata.ensName,
        connector: walletMetadata.connector,
      };
    } else {
      return {
        siteName: 'Rainbow Wallet Demo',
        title: 'Connect Your Wallet - Live Meta Tags Demo',
        description: 'Connect your wallet to see dynamic meta tag generation',
        image: 'https://rainbow.me/assets/rainbow-logo.png',
        url: 'https://demo.com',
      };
    }
  }, [walletMetadata]);

  const { getMetaTags, getMetadata } = useMetaTags(baseConfig);

  // Update meta tags when wallet connection changes
  useEffect(() => {
    try {
      const tags = getMetaTags();
      const meta = getMetadata();
      setMetaTags(tags);
      setMetadata(meta);
      setIsLoaded(true);
      
      // Log the wallet connection change
      if (walletMetadata?.isConnected) {
        console.log('🔗 Wallet connected - Meta tags updated:', {
          address: walletMetadata.address,
          chainId: walletMetadata.chainId,
          balance: walletMetadata.balance,
          metaTags: tags
        });
      } else {
        console.log('🔌 Wallet disconnected - Meta tags reset to default');
      }
    } catch (error) {
      console.error('Error generating meta tags:', error);
      setIsLoaded(true);
    }
  }, [walletMetadata?.isConnected, walletMetadata?.address, walletMetadata?.chainId, getMetaTags, getMetadata]);

  // Handle manual refresh
  const handleRefresh = () => {
    try {
      const tags = getMetaTags();
      const meta = getMetadata();
      setMetaTags(tags);
      setMetadata(meta);
    } catch (error) {
      console.error('Error generating meta tags:', error);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
        <span className="w-6 h-6 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mr-2 text-white text-xs">
          🔧
        </span>
        useMetaTags Hook Demo
      </h3>
      
      <div className="space-y-4">
        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-gray-800 dark:text-gray-200">
              Hook Configuration
            </h4>
            <button
              onClick={handleRefresh}
              className="px-3 py-1 bg-indigo-500 hover:bg-indigo-600 text-white text-sm rounded transition-colors"
            >
              Refresh
            </button>
          </div>
          <pre className="text-xs bg-white dark:bg-gray-800 p-2 rounded overflow-x-auto">
{JSON.stringify(baseConfig, null, 2)}
          </pre>
        </div>

        {!isLoaded ? (
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded"></div>
            </div>
          </div>
        ) : (
          <>
            {metadata && (
                      <div className="mb-6 p-4 rounded-lg border-2 border-dashed border-blue-300 dark:border-blue-700 bg-blue-50 dark:bg-blue-900/20">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-lg font-bold text-blue-900 dark:text-blue-100">
              🎯 Dynamic Meta Tags Status
            </h4>
            <button
              onClick={handleRefresh}
              className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              🔄 Refresh
            </button>
          </div>
          
          {walletMetadata?.isConnected ? (
            <div className="space-y-2">
              <div className="flex items-center text-green-700 dark:text-green-300">
                <span className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                <strong>✅ Wallet Connected - Meta Tags Active</strong>
              </div>
              <div className="ml-5 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                <div><strong>Address:</strong> {walletMetadata.address}</div>
                <div><strong>Chain:</strong> {walletMetadata.chainId || 'Unknown'}</div>
                <div><strong>Balance:</strong> {walletMetadata.balance || 'Unknown'} ETH</div>
                {walletMetadata.ensName && <div><strong>ENS:</strong> {walletMetadata.ensName}</div>}
              </div>
            </div>
          ) : (
            <div className="flex items-center text-orange-600 dark:text-orange-400">
              <span className="w-3 h-3 bg-orange-500 rounded-full mr-2"></span>
              <strong>🔌 No Wallet Connected - Default Meta Tags</strong>
            </div>
          )}
          
          <div className="mt-3 p-3 bg-white dark:bg-gray-800 rounded-lg text-xs text-gray-600 dark:text-gray-400">
            💡 Connect your wallet above to see meta tags update dynamically with your wallet information!
          </div>
        </div>
            )}

            {metaTags && (
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">
                  📊 Generated Meta Tags
                </h4>
                <pre className="text-xs bg-white dark:bg-gray-800 p-2 rounded overflow-x-auto max-h-32">
{JSON.stringify(metaTags, null, 2)}
                </pre>
              </div>
            )}
          </>
        )}

        <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <strong>💡 Hook Benefits:</strong> The useMetaTags hook provides a seamless way to generate 
            both Next.js metadata objects and HTML meta tags, perfect for App Router integration.
            {walletMetadata?.isConnected && (
              <span className="block mt-1 text-xs text-green-600 dark:text-green-400">
                ✅ Meta tags updated for connected wallet: {walletMetadata.address}
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
