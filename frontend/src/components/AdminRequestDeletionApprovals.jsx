import RejectionDialog from "./RejectionDialog.jsx";
import React, { useEffect, useState } from "react";
import { AlertCircle, CheckCircle, Clock, Trash2, XCircle } from "lucide-react";
import { useAuth } from "./AuthContext.jsx";
import { useLanguage } from "./LanguageContext.jsx";
import { API_BASE_URL, getAccessToken } from "../utils/api.js";

export default function AdminRequestDeletionApprovals({ onRequestsChange }) {
  const { accessToken } = useAuth();
  const { t } = useLanguage();
  const [requests, setRequests] = useState(null);
  const [decision, setDecision] = useState(null);
  const [busy, setBusy] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [actionError, setActionError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const endpoint = `${API_BASE_URL}/requesters/admin`;

  useEffect(() => {
    if (!accessToken) return;
    let controller;
    const load = async () => {
      controller?.abort();
      const next = new AbortController();
      controller = next;
      try {
        const response = await fetch(`${endpoint}/pending-deletions`, {
          headers: { Authorization: `Bearer ${getAccessToken() || accessToken}` },
          signal: next.signal,
        });
        const data = await response.json();
        if (!response.ok || !Array.isArray(data.requests)) throw new Error("Invalid deletion queue response");
        if (next.signal.aborted) return;
        setRequests(data.requests);
        setLoadError(false);
      } catch {
        if (!next.signal.aborted) setLoadError(true);
      }
    };
    load();
    const timer = window.setInterval(load, 60000);
    return () => {
      controller?.abort();
      window.clearInterval(timer);
    };
  }, [accessToken, endpoint, refresh]);

  useEffect(() => {
    onRequestsChange?.(requests);
  }, [requests, onRequestsChange]);

  const select = (request, action) => {
    setDecision({ id: request._id, requestedAt: request.deletionRequest?.requestedAt, action });
    setActionError("");
  };

  const submit = async (reason) => {
    if (!decision || busy) return;
    const { id, action, requestedAt } = decision;
    setBusy(true);
    setActionError("");
    try {
      const response = await fetch(`${endpoint}/${id}/deletion/${action}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${getAccessToken() || accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          requestedAt,
          ...(action === "reject" ? { rejectionReason: reason.trim() } : {}),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || t("requestDeletionReviewFailed"));
      setRequests((items) => items.filter((item) => item._id !== id));
      setDecision(null);
      setRefresh((value) => value + 1);
      window.dispatchEvent(new CustomEvent("admin-pending-updated"));
    } catch (error) {
      setActionError(error.message || t("requestDeletionReviewFailed"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3">
      {(loadError || actionError) && (
        <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {actionError || t("requestDeletionsLoadFailed")}
        </div>
      )}
      {!requests && !loadError && (
        <div role="status" aria-label={t("loading")} className="py-4 text-center">
          <span className="loading-ring" aria-hidden="true" />
        </div>
      )}
      {requests?.length === 0 && (
        <div className="rounded-lg bg-slate-50 p-6 text-center text-sm text-slate-500">
          <CheckCircle className="mx-auto mb-2 h-8 w-8 text-slate-400" aria-hidden="true" />
          {t("noPendingRequestDeletions")}
        </div>
      )}
      {requests?.map((request) => (
        <article key={request._id} className="pending-review-card">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div>
              <h4 className="font-bold text-slate-900">{[request.fname, request.fatherName, request.lname].filter(Boolean).join(" ")}</h4>
              <p className="mt-1 text-sm text-slate-600">{[request.hospital, request.bloodType].filter(Boolean).join(" · ")}</p>
            </div>
            <span className="inline-flex items-center gap-1 self-start rounded-full bg-rose-100 px-3 py-1.5 text-xs font-semibold text-rose-800">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {t("pendingReview")}
            </span>
          </div>
          <div className="mt-4 rounded-lg border border-rose-100 bg-rose-50 p-3 text-sm">
            <p className="font-semibold text-rose-900">{t("deletionReason")}</p>
            <p className="mt-1 whitespace-pre-wrap break-words">{request.deletionRequest?.reason || t("notProvided")}</p>
          </div>
          {decision?.id === request._id && decision.action === "approve" ? (
            <form onSubmit={(event) => { event.preventDefault(); submit(); }} className="mt-3 space-y-2">
              <p>{t("confirmApproveRequestDeletion")}</p>
              <div className="flex flex-wrap gap-2">
                <button type="submit" disabled={busy} className="rounded bg-red-700 px-3 py-2 text-white disabled:opacity-50">
                  {busy && <span className="loading-ring loading-ring--small me-2" aria-hidden="true" />}
                  {t("approveRequestDeletion")}
                </button>
                <button type="button" disabled={busy} onClick={() => setDecision(null)} className="rounded border px-3 py-2">
                  {t("cancel")}
                </button>
              </div>
            </form>
          ) : (
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button type="button" disabled={busy} onClick={() => select(request, "approve")} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700 disabled:opacity-50">
                <Trash2 className="h-4 w-4" aria-hidden="true" />{t("approveRequestDeletion")}
              </button>
              <button type="button" disabled={busy} onClick={() => select(request, "reject")} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-50">
                <XCircle className="h-4 w-4" aria-hidden="true" />{t("reject")}
              </button>
            </div>
          )}
        </article>
      ))}
      {decision?.action === "reject" && (
        <RejectionDialog title={t("rejectRequestDeletion")} busy={busy} error={actionError}
          onClose={() => setDecision(null)} onReject={submit} />
      )}
    </div>
  );
}
