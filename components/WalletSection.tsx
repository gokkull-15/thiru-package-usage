"use client";

import {
  WalletConnectButton,
  WalletInfo,
  NextJSMetaTags,
} from "rainbow-wallet-meta-package";
import CustomWalletComponent from "./CustomWalletComponent";
import MetaTagsDemo from "./MetaTagsDemo";
import SDKDemo from "./SDKDemo";

interface WalletSectionProps {
  walletConfig: any;
  metaTagsConfig: any;
}

export default function WalletSection({
  walletConfig,
  metaTagsConfig,
}: WalletSectionProps) {
  return (
    <>
      {/* NextJS Meta Tags Component - Automatically injects meta tags */}
      <NextJSMetaTags includeJSONLD={true} />

      {/* Wallet Connection Section */}
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <span className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mr-3">
              🔗
            </span>
            Wallet Connection
          </h2>
          <div className="space-y-4">
            <WalletConnectButton
              className="w-full"
              connectText="Connect Rainbow Wallet"
              disconnectText="Disconnect Wallet"
              loadingText="Connecting..."
            />
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Connect your Rainbow Wallet to see metadata tracking in action
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <span className="w-8 h-8 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mr-3">
              📊
            </span>
            Wallet Information
          </h2>
          <WalletInfo
            className="space-y-3"
            showBalance={true}
            showChain={true}
            showENS={true}
          />
        </div>
      </div>

      {/* Custom Hook Demo */}
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 mb-12">
        <CustomWalletComponent />
        <MetaTagsDemo />
      </div>

      {/* SDK Direct Usage Demo */}
      <div className="max-w-4xl mx-auto mb-12">
        <SDKDemo />
      </div>
    </>
  );
}
