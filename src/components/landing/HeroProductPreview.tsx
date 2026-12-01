"use client";

import { useState } from "react";
import { useLocale } from "@/i18n";

type PreviewTab = "agenda" | "teams" | "stock";

export function HeroProductPreview() {
  const { t } = useLocale();
  const [activeTab, setActiveTab] = useState<PreviewTab>("agenda");

  const tabs: { id: PreviewTab; label: string }[] = [
    { id: "agenda", label: t("landing.previewTabAgenda") },
    { id: "teams", label: t("landing.previewTabTeams") },
    { id: "stock", label: t("landing.previewTabStock") },
  ];

  const agendaRows = [
    {
      time: "09:30",
      service: t("landing.previewAppt1Service"),
      client: t("landing.previewAppt1Client"),
      staff: t("landing.previewAppt1Staff"),
      status: t("landing.previewStatusConfirmed"),
      statusClass: "text-[#1B3B2B] bg-[#F4F0EA] border-[#D6D0C4]",
      amount: "450 MAD",
    },
    {
      time: "11:00",
      service: t("landing.previewAppt2Service"),
      client: t("landing.previewAppt2Client"),
      staff: t("landing.previewAppt2Staff"),
      status: t("landing.previewStatusConfirmed"),
      statusClass: "text-[#1B3B2B] bg-[#F4F0EA] border-[#D6D0C4]",
      amount: "220 MAD",
    },
    {
      time: "13:30",
      service: t("landing.previewAppt3Service"),
      client: t("landing.previewAppt3Client"),
      staff: t("landing.previewAppt3Staff"),
      status: t("landing.previewStatusPending"),
      statusClass: "text-[#78532A] bg-[#FAF4EC] border-[#E8D8C3]",
      amount: "380 MAD",
    },
    {
      time: "15:00",
      service: t("landing.previewAppt4Service"),
      client: t("landing.previewAppt4Client"),
      staff: t("landing.previewAppt4Staff"),
      status: t("landing.previewStatusCompleted"),
      statusClass: "text-[#57534E] bg-[#FAF8F5] border-[#E5E0D8]",
      amount: "310 MAD",
    },
  ];

  const teams = [
    {
      name: t("landing.previewTeamHammam"),
      role: t("landing.previewTeamHammamRole"),
      count: 4,
      bookings: 5,
    },
    {
      name: t("landing.previewTeamCoiffure"),
      role: t("landing.previewTeamCoiffureRole"),
      count: 5,
      bookings: 6,
    },
    {
      name: t("landing.previewTeamMassage"),
      role: t("landing.previewTeamMassageRole"),
      count: 3,
      bookings: 3,
    },
    {
      name: t("landing.previewTeamMenage"),
      role: t("landing.previewTeamMenageRole"),
      count: 2,
      bookings: 0,
    },
  ];

  const stockRows = [
    {
      name: t("landing.previewStockItem1"),
      qty: 3,
      price: "240 MAD",
      state: t("landing.previewStockLow"),
      stateClass: "text-[#78532A] bg-[#FAF4EC] border-[#E8D8C3]",
    },
    {
      name: t("landing.previewStockItem2"),
      qty: 18,
      price: "95 MAD",
      state: t("landing.previewStockOk"),
      stateClass: "text-[#1B3B2B] bg-[#F4F0EA] border-[#D6D0C4]",
    },
    {
      name: t("landing.previewStockItem3"),
      qty: 0,
      price: "120 MAD",
      state: t("landing.previewStockOut"),
      stateClass: "text-[#8A2C2C] bg-[#FDF2F2] border-[#EED3D3]",
    },
    {
      name: t("landing.previewStockItem4"),
      qty: 9,
      price: "320 MAD",
      state: t("landing.previewStockOk"),
      stateClass: "text-[#1B3B2B] bg-[#F4F0EA] border-[#D6D0C4]",
    },
  ];

  return (
    <div className="rounded-xl bg-white border border-[#E5E0D8] overflow-hidden">
      {/* Frame Top Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-[#E5E0D8] bg-[#FAF8F5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5E0D8]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5E0D8]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5E0D8]" />
          </div>
          <span className="text-xs font-mono text-[#57534E]">
            {t("landing.previewAppUrl")}
          </span>
        </div>

        {/* Interactive Tabs */}
        <div
          role="tablist"
          aria-label="YoSpa workspace preview"
          className="inline-flex items-center p-0.5 rounded-lg bg-[#F4F0EA] border border-[#E5E0D8] self-start sm:self-auto"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#1B3B2B] text-white"
                    : "text-[#57534E] hover:text-[#141413]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary Strip */}
      <div className="px-4 sm:px-6 py-3 border-b border-[#E5E0D8] bg-white flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[#57534E] tabular-nums">
          <span className="font-medium text-[#141413]">
            {t("landing.previewSummaryBookings")}
          </span>
          <span aria-hidden="true" className="text-[#E5E0D8]">
            /
          </span>
          <span className="font-semibold text-[#141413]">
            {t("landing.previewSummaryRevenue")}
          </span>
          <span aria-hidden="true" className="text-[#E5E0D8]">
            /
          </span>
          <span className="text-[#1B3B2B] font-medium">
            {t("landing.previewSummaryConflicts")}
          </span>
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white">
        {activeTab === "agenda" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E0D8] text-[11px] uppercase tracking-wider text-[#57534E] bg-[#FAF8F5]/60">
                  <th className="py-2.5 px-4 sm:px-6 font-medium">{t("landing.previewColTime")}</th>
                  <th className="py-2.5 px-4 font-medium">{t("landing.previewColService")}</th>
                  <th className="py-2.5 px-4 font-medium hidden md:table-cell">
                    {t("landing.previewColPractitioner")}
                  </th>
                  <th className="py-2.5 px-4 font-medium">{t("landing.previewColStatus")}</th>
                  <th className="py-2.5 px-4 sm:px-6 font-medium text-right">
                    {t("landing.previewColAmount")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D8] text-sm">
                {agendaRows.map((row) => (
                  <tr key={row.time} className="hover:bg-[#FAF8F5]/60 transition-colors">
                    <td className="py-3.5 px-4 sm:px-6 font-mono text-xs text-[#57534E] tabular-nums whitespace-nowrap">
                      {row.time}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-[#141413]">{row.service}</p>
                      <p className="text-xs text-[#57534E] mt-0.5">{row.client}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#57534E] hidden md:table-cell whitespace-nowrap">
                      {row.staff}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border ${row.statusClass}`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-right font-medium text-[#141413] tabular-nums whitespace-nowrap">
                      {row.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "teams" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:grid-rows-2">
            {teams.map((team, idx) => (
              <div
                key={team.name}
                className={`p-5 sm:p-6 flex items-start justify-between gap-4 border-[#E5E0D8] ${
                  idx % 2 === 0 ? "sm:border-r" : ""
                } ${idx < 2 ? "sm:border-b" : ""}`}
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#141413]">{team.name}</p>
                  <p className="text-xs text-[#57534E]">{team.role}</p>
                </div>
                <div className="text-right tabular-nums">
                  <p className="text-xs font-medium text-[#1B3B2B] bg-[#F4F0EA] border border-[#E5E0D8] px-2.5 py-1 rounded-md">
                    {t("landing.previewTeamMembersCount", { count: team.count })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "stock" && (
          <div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E0D8] text-[11px] uppercase tracking-wider text-[#57534E] bg-[#FAF8F5]/60">
                    <th className="py-2.5 px-4 sm:px-6 font-medium">
                      {t("landing.previewStockColProduct")}
                    </th>
                    <th className="py-2.5 px-4 font-medium">
                      {t("landing.previewStockColQty")}
                    </th>
                    <th className="py-2.5 px-4 font-medium">
                      {t("landing.previewStockColState")}
                    </th>
                    <th className="py-2.5 px-4 sm:px-6 font-medium text-right">
                      {t("landing.previewStockColPrice")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D8] text-sm">
                  {stockRows.map((item) => (
                    <tr key={item.name} className="hover:bg-[#FAF8F5]/60 transition-colors">
                      <td className="py-3.5 px-4 sm:px-6 font-medium text-[#141413]">
                        {item.name}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#57534E] tabular-nums whitespace-nowrap">
                        {t("landing.previewStockUnits", { count: item.qty })}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border ${item.stateClass}`}
                        >
                          {item.state}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 sm:px-6 text-right font-medium text-[#141413] tabular-nums whitespace-nowrap">
                        {item.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-4 sm:px-6 py-3.5 border-t border-[#E5E0D8] bg-[#FAF8F5] flex flex-wrap items-center justify-between gap-4 text-xs tabular-nums">
              <span className="text-[#57534E]">
                {t("landing.previewSalesServices")}:{" "}
                <strong className="text-[#141413]">5 320 MAD</strong>
              </span>
              <span className="text-[#57534E]">
                {t("landing.previewSalesProducts")}:{" "}
                <strong className="text-[#141413]">1 520 MAD</strong>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
