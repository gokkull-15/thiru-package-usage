"use client";

import { RainbowWalletSDK } from "rainbow-wallet-meta-package";
import { useState } from "react";

export default function SDKDemo() {
  const [sdkInstance, setSdkInstance] = useState<RainbowWalletSDK | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [currentMetadata, setCurrentMetadata] = useState<any>(null);
  const [validationResult, setValidationResult] = useState<any>(null);

  const initializeSDK = async () => {
    const walletConfig = {
      projectId:
        process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "demo-project-id",
      appName: "Rainbow Wallet SDK Demo",
      appDescription: "Comprehensive SDK demonstration",
      appUrl: "https://demo.com",
      appIcon: "https://demo.com/icon.png",
      theme: "auto" as const,
      autoConnect: false,
      showRecentTransactions: true,
    };

    const metaTagsConfig = {
      siteName: "SDK Demo",
      title: "SDK Initialized - Rainbow Wallet",
      description: "Rainbow Wallet SDK successfully initialized",
      image: "https://rainbow.me/assets/rainbow-logo.png",
      url: "https://demo.com",
      twitterSite: "@rainbowdotme",
      twitterCreator: "@rainbowdotme",
    };

    const sdk = new RainbowWalletSDK(walletConfig, metaTagsConfig);

    try {
      await sdk.initialize();
      setSdkInstance(sdk);
      setIsInitialized(true);
      console.log("SDK initialized successfully");
    } catch (error) {
      console.error("SDK initialization failed:", error);
    }
  };

  const setDemoWalletData = () => {
    if (!sdkInstance) return;

    const demoWalletMetadata = {
      address: "0x742d35Cc6634C0532925a3b8D7389C12345c4B21",
      name: "Demo Rainbow Wallet",
      description: "Connected wallet on Ethereum Mainnet",
      avatar: "https://rainbow.me/assets/rainbow-logo.png",
      ensName: "rainbow-demo.eth",
      chainId: 1,
      balance: "2.45",
      nftCount: 12,
      tokenCount: 8,
      lastActivity: new Date(),
      isConnected: true,
      connector: "Rainbow",
    };

    sdkInstance.setWalletMetadata(demoWalletMetadata);
    setCurrentMetadata(demoWalletMetadata);
    console.log("Demo wallet metadata set");
  };

  const validateMetadata = () => {
    if (!currentMetadata) return;

    const validation = RainbowWalletSDK.validateMetadata(currentMetadata);
    setValidationResult(validation);
    console.log("Metadata validation result:", validation);
  };

  const updateHTMLMetaTags = () => {
    if (!sdkInstance) return;

    try {
      sdkInstance.updateHTMLMetaTags();
      console.log("HTML meta tags updated in DOM");
      alert(
        "Meta tags have been updated in the page head! Check the browser developer tools to see the changes."
      );
    } catch (error) {
      console.error("Failed to update HTML meta tags:", error);
    }
  };

  const getNextJSMetadata = () => {
    if (!sdkInstance) return;

    const metadata = sdkInstance.getNextJSMetadata();
    console.log("Next.js Metadata Object:", metadata);
    alert("Next.js metadata object generated! Check the console for details.");
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
        <span className="w-6 h-6 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mr-2 text-white text-xs">
          ⚙️
        </span>
        RainbowWalletSDK Direct Usage
      </h3>

      <div className="space-y-4">
        {!isInitialized ? (
          <div className="text-center">
            <button
              onClick={initializeSDK}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              Initialize Rainbow Wallet SDK
            </button>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Click to initialize the SDK with configuration
            </p>
          </div>
        ) : (
          <>
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">
                ✅ SDK Initialized Successfully
              </h4>
              <p className="text-sm text-green-700 dark:text-green-300">
                Rainbow Wallet SDK is ready for use with all methods available.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={setDemoWalletData}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm"
              >
                Set Demo Wallet Data
              </button>
              <button
                onClick={validateMetadata}
                className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors text-sm"
              >
                Validate Metadata
              </button>
              <button
                onClick={updateHTMLMetaTags}
                className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors text-sm"
              >
                Update HTML Meta Tags
              </button>
              <button
                onClick={getNextJSMetadata}
                className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors text-sm"
              >
                Get Next.js Metadata
              </button>
            </div>

            {currentMetadata && (
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
                  Current Wallet Metadata
                </h4>
                <div className="text-sm space-y-1">
                  <div>
                    <strong>Address:</strong>{" "}
                    {RainbowWalletSDK.formatAddress(currentMetadata.address)}
                  </div>
                  <div>
                    <strong>Chain:</strong>{" "}
                    {RainbowWalletSDK.getChainName(currentMetadata.chainId)}
                  </div>
                  <div>
                    <strong>Balance:</strong> {currentMetadata.balance} ETH
                  </div>
                  <div>
                    <strong>ENS:</strong> {currentMetadata.ensName}
                  </div>
                  <div>
                    <strong>NFTs:</strong> {currentMetadata.nftCount} |{" "}
                    <strong>Tokens:</strong> {currentMetadata.tokenCount}
                  </div>
                </div>
              </div>
            )}

            {validationResult && (
              <div
                className={`p-4 rounded-lg ${
                  validationResult.isValid
                    ? "bg-green-50 dark:bg-green-900/20"
                    : "bg-red-50 dark:bg-red-900/20"
                }`}
              >
                <h4
                  className={`font-semibold mb-2 ${
                    validationResult.isValid
                      ? "text-green-800 dark:text-green-200"
                      : "text-red-800 dark:text-red-200"
                  }`}
                >
                  Metadata Validation Result
                </h4>
                <div className="text-sm">
                  <div>
                    <strong>Valid:</strong>{" "}
                    {validationResult.isValid ? "✅ Yes" : "❌ No"}
                  </div>
                  {validationResult.errors &&
                    validationResult.errors.length > 0 && (
                      <div>
                        <strong>Errors:</strong>{" "}
                        {validationResult.errors.join(", ")}
                      </div>
                    )}
                </div>
              </div>
            )}
          </>
        )}

        <div className="p-3 bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-lg">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <strong>🚀 SDK Methods:</strong> initialize(), setWalletMetadata(),
            generateMetaTags(), updateHTMLMetaTags(), getNextJSMetadata(), and
            static utilities like formatAddress() and getChainName().
          </p>
        </div>
      </div>
    </div>
  );
}
