"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { CHAT_ENDPOINT } from "@/lib/chat-constants";

interface AmazonButtonProps {
  queryES: string;
  queryUS: string;
  asinES?: string;
  asinUS?: string;
  liveUrl?: string | null;
  region?: AmazonStoreRegion;
  onRegionChange?: (next: AmazonStoreRegion) => void;
  showRegionSwitch?: boolean;
  label?: string;
  articleSlug?: string;
  productTitle?: string;
  cluster?: string;
  compact?: boolean;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  liveUrl,
  region: controlledRegion,
  onRegionChange,
  showRegionSwitch = true,
  label = "Ver en Amazon",
  articleSlug,
  productTitle,
  cluster,
  compact = false,
}: AmazonButtonProps) {
  const [internalRegion, setInternalRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    if (!controlledRegion) {
      setInternalRegion(detectUserAmazonRegion());
    }
  }, [controlledRegion]);

  const region = controlledRegion ?? internalRegion;
  const href =
    region === "ES" && liveUrl
      ? liveUrl
      : buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, region);

  const toggleRegion = () => {
    const next: AmazonStoreRegion = region === "ES" ? "US" : "ES";
    if (onRegionChange) {
      onRegionChange(next);
    } else {
      setInternalRegion(next);
    }
  };

  const trackClick = () => {
    try {
      const visitorId = localStorage.getItem("ccec_visitor_id") || "ccec-anon";
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          action: "track_click",
          visitor_id: visitorId,
          article_slug: articleSlug || null,
          article_title: productTitle || label,
          category: cluster || null,
          target_url: href,
          page_url: window.location.href,
        }),
      }).catch(() => {});
    } catch {
      // ignore tracking errors
    }
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        onClick={trackClick}
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#742215] font-display font-bold text-[#efe3cf] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#5e190e] ${
          compact ? "px-3.5 py-2 text-xs" : "px-5 py-2.5 text-sm"
        }`}
      >
        <span>{label}</span>
        <span className="rounded bg-[#efe3cf]/15 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider">
          {region === "ES" ? "Amazon.es" : "Amazon.com"}
        </span>
      </a>

      {showRegionSwitch && (
        <button
          type="button"
          onClick={toggleRegion}
          className="cursor-pointer rounded-lg border border-[#d6cdc0] bg-white px-2.5 py-1.5 font-mono text-[10px] font-semibold text-[#574e48] transition-colors hover:border-[#742215] hover:text-[#742215]"
          title="Cambiar tienda de Amazon entre España y USA/Latinoamérica"
        >
          {region === "ES" ? "🌎 Cambiar a USA/LatAm" : "🇪🇸 Cambiar a España"}
        </button>
      )}
    </div>
  );
}
