"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

type Tradition = {
  id: string;
  name: string;
  philosophy: string;
  practice: string;
  application: string;
};

export default function TraditionsExplorer() {
  const t = useTranslations("traditions");
  const items = t.raw("items") as Tradition[];
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "");
  const selected = items.find((i) => i.id === selectedId) ?? items[0];

  if (!selected) return null;

  return (
    <div className="border border-[#d7dce2] bg-white p-6">
      <label htmlFor="tradition-select" className="mr-kicker block text-[#4b5563]">
        {t("selectLabel")}
      </label>
      <select
        id="tradition-select"
        value={selectedId}
        onChange={(e) => setSelectedId(e.target.value)}
        className="mt-2 w-full max-w-md border border-[#c8cdd3] bg-white px-3 py-2.5 text-[15px] text-[#111111] outline-none focus:border-[#0f5ea8]"
      >
        {items.map((i) => (
          <option key={i.id} value={i.id}>
            {i.name}
          </option>
        ))}
      </select>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="border-l-4 border-l-[#0f5ea8] bg-[#f7fafc] p-4">
          <p className="mr-kicker text-[#4b5563]">{t("philosophyLabel")}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-[#374151]">
            {selected.philosophy}
          </p>
          <p className="mt-3 text-[14px] font-semibold text-[#111111]">
            {t("practiceLabel")}
          </p>
          <p className="mt-1 text-[14px] leading-relaxed text-[#4b5563]">
            {selected.practice}
          </p>
        </div>
        <div className="border-l-4 border-l-[#c8102e] bg-[#fdf3f4] p-4 md:col-span-2">
          <p className="mr-kicker text-[#c8102e]">{t("applicationLabel")}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-[#374151]">
            {selected.application}
          </p>
        </div>
      </div>
    </div>
  );
}
