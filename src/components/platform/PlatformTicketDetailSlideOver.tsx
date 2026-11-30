"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { SlideOver } from "@/components/ui/SlideOver";
import { Spinner } from "@/components/ui/Spinner";
import { apiFetch } from "@/lib/api";
import { useToast } from "@/context/ToastContext";
import { useLocale } from "@/i18n";
import {
  Ticket,
  TicketMessage,
  TicketStatus,
  TicketPriority,
  TICKET_CATEGORIES,
} from "@/types";
import {
  LifeBuoy,
  Send,
  ShieldCheck,
  Building2,
  AlertTriangle,
  Save,
} from "lucide-react";

interface PlatformTicketDetailSlideOverProps {
  ticketId: number | null;
  open: boolean;
  onClose: () => void;
  onUpdated: () => void;
}

export function PlatformTicketDetailSlideOver({
  ticketId,
  open,
  onClose,
  onUpdated,
}: PlatformTicketDetailSlideOverProps) {
  const toast = useToast();
  const { t, formatDate } = useLocale();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusVal, setStatusVal] = useState<TicketStatus>("open");
  const [priorityVal, setPriorityVal] = useState<TicketPriority>("medium");
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [replyBody, setReplyBody] = useState("");
  const [sendingReply, setSendingReply] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const fetchTicket = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch<Ticket>(`/platform/tickets/${id}`);
      setTicket(data);
      setStatusVal(data.status);
      setPriorityVal(data.priority);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load ticket.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open && ticketId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- load ticket on drawer open
      fetchTicket(ticketId);
    } else {
      setTicket(null);
      setReplyBody("");
      setError(null);
    }
  }, [open, ticketId, fetchTicket]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleUpdateAttributes = async () => {
    if (!ticketId) return;

    setUpdatingStatus(true);
    try {
      const res = await apiFetch<{ message: string; ticket: Ticket }>(
        `/platform/tickets/${ticketId}`,
        {
          method: "PATCH",
          body: JSON.stringify({
            status: statusVal,
            priority: priorityVal,
          }),
        }
      );

      toast.success(t("common.success"));
      setTicket((prev) => (prev ? { ...prev, ...res.ticket } : res.ticket));
      onUpdated();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketId || !replyBody.trim()) return;

    setSendingReply(true);
    try {
      const res = await apiFetch<{
        message: string;
        ticket_message: TicketMessage;
        ticket: Ticket;
      }>(`/platform/tickets/${ticketId}/messages`, {
        method: "POST",
        body: JSON.stringify({ body: replyBody.trim() }),
      });

      toast.success(t("platform.platformReplySent"));
      setReplyBody("");

      setTicket((prev) => {
        if (!prev) return res.ticket;
        const currentMessages = prev.messages || [];
        return {
          ...prev,
          ...res.ticket,
          messages: [...currentMessages, res.ticket_message],
          messages_count: (prev.messages_count ?? currentMessages.length) + 1,
        };
      });

      setStatusVal(res.ticket.status);
      onUpdated();
      setTimeout(scrollToBottom, 50);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setSendingReply(false);
    }
  };

  return (
    <SlideOver
      open={open}
      onClose={onClose}
      title={ticket ? ticket.subject : t("tickets.ticketDetails")}
      description={
        ticket
          ? `${t("platform.spas")}: ${ticket.spa?.name || "Spa"} | ${ticket.creator?.name || "User"}`
          : t("common.loading")
      }
      icon={<LifeBuoy className="w-5 h-5 text-[#7455A4]" />}
      width="max-w-2xl"
      footer={
        <div className="flex items-center justify-end w-full">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#7A6F86] hover:text-[#33283D] bg-white border border-[#EAE4F2] rounded-xl transition-colors cursor-pointer"
          >
            {t("common.confirm")}
          </button>
        </div>
      }
    >
      {loading && !ticket ? (
        <div className="py-20 flex flex-col items-center justify-center text-center">
          <Spinner size="lg" />
          <p className="mt-3 text-sm text-[#7A6F86]">{t("common.loading")}</p>
        </div>
      ) : error ? (
        <div className="py-12 px-4 bg-rose-50 border border-rose-200 rounded-2xl text-center">
          <AlertTriangle className="w-8 h-8 text-rose-500 mx-auto mb-2" />
          <p className="text-sm font-semibold text-rose-800">{error}</p>
          <button
            onClick={() => ticketId && fetchTicket(ticketId)}
            className="mt-3 px-3.5 py-1.5 text-xs font-medium text-rose-700 bg-white border border-rose-300 rounded-lg shadow-2xs hover:bg-rose-50"
          >
            {t("common.retry")}
          </button>
        </div>
      ) : ticket ? (
        <div className="space-y-5">
          {/* Spa & Submitter Info Card */}
          <div className="p-4 bg-[#FAF8FC] border border-[#EAE4F2] rounded-2xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#7455A4]" />
                <span className="text-xs font-bold text-[#33283D]">
                  {ticket.spa?.name}
                </span>
                <span className="text-[11px] text-[#A195AD]">
                  ({ticket.spa?.slug})
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-purple-50 text-[#7455A4] border border-[#C9B8E2]/60">
                {t(`tickets.categories.${ticket.category}` as const) || TICKET_CATEGORIES[ticket.category] || ticket.category}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#7A6F86] pt-1 border-t border-[#FAF8FC]">
              <span>
                {ticket.creator?.name} ({ticket.creator?.email})
              </span>
              <span>
                {formatDate(ticket.created_at)}
              </span>
              {ticket.resolved_at && (
                <span className="text-emerald-700 font-medium">
                  {t("tickets.status.resolved")}: {formatDate(ticket.resolved_at)}
                </span>
              )}
            </div>
          </div>

          {/* Quick Updater Toolbar */}
          <div className="p-3.5 bg-white border border-[#EAE4F2] rounded-2xl shadow-xs space-y-2">
            <div className="text-xs font-bold text-[#33283D] uppercase tracking-wider">
              {t("platform.ticketControls")}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-center">
              <div>
                <label className="block text-[11px] font-medium text-[#7A6F86] mb-1">
                  {t("tickets.status.label")}
                </label>
                <select
                  value={statusVal}
                  onChange={(e) => setStatusVal(e.target.value as TicketStatus)}
                  disabled={updatingStatus}
                  className="w-full px-2.5 py-1.5 text-xs rounded-xl border border-[#EAE4F2] bg-white text-[#33283D] focus:outline-hidden focus:ring-2 focus:ring-[#7455A4]/20 focus:border-[#7455A4]"
                >
                  <option value="open">{t("tickets.status.open")}</option>
                  <option value="in_progress">{t("tickets.status.in_progress")}</option>
                  <option value="resolved">{t("tickets.status.resolved")}</option>
                  <option value="closed">{t("tickets.status.closed")}</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#7A6F86] mb-1">
                  {t("tickets.priority.label")}
                </label>
                <select
                  value={priorityVal}
                  onChange={(e) => setPriorityVal(e.target.value as TicketPriority)}
                  disabled={updatingStatus}
                  className="w-full px-2.5 py-1.5 text-xs rounded-xl border border-[#EAE4F2] bg-white text-[#33283D] focus:outline-hidden focus:ring-2 focus:ring-[#7455A4]/20 focus:border-[#7455A4]"
                >
                  <option value="low">{t("tickets.priority.low")}</option>
                  <option value="medium">{t("tickets.priority.medium")}</option>
                  <option value="high">{t("tickets.priority.high")}</option>
                </select>
              </div>

              <div className="sm:self-end">
                <button
                  type="button"
                  onClick={handleUpdateAttributes}
                  disabled={
                    updatingStatus ||
                    (statusVal === ticket.status && priorityVal === ticket.priority)
                  }
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#7455A4] hover:bg-[#5C3E8C] rounded-xl transition-all shadow-xs cursor-pointer disabled:opacity-40"
                >
                  {updatingStatus ? <Spinner size="sm" /> : <Save className="w-3.5 h-3.5" />}
                  <span>{t("platform.saveChanges")}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Conversation Thread */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A6F86]">
              {t("platform.threadHistory")}
            </h3>

            {/* Initial description */}
            <div className="p-4 rounded-2xl bg-white border border-[#EAE4F2] shadow-2xs space-y-2">
              <div className="flex items-center justify-between text-xs text-[#7A6F86]">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#F0EAF7] flex items-center justify-center text-[#7455A4] font-bold text-[10px]">
                    {ticket.creator?.name?.slice(0, 2).toUpperCase() || "OP"}
                  </div>
                  <span className="font-semibold text-[#33283D]">
                    {ticket.creator?.name || t("tickets.originalPoster")}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-sm bg-gray-100 text-[10px] text-gray-600 uppercase">
                    Spa {ticket.creator?.role || "User"}
                  </span>
                </div>
                <span className="text-[11px]">
                  {formatDate(ticket.created_at)}
                </span>
              </div>
              <p className="text-sm text-[#33283D] whitespace-pre-wrap leading-relaxed pt-1">
                {ticket.description}
              </p>
            </div>

            {/* Replies */}
            {ticket.messages && ticket.messages.length > 0 ? (
              ticket.messages.map((msg) => {
                const isPlatform = msg.is_platform_reply;
                return (
                  <div
                    key={msg.id}
                    className={`p-4 rounded-2xl shadow-2xs space-y-2 transition-all ${
                      isPlatform
                        ? "bg-[#FAF7FD] border border-[#C9B8E2] ring-1 ring-[#7455A4]/10"
                        : "bg-white border border-[#EAE4F2]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs text-[#7A6F86]">
                      <div className="flex items-center gap-2">
                        {isPlatform ? (
                          <>
                            <div className="w-6 h-6 rounded-full bg-[#7455A4] flex items-center justify-center text-white">
                              <ShieldCheck className="w-3.5 h-3.5" />
                            </div>
                            <span className="font-bold text-[#7455A4]">
                              {t("tickets.platformSupport")}
                            </span>
                          </>
                        ) : (
                          <>
                            <div className="w-6 h-6 rounded-full bg-[#F0EAF7] flex items-center justify-center text-[#7455A4] font-bold text-[10px]">
                              {msg.user?.name?.slice(0, 2).toUpperCase() || "U"}
                            </div>
                            <span className="font-semibold text-[#33283D]">
                              {msg.user?.name || "Spa User"}
                            </span>
                            {msg.user?.role && (
                              <span className="px-1.5 py-0.5 rounded-sm bg-gray-100 text-[10px] text-gray-600 uppercase">
                                {msg.user.role}
                              </span>
                            )}
                          </>
                        )}
                      </div>
                      <span className="text-[11px]">
                        {msg.created_at
                          ? formatDate(msg.created_at)
                          : "Just now"}
                      </span>
                    </div>

                    <p className="text-sm text-[#33283D] whitespace-pre-wrap leading-relaxed pt-1">
                      {msg.body}
                    </p>
                  </div>
                );
              })
            ) : null}

            <div ref={messagesEndRef} />
          </div>

          {/* Platform Reply Form */}
          <div className="pt-5 border-t border-[#EAE4F2]">
            <form onSubmit={handleSendReply} className="space-y-3">
              <label
                htmlFor="platform-reply-box"
                className="block text-xs font-semibold text-[#33283D]"
              >
                {t("tickets.reply")}
              </label>
              <textarea
                id="platform-reply-box"
                value={replyBody}
                onChange={(e) => setReplyBody(e.target.value)}
                rows={3}
                placeholder={t("tickets.replyPlaceholder")}
                maxLength={5000}
                disabled={sendingReply}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#EAE4F2] bg-white text-[#33283D] placeholder:text-[#A195AD] focus:outline-hidden focus:ring-2 focus:ring-[#7455A4]/20 focus:border-[#7455A4] resize-y"
              />
              <div className="flex items-center justify-end">
                <button
                  type="submit"
                  disabled={sendingReply || !replyBody.trim()}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-[#7455A4] hover:bg-[#5C3E8C] rounded-xl transition-all shadow-xs cursor-pointer disabled:opacity-50"
                >
                  {sendingReply ? <Spinner size="sm" /> : <Send className="w-3.5 h-3.5" />}
                  <span>{t("tickets.sendReply")}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </SlideOver>
  );
}
