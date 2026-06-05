import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VERTICALS, verticalById } from "@/lib/foundry";
import { StoreTemplate } from "@/components/StoreTemplate";

export function generateStaticParams() {
  return VERTICALS.map((v) => ({ vertical: v.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ vertical: string }> }): Promise<Metadata> {
  const { vertical } = await params;
  const v = verticalById(vertical);
  return v
    ? { title: `${v.sample.name} — powered by Clover`, description: v.sample.tagline }
    : { title: "Store" };
}

export default async function StorePage({ params, searchParams }: { params: Promise<{ vertical: string }>; searchParams: Promise<{ platform?: string }> }) {
  const { vertical } = await params;
  const { platform } = await searchParams;
  const v = verticalById(vertical);
  if (!v) notFound();
  return <StoreTemplate vertical={v} platform={platform === "shopify" ? "shopify" : "clover"} />;
}
