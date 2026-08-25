"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { VENDOR_CATEGORIES, type Vendor } from "@/lib/types";
import { formatUSD } from "@/lib/currency";

const SHORT_LABELS: Record<string, string> = {
  "Software/SaaS": "Software",
  "Data providers": "Data",
  Consulting: "Consulting",
  "Cloud/infrastructure": "Cloud",
  "Professional services": "Prof. svcs",
  "Security providers": "Security",
};

export function SpendByCategoryChart({ vendors }: { vendors: Vendor[] }) {
  const data = VENDOR_CATEGORIES.map((category) => ({
    category: SHORT_LABELS[category] ?? category,
    value: vendors.filter((v) => v.category === category).reduce((sum, v) => sum + v.annualValue, 0),
  }));

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 24 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
        <XAxis
          dataKey="category"
          tick={{ fontSize: 11, fill: "#5B6B7A" }}
          axisLine={{ stroke: "#E2E8F0" }}
          tickLine={false}
          interval={0}
          angle={-30}
          textAnchor="end"
          height={50}
        />
        <YAxis
          tickFormatter={(v) => formatUSD(v)}
          tick={{ fontSize: 11, fill: "#5B6B7A" }}
          axisLine={false}
          tickLine={false}
          width={56}
        />
        <Tooltip formatter={(v) => formatUSD(Number(v))} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
        <Bar dataKey="value" fill="#0069A8" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
