import React, { useState } from "react";
import FormDialog from "./FormDialog.jsx";
import { useLanguage } from "./LanguageContext.jsx";

export default function RejectionDialog({ title, description, busy = false, error, onClose, onReject }) {
  const { t } = useLanguage();
  const [reason, setReason] = useState("");

  return (
    <FormDialog compact title={title || t("reject")} onClose={() => { if (!busy) onClose(); }}>
      <form onSubmit={(event) => {
        event.preventDefault();
        if (!busy && reason.trim()) onReject(reason.trim());
      }}>
        <label className="block text-sm text-slate-600">
          {description || t("rejectionReasonRequired")}
          <textarea
            autoFocus required disabled={busy} rows={4} maxLength={500}
            value={reason} onChange={(event) => setReason(event.target.value)}
            placeholder={t("enterRejectionReason")}
            className="mt-4 w-full rounded-lg border border-slate-300 bg-white p-3 focus:border-red-500 focus:outline-none"
          />
        </label>
        <p className="mt-1 text-right text-xs text-slate-500">{reason.length}/500</p>
        {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
        <div className="mt-4 flex gap-3">
          <button type="button" onClick={onClose} disabled={busy}
            className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50 disabled:opacity-50">
            {t("cancel")}
          </button>
          <button type="submit" disabled={busy || !reason.trim()}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50">
            {busy && <span className="loading-ring loading-ring--small" aria-hidden="true" />}
            {t(busy ? "rejectingDecision" : "confirmRejection")}
          </button>
        </div>
      </form>
    </FormDialog>
  );
}
