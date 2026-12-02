import React, { useRef, useState } from "react";
import { parse } from "csv-parse/browser/esm/sync";
import { Upload } from "lucide-react";
import FormDialog from "./FormDialog.jsx";
import { useLanguage } from "./LanguageContext.jsx";
import { useAuth } from "./AuthContext.jsx";
import { useDataCache } from "./DataCacheContext.jsx";
import { API_BASE_URL, authAPI, getAccessToken } from "../utils/api.js";

const fieldsByRole = {
  directory: ["name", "location", "phoneNumber", "address"],
  donor: ["email", "phone", "password", "fname", "lname", "bloodType", "dateOfBirth", "biologicalSex"],
  super_admin: ["email", "phone", "password", "superAdminFName", "superAdminLName"],
};

const creators = {
  directory: async (row) => {
    const response = await fetch(`${API_BASE_URL}/hospitals`, {
      method: "POST",
      headers: { Authorization: `Bearer ${getAccessToken()}`, "Content-Type": "application/json" },
      body: JSON.stringify(row),
    });
    const data = await response.json().catch(() => null);
    return { success: response.ok, error: data?.error };
  },
  donor: (row) => authAPI.createDonorByAdmin(row),
  super_admin: (row) => authAPI.createSuperAdminByAdmin(...fieldsByRole.super_admin.map((key) => row[key])),
};

const importLabels = {
  accounts: "importAccountsCsv",
  directory: "importHospitalsCsv",
};

export function CsvImportButton({ mode, onImported }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}
        className="flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700">
        <Upload className="h-4 w-4" aria-hidden="true" />
        {t(importLabels[mode])}
      </button>
      {open && <AccountCsvImport mode={mode} onClose={(changed) => {
        setOpen(false);
        if (changed) onImported?.();
      }} />}
    </>
  );
}

function AccountCsvImport({ mode, onClose }) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { invalidateCache } = useDataCache();
  const [role, setRole] = useState(mode === "accounts" ? "donor" : mode);
  const fileInput = useRef(null);
  const imported = useRef(false);
  const label = t(importLabels[mode]);
  const close = () => { if (!busy) onClose(imported.current); };
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const fields = fieldsByRole[role];

  const submit = async (event) => {
    event.preventDefault();
    if (!file || busy) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      if (file.size > 128 * 1024) throw new Error(t("csvTooLarge"));
      const records = parse(await file.text(), { bom: true, skip_empty_lines: true });
      const [headers, ...rows] = records;
      if (!headers || headers.length !== fields.length || new Set(headers).size !== fields.length ||
          fields.some((key) => !headers.includes(key))) throw new Error(t("csvInvalidHeaders"));
      if (rows.length < 1 || rows.length > 50) throw new Error(t("csvRowLimit"));

      let created = 0;
      const failures = [];
      for (const [index, values] of rows.entries()) {
        const row = Object.fromEntries(headers.map((key, column) => [key, key === "password" ? values[column] : values[column].trim()]));
        try {
          if (fields.some((key) => !(role === "directory" && key === "address") && !row[key])) throw new Error(t("csvMissingValue"));
          const response = await creators[role](row);
          if (!response.success) throw new Error(response.error || t("accountEditFailed"));
          created++;
        } catch (reason) {
          failures.push({ row: index + 1, reason: reason.message });
        }
      }
      if (created) {
        imported.current = true;
        invalidateCache(user?.role, role === "directory" ? "hospitals" : "accounts");
        if (role !== "directory") window.dispatchEvent(new CustomEvent("admin-pending-updated"));
      }
      setResult({ created, failures });
      setFile(null);
      fileInput.current.value = "";
    } catch (reason) {
      setError(reason.code?.startsWith("CSV_") ? t("csvInvalidFile") : reason.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <FormDialog title={label} onClose={close}>
      <form onSubmit={submit} className="space-y-4">
        {mode === "accounts" && <label className="block">{t("role")}
          <select value={role} disabled={busy} onChange={(event) => { setRole(event.target.value); setResult(null); }}
            className="mt-1 block w-full rounded border p-2">
            {["donor", "super_admin"].map((key) => <option key={key} value={key}>{t(`role_${key}`)}</option>)}
          </select>
        </label>}
        <p className="text-sm">{t(mode === "accounts" ? "csvInstructions" : "hospitalCsvInstructions")}</p>
        <pre dir="ltr" className="overflow-x-auto rounded bg-slate-200 p-2 text-xs">{fields.join(",")}</pre>
        <a download={role === "directory" ? "hospitals.csv" : `accounts-${role}.csv`} href={`data:text/csv;charset=utf-8,${encodeURIComponent(fields.join(",") + "\n")}`}
          className="text-sm font-semibold text-red-600 underline">{t("csvDownloadTemplate")}</a>
        <input ref={fileInput} aria-label={label} type="file" accept=".csv,text/csv" disabled={busy}
          onChange={(event) => setFile(event.target.files?.[0] || null)} className="block w-full rounded border p-2" />
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        {result && <div role="status" className="text-sm">
          <p>{t("csvCreated")} {result.created} · {t("csvFailed")} {result.failures.length}</p>
          <ul className="mt-2 space-y-1">{result.failures.map(({ row, reason }) => (
            <li key={row}>{t("csvRecord")} {row}: {reason}</li>
          ))}</ul>
        </div>}
        <div className="flex justify-end gap-2">
          <button type="button" disabled={busy} onClick={close} className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50 disabled:opacity-50">{t("close")}</button>
          <button type="submit" disabled={busy || !file} className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50">
            {busy && <span className="loading-ring loading-ring--small me-2" aria-hidden="true" />}
            {busy ? t("loading") : label}
          </button>
        </div>
      </form>
    </FormDialog>
  );
}
