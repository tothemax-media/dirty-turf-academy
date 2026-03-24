"use client";
import { useInView } from "@/hooks/useInView";
import { useCountUp } from "@/hooks/useCountUp";
import { CSSProperties } from "react";

interface CountUpStatProps {
  value: string; // e.g. "7,800+", "37K", "#1", "Arizona's #1"
  label: string;
  duration?: number;
  valueStyle?: CSSProperties;
  labelStyle?: CSSProperties;
}

function parseValue(raw: string): { num: number; prefix: string; suffix: string; usesK: boolean } {
  // Handle non-numeric values
  const cleaned = raw.replace(/,/g, "");
  const match = cleaned.match(/^([^0-9]*)(\d+)(.*)$/);
  if (!match) return { num: 0, prefix: raw, suffix: "", usesK: false };

  const prefix = match[1];
  let num = parseInt(match[2], 10);
  let suffix = match[3];
  let usesK = false;

  if (suffix.startsWith("K")) {
    usesK = true;
    suffix = suffix.slice(1);
  }

  return { num, prefix, suffix, usesK };
}

export default function CountUpStat({
  value,
  label,
  duration = 2000,
  valueStyle = {},
  labelStyle = {},
}: CountUpStatProps) {
  const { ref, inView } = useInView({ threshold: 0.3 });
  const parsed = parseValue(value);
  const count = useCountUp(parsed.num, duration, inView);

  const displayValue =
    parsed.num === 0
      ? value // non-numeric, just show as-is
      : `${parsed.prefix}${count.toLocaleString()}${parsed.usesK ? "K" : ""}${parsed.suffix}`;

  return (
    <div ref={ref}>
      <p style={valueStyle}>{displayValue}</p>
      <p style={labelStyle}>{label}</p>
    </div>
  );
}
