"use client";

import { useMetaTags, useWallet } from "rainbow-wallet-meta-package";
import { useEffect, useMemo } from "react";

export default function DynamicMetaTags() {
  const { metadata: walletMetadata } = useWallet();

  // Dynamic meta tag configuration based on wallet connection
  const metaConfig = useMemo(() => {
    if (walletMetadata?.isConnected) {
      return {
        siteName: "Rainbow Wallet Demo",
        title: `Connected: ${
          walletMetadata.name || "Wallet"
        } - ${walletMetadata.address?.slice(
          0,
          6
        )}...${walletMetadata.address?.slice(-4)}`,
        description: `Wallet connected on ${
          walletMetadata.chainId
            ? `Chain ${walletMetadata.chainId}`
            : "Unknown Chain"
        }. Balance: ${walletMetadata.balance || "Unknown"} ETH`,
        image:
          walletMetadata.avatar || "https://rainbow.me/assets/rainbow-logo.png",
        url:
          typeof window !== "undefined"
            ? window.location.href
            : "https://demo.com",
        // Additional wallet metadata
        walletAddress: walletMetadata.address,
        chainId: walletMetadata.chainId,
        balance: walletMetadata.balance,
        ensName: walletMetadata.ensName,
        connector: walletMetadata.connector,
      };
    } else {
      return {
        siteName: "Rainbow Wallet Demo",
        title: "Connect Your Wallet - Dynamic Meta Tags",
        description:
          "Experience dynamic meta tag generation that updates when you connect your wallet",
        image: "https://rainbow.me/assets/rainbow-logo.png",
        url:
          typeof window !== "undefined"
            ? window.location.href
            : "https://demo.com",
      };
    }
  }, [walletMetadata]);

  const { getMetaTags } = useMetaTags(metaConfig);

  // Update document meta tags when wallet connection changes
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const metaTags = getMetaTags();

      // Update document title
      if (metaTags.title) {
        document.title = metaTags.title;
      }

      // Update meta description
      const descriptionMeta = document.querySelector(
        'meta[name="description"]'
      );
      if (descriptionMeta && metaTags.description) {
        descriptionMeta.setAttribute("content", metaTags.description);
      }

      // Update Open Graph tags using the correct structure
      const updateMetaProperty = (property: string, content: string) => {
        if (!content) return;
        let meta = document.querySelector(`meta[property="${property}"]`);
        if (!meta) {
          meta = document.createElement("meta");
          meta.setAttribute("property", property);
          document.head.appendChild(meta);
        }
        meta.setAttribute("content", content);
      };

      // Use the correct properties from metaTags
      updateMetaProperty("og:title", metaTags.title || "");
      updateMetaProperty("og:description", metaTags.description || "");
      updateMetaProperty("og:image", metaTags.image || "");
      updateMetaProperty("og:url", metaTags.url || "");
      updateMetaProperty("og:site_name", metaTags.siteName || "");
      updateMetaProperty("og:type", "website");

      // Update Twitter Card tags using the correct structure
      const updateTwitterMeta = (name: string, content: string) => {
        if (!content) return;
        let meta = document.querySelector(`meta[name="${name}"]`);
        if (!meta) {
          meta = document.createElement("meta");
          meta.setAttribute("name", name);
          document.head.appendChild(meta);
        }
        meta.setAttribute("content", content);
      };

      updateTwitterMeta("twitter:card", "summary_large_image");
      updateTwitterMeta("twitter:title", metaTags.title || "");
      updateTwitterMeta("twitter:description", metaTags.description || "");
      updateTwitterMeta("twitter:image", metaTags.image || "");

      // Add wallet-specific meta tags
      if (walletMetadata?.isConnected && walletMetadata.address) {
        updateMetaProperty("wallet:address", walletMetadata.address);
        updateMetaProperty(
          "wallet:chain",
          walletMetadata.chainId?.toString() || ""
        );
        updateMetaProperty("wallet:balance", walletMetadata.balance || "");
        if (walletMetadata.ensName) {
          updateMetaProperty("wallet:ens", walletMetadata.ensName);
        }
      } else {
        // Remove wallet-specific meta tags when disconnected
        const walletMetas = document.querySelectorAll(
          'meta[property^="wallet:"]'
        );
        walletMetas.forEach((meta) => meta.remove());
      }

      console.log("🏷️ Meta tags updated dynamically:", {
        connected: walletMetadata?.isConnected,
        address: walletMetadata?.address,
        title: metaTags.title,
      });
    } catch (error) {
      console.error("Error updating meta tags:", error);
    }
  }, [
    walletMetadata?.isConnected,
    walletMetadata?.address,
    walletMetadata?.chainId,
    getMetaTags,
  ]);

  // This component doesn't render anything visible
  return null;
}
