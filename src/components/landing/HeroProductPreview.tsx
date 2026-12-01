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
      statusClass: "text-[#5E4387] bg-[#F0EAF7] border-[#C9B8E2]",
      amount: "450 MAD",
    },
    {
      time: "11:00",
      service: t("landing.previewAppt2Service"),
      client: t("landing.previewAppt2Client"),
      staff: t("landing.previewAppt2Staff"),
      status: t("landing.previewStatusConfirmed"),
      statusClass: "text-[#5E4387] bg-[#F0EAF7] border-[#C9B8E2]",
      amount: "350 MAD",
    },
    {
      time: "13:30",
      service: t("landing.previewAppt3Service"),
      client: t("landing.previewAppt3Client"),
      staff: t("landing.previewAppt3Staff"),
      status: t("landing.previewStatusPending"),
      statusClass: "text-[#8A5A2B] bg-[#FBF6F0] border-[#E7D8C5]",
      amount: "300 MAD",
    },
    {
      time: "15:00",
      service: t("landing.previewAppt4Service"),
      client: t("landing.previewAppt4Client"),
      staff: t("landing.previewAppt4Staff"),
      status: t("landing.previewStatusCompleted"),
      statusClass: "text-[#3F5A3B] bg-[#F1F6F0] border-[#CEE0CC]",
      amount: "280 MAD",
    },
  ];

  const teams = [
    {
      name: t("landing.previewTeamHammam"),
      role: t("landing.previewTeamHammamRole"),
      count: 4,
    },
    {
      name: t("landing.previewTeamMassage"),
      role: t("landing.previewTeamMassageRole"),
      count: 5,
    },
    {
      name: t("landing.previewTeamFacial"),
      role: t("landing.previewTeamFacialRole"),
      count: 3,
    },
    {
      name: t("landing.previewTeamMenage"),
      role: t("landing.previewTeamMenageRole"),
      count: 2,
    },
  ];

  const stockRows = [
    {
      name: t("landing.previewStockItem1"),
      qty: 3,
      price: "180 MAD",
      state: t("landing.previewStockLow"),
      stateClass: "text-[#8A5A2B] bg-[#FBF6F0] border-[#E7D8C5]",
    },
    {
      name: t("landing.previewStockItem2"),
      qty: 18,
      price: "95 MAD",
      state: t("landing.previewStockOk"),
      stateClass: "text-[#3F5A3B] bg-[#F1F6F0] border-[#CEE0CC]",
    },
    {
      name: t("landing.previewStockItem3"),
      qty: 0,
      price: "120 MAD",
      state: t("landing.previewStockOut"),
      stateClass: "text-[#9A3434] bg-[#FDF2F2] border-[#F0D5D5]",
    },
    {
      name: t("landing.previewStockItem4"),
      qty: 9,
      price: "140 MAD",
      state: t("landing.previewStockOk"),
      stateClass: "text-[#3F5A3B] bg-[#F1F6F0] border-[#CEE0CC]",
    },
  ];

  return (
    <div className="h-full rounded-xl bg-white border border-[#EAE4F2] overflow-hidden flex flex-col">
      {/* Frame Top Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-[#EAE4F2] bg-[#FAF8FC] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D8CDE8]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#D8CDE8]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#D8CDE8]" />
          </div>
          <span className="text-xs font-mono font-medium text-[#524861]">
            {t("landing.previewAppUrl")}
          </span>
        </div>

        {/* Interactive Tabs */}
        <div
          role="tablist"
          aria-label="YoSpa workspace preview"
          className="inline-flex items-center p-0.5 rounded-lg bg-[#F0EAF7] border border-[#C9B8E2]/70"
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
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#7455A4] text-white"
                    : "text-[#4B4257] hover:text-[#241B2F]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary Strip */}
      <div className="px-4 sm:px-6 py-3 border-b border-[#EAE4F2] bg-white flex flex-wrap items-center justify-between gap-3 text-sm tabular-nums">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#4B4257]">
          <span className="font-semibold text-[#241B2F]">
            {t("landing.previewSummaryBookings")}
          </span>
          <span aria-hidden="true" className="text-[#C9B8E2]">
            /
          </span>
          <span className="font-semibold text-[#241B2F]">
            {t("landing.previewSummaryRevenue")}
          </span>
          <span aria-hidden="true" className="text-[#C9B8E2]">
            /
          </span>
          <span className="text-[#7455A4] font-semibold">
            {t("landing.previewSummaryConflicts")}
          </span>
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white flex-1 flex flex-col justify-between">
        {activeTab === "agenda" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EAE4F2] text-xs uppercase tracking-wider text-[#524861] bg-[#FAF8FC]/80">
                  <th className="py-3 px-4 sm:px-6 font-semibold">{t("landing.previewColTime")}</th>
                  <th className="py-3 px-3 font-semibold">{t("landing.previewColService")}</th>
                  <th className="py-3 px-3 font-semibold hidden sm:table-cell">
                    {t("landing.previewColPractitioner")}
                  </th>
                  <th className="py-3 px-3 font-semibold">{t("landing.previewColStatus")}</th>
                  <th className="py-3 px-4 sm:px-6 font-semibold text-right">
                    {t("landing.previewColAmount")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4F2] text-sm">
                {agendaRows.map((row) => (
                  <tr key={row.time} className="hover:bg-[#FAF8FC] transition-colors">
                    <td className="py-3.5 px-4 sm:px-6 font-mono text-xs font-medium text-[#524861] tabular-nums whitespace-nowrap">
                      {row.time}
                    </td>
                    <td className="py-3.5 px-3">
                      <p className="font-semibold text-[#241B2F]">{row.service}</p>
                      <p className="text-xs text-[#524861] mt-0.5">{row.client}</p>
                    </td>
                    <td className="py-3.5 px-3 text-sm text-[#4B4257] hidden sm:table-cell whitespace-nowrap">
                      {row.staff}
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold border ${row.statusClass}`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-right font-semibold text-[#241B2F] tabular-nums whitespace-nowrap">
                      {row.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "teams" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 flex-1">
            {teams.map((team, idx) => (
              <div
                key={team.name}
                className={`p-6 flex items-start justify-between gap-4 border-[#EAE4F2] ${
                  idx > 0 ? "border-t" : ""
                } ${idx < 2 ? "sm:border-t-0" : "sm:border-t"} ${
                  idx % 2 === 0 ? "sm:border-r" : ""
                }`}
              >
                <div className="space-y-1">
                  <p className="text-[15px] font-semibold text-[#241B2F]">{team.name}</p>
                  <p className="text-sm text-[#524861]">{team.role}</p>
                </div>
                <span className="text-xs font-semibold text-[#5E4387] bg-[#F0EAF7] border border-[#C9B8E2]/80 px-2.5 py-1 rounded-md tabular-nums">
                  {t("landing.previewTeamMembersCount", { count: team.count })}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "stock" && (
          <div className="flex-1 flex flex-col justify-between">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EAE4F2] text-xs uppercase tracking-wider text-[#524861] bg-[#FAF8FC]/80">
                    <th className="py-3 px-4 sm:px-6 font-semibold">
                      {t("landing.previewStockColProduct")}
                    </th>
                    <th className="py-3 px-3 font-semibold">
                      {t("landing.previewStockColQty")}
                    </th>
                    <th className="py-3 px-3 font-semibold">
                      {t("landing.previewStockColState")}
                    </th>
                    <th className="py-3 px-4 sm:px-6 font-semibold text-right">
                      {t("landing.previewStockColPrice")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE4F2] text-sm">
                  {stockRows.map((item) => (
                    <tr key={item.name} className="hover:bg-[#FAF8FC] transition-colors">
                      <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#241B2F]">
                        {item.name}
                      </td>
                      <td className="py-3.5 px-3 text-sm text-[#4B4257] tabular-nums whitespace-nowrap">
                        {t("landing.previewStockUnits", { count: item.qty })}
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold border ${item.stateClass}`}
                        >
                          {item.state}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 sm:px-6 text-right font-semibold text-[#241B2F] tabular-nums whitespace-nowrap">
                        {item.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-4 sm:px-6 py-3.5 border-t border-[#EAE4F2] bg-[#FAF8FC] flex flex-wrap items-center justify-between gap-4 text-sm tabular-nums">
              <span className="text-[#4B4257]">
                {t("landing.previewSalesServices")}:{" "}
                <strong className="text-[#241B2F]">5 320 MAD</strong>
              </span>
              <span className="text-[#4B4257]">
                {t("landing.previewSalesProducts")}:{" "}
                <strong className="text-[#241B2F]">1 520 MAD</strong>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
