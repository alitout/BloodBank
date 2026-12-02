import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import FormDialog from "./FormDialog.jsx";
import { useLanguage } from "./LanguageContext.jsx";
import { API_BASE_URL } from "../utils/api.js";

export default function PasswordRecovery({ reset = false, onClose }) {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const token = new URLSearchParams(location.hash.slice(1)).get("resetToken");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const validLink = !reset || /^[a-f0-9]{64}$/.test(token || "");
  const close = () => {
    if (busy) return;
    if (reset) navigate("/login", { replace: true });
    else onClose?.();
  };

  const submit = async (event) => {
    event.preventDefault();
    if (busy || !validLink) return;
    setError("");
    if (reset && password !== confirmation) {
      setError(t("passwordsDoNotMatch"));
      return;
    }
    setBusy(true);
    try {
      const action = reset ? "reset-password" : "forgot-password";
      const response = await fetch(`${API_BASE_URL}/auth/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reset ? { token, password } : { email }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.error || t("passwordRecoveryFailed"));
      setPassword("");
      setConfirmation("");
      setDone(true);
    } catch (reason) {
      setError(reason.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <FormDialog title={t(reset ? "resetPassword" : "forgotPassword")} onClose={close}>
      <form onSubmit={submit} className="space-y-4">
        {!validLink && <p role="alert">{t("invalidPasswordResetLink")}</p>}
        {done && <p role="status">{t(reset ? "passwordResetComplete" : "passwordResetRequested")}</p>}
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        {validLink && !done && (reset ? (
          <>
            <p className="text-sm">{t("passwordResetRequirements")}</p>
            <label className="block">{t("password")}
              <input autoFocus required minLength={12} type="password" autoComplete="new-password"
                disabled={busy} value={password} onChange={(event) => setPassword(event.target.value)}
                className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-slate-800 focus:border-red-600 focus:outline-none" />
            </label>
            <label className="block">{t("confirmPassword")}
              <input required type="password" autoComplete="new-password" disabled={busy} value={confirmation}
                onChange={(event) => setConfirmation(event.target.value)} className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-slate-800 focus:border-red-600 focus:outline-none" />
            </label>
          </>
        ) : (
          <label className="block">{t("email")}
            <input autoFocus required type="email" autoComplete="email" disabled={busy} value={email}
              onChange={(event) => setEmail(event.target.value)} className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-slate-800 focus:border-red-600 focus:outline-none" />
          </label>
        ))}
        <div className="flex justify-end gap-2">
          <button type="button" disabled={busy} onClick={close} className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50 disabled:opacity-50">
            {t(done && reset ? "login" : "close")}
          </button>
          {validLink && !done && <button type="submit" disabled={busy} className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50">
            {busy && <span className="loading-ring loading-ring--small me-2" aria-hidden="true" />}
            {t(busy ? "loading" : reset ? "resetPassword" : "sendPasswordReset")}
          </button>}
        </div>
      </form>
    </FormDialog>
  );
}
