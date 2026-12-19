"use client";

import AmazonButton from "@/components/AmazonButton";
import type { AmazonProductRecommendation } from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  articleSlug,
  cluster,
}: {
  product: AmazonProductRecommendation;
  articleSlug?: string;
  cluster?: string;
}) {
  return (
    <aside className="my-7 overflow-hidden rounded-2xl border border-[#dfd5c5] bg-gradient-to-br from-white via-[#fcfaf6] to-[#f7efe3] p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex rounded-full bg-[#742215] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#efe3cf]">
          {product.badge}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#7a6c60]">
          Enlace de afiliado Amazon
        </span>
      </div>

      <h3 className="mt-3 font-display text-xl font-extrabold text-[#161311]">
        {product.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#4f463f]">{product.subtitle}</p>

      <ul className="mt-4 space-y-1.5 text-sm text-[#322b26]">
        {product.features.map((feat) => (
          <li key={feat} className="flex items-start gap-2">
            <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[#eb8228]" />
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5">
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          label={product.ctaLabel}
          articleSlug={articleSlug}
          productTitle={product.title}
          cluster={cluster}
        />
      </div>
    </aside>
  );
}
