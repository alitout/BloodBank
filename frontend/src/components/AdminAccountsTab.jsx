import PhoneInput from "./PhoneInput.jsx";
import { CsvImportButton } from "./AccountCsvImport.jsx";
import React, { useState, useEffect } from "react";
import { useLanguage } from "./LanguageContext.jsx";
import { useAuth } from "./AuthContext.jsx";
import { useDataCache } from "./DataCacheContext.jsx";
import { API_BASE_URL, getAccessToken } from "../utils/api.js";
import { Building2, CheckCircle, Clock, Edit2, Shield, Trash2, Users, X } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { ConfigurableTable } from "./ConfigurableTable.jsx";

const BLOOD_TYPES = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];

const accountName = (account) => {
  if (account.role === "hospital") return account.hospitalName || "";
  const names = account.role === "super_admin"
    ? [account.superAdminFName, account.superAdminLName]
    : [account.fname, account.lname];
  return names.filter(Boolean).join(" ");
};

export const AdminAccountsTab = () => {
  const { t } = useLanguage();
  const { accessToken, user } = useAuth();
  const { getCachedData, invalidateCache } = useDataCache();
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingAccount, setEditingAccount] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [editError, setEditError] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const tabs = [
    { role: "donor", label: t("donors"), Icon: Users },
    { role: "super_admin", label: t("administratorAccounts"), Icon: Shield },
    { role: "hospital", label: t("hospitalAccounts"), Icon: Building2 },
  ];
  const activeTab = tabs.find(({ role }) => role === searchParams.get("accountRole")) || tabs[0];
  const isDonors = activeTab.role === "donor";

  useEffect(() => {
    if (!accessToken) return;
    fetchAccounts();
  }, [accessToken]);

  const fetchAccounts = async ({ force = false } = {}) => {
    try {
      setError("");
      // Check cache first
      const cachedAccounts = getCachedData(user?.role, 'accounts');
      if (!force && cachedAccounts) {
        setAccounts(Array.isArray(cachedAccounts) ? cachedAccounts : []);
        setLoading(false);
        return;
      }

      // Fallback to fetch if cache empty
      setLoading(true);
      const token = getAccessToken();
      if (!token) {
        throw new Error('No authentication token found. Please log in.');
      }
      const response = await fetch(`${API_BASE_URL}/auth/admin/accounts`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch accounts");
      const data = await response.json();
      setAccounts(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching accounts:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (uid) => {
    try {
      const token = getAccessToken();
      if (!token) throw new Error('No authentication token found.');
      const response = await fetch(`${API_BASE_URL}/auth/admin/verify/${uid}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ verifiedByAdmin: true }),
      });
      if (!response.ok) throw new Error("Failed to verify account");
      invalidateCache(user?.role, 'accounts');
      fetchAccounts();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (account) => {
    setEditingAccount(account);
    setEditError("");
    setEditForm({
      email: account.email,
      phone: account.phone,
      role: account.role,
      fname: (account.role === "super_admin" ? account.superAdminFName : account.fname) || "",
      lname: (account.role === "super_admin" ? account.superAdminLName : account.lname) || "",
    });
  };

  const handleSaveEdit = async () => {
    if (!editingAccount || savingEdit) return;
    setEditError("");
    const admin = editingAccount.role === "super_admin";
    const original = { phone: editingAccount.phone, fname: admin ? editingAccount.superAdminFName : editingAccount.fname,
      lname: admin ? editingAccount.superAdminLName : editingAccount.lname };
    const fields = editingAccount.role === "hospital" ? ["phone"] : ["phone", "fname", "lname"];
    const changes = {};
    for (const field of fields) {
      const value = String(editForm[field] ?? "").trim();
      if (value !== String(original[field] ?? "").trim()) {
        if (!value) {
          setEditError(t("accountEditFieldRequired"));
          return;
        }
        changes[field] = value;
      }
    }
    if (Object.keys(changes).length === 0) {
      setEditingAccount(null);
      return;
    }

    setSavingEdit(true);
    try {
      const token = getAccessToken();
      if (!token) throw new Error('No authentication token found.');
      const response = await fetch(`${API_BASE_URL}/auth/admin/users/${encodeURIComponent(editingAccount.uid)}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(changes),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.error || result?.message || t("accountEditFailed"));
      }
      setEditingAccount(null);
      invalidateCache(user?.role, "accounts");
      await fetchAccounts({ force: true });
    } catch (err) {
      setEditError(err.message);
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDelete = async (uid) => {
    if (!confirm(t("confirmDeleteAccount"))) return;
    try {
      const token = getAccessToken();
      if (!token) throw new Error('No authentication token found.');
      const response = await fetch(`${API_BASE_URL}/auth/admin/delete/${uid}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ adminEmail: user?.email }),
      });
      if (!response.ok) throw new Error("Failed to delete account");
      invalidateCache(user?.role, "accounts");
      await fetchAccounts({ force: true });
    } catch (err) {
      setError(err.message);
    }
  };

  const getRoleDisplay = (role) => {
    const roleMap = {
      donor: t("role_donor"),
      hospital: t("role_hospital"),
      super_admin: t("role_super_admin"),
    };
    return roleMap[role] || role;
  };

  const getStatusDisplay = (account) => {
    if (account.verifiedByAdmin) {
      return (
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green-600" />
          <span className="text-green-600 text-xs font-semibold">
            {t("verified")}
          </span>
        </div>
      );
    } else {
      return (
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-yellow-600" />
          <span className="text-yellow-600 text-xs font-semibold">
            {t("pending")}
          </span>
        </div>
      );
    }
  };

  const columns = [
    { key: "email", label: t("email"), visible: true },
    { key: "phone", label: t("phone"), visible: true },
    {
      key: "displayName",
      label: t("name"),
      visible: true,
      render: (name) => name || t("notProvided"),
    },
    {
      key: "role",
      label: t("role"),
      visible: true,
      render: (role) => getRoleDisplay(role),
    },
    {
      key: "verifiedByAdmin",
      label: t("status"),
      visible: true,
      render: (_, row) => getStatusDisplay(row),
    },
  ];

  if (isDonors) {
    columns.splice(3, 0, {
      key: "bloodType",
      label: t("bloodType"),
      visible: true,
      render: (bloodType) => bloodType || t("notProvided"),
      filterValue: (bloodType) => bloodType || t("notProvided"),
    });
  }

  const visibleAccounts = accounts
    .filter((account) => account.role === activeTab.role)
    .map((account) => ({ ...account, displayName: accountName(account) }));
  const searchableFields = ["email", "phone", "displayName"];
  const filterOptions = isDonors ? { bloodType: [...BLOOD_TYPES, t("notProvided")] } : {};

  const actions = [
    {
      label: t("edit"),
      icon: Edit2,
      onClick: handleEdit,
      className: "text-blue-600 hover:text-blue-800 p-1",
    },
    {
      label: t("delete"),
      icon: Trash2,
      onClick: (account) => handleDelete(account.uid),
      className: "text-red-600 hover:text-red-800 p-1",
    },
  ];

  if (loading) return (
    <div className="text-center py-4" role="status" aria-label={t("loading")}>
      <span className="loading-ring loading-ring--large" aria-hidden="true" />
    </div>
  );

  return (
    <>
      {error && <div className="bg-red-50 text-red-600 p-3 rounded mb-4">{error}</div>}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <nav aria-label={t("accountsTab")} className="flex flex-wrap gap-2">
          {tabs.map(({ role, label, Icon }) => (
            <button key={role} type="button" aria-pressed={activeTab.role === role}
              onClick={() => {
                const next = new URLSearchParams(searchParams);
                next.set("accountRole", role);
                setSearchParams(next);
              }}
              className={`flex items-center gap-2 rounded-lg border px-4 py-2 font-semibold ${activeTab.role === role
                ? "border-red-300 bg-red-50 text-red-800"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}>
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </nav>
        <div className="ms-auto">
          <CsvImportButton mode="accounts" onImported={() => fetchAccounts({ force: true })} />
        </div>
      </div>

      <ConfigurableTable
        key={activeTab.role}
        columns={columns}
        data={visibleAccounts}
        title={activeTab.label}
        actions={actions}
        searchableFields={searchableFields}
        filterOptions={filterOptions}
      />

      {/* Edit Modal */}
      {editingAccount && (
        <div className="fixed inset-0 dialog-backdrop flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-slate-900">
                {t("editAccount")}
              </h3>
              <button
                onClick={() => setEditingAccount(null)}
                disabled={savingEdit}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              {editError && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{editError}</p>}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("email")}
                </label>
                <input
                  type="email"
                  value={editForm.email}
                  readOnly
                  className="w-full border border-slate-300 rounded px-3 py-2 bg-slate-50"
                />
              </div>

              {editForm.role !== "hospital" && <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    {t("fname")}
                  </label>
                  <input
                    type="text"
                    value={editForm.fname}
                    onChange={(e) => setEditForm({ ...editForm, fname: e.target.value })}
                    className="w-full border border-slate-300 rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    {t("lname")}
                  </label>
                  <input
                    type="text"
                    value={editForm.lname}
                    onChange={(e) => setEditForm({ ...editForm, lname: e.target.value })}
                    className="w-full border border-slate-300 rounded px-3 py-2"
                  />
                </div>
              </div>}

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("phone")}
                </label>
                <PhoneInput
                  value={editForm.phone}
                  onChange={(number) => setEditForm({ ...editForm, phone: number })}
                  className="w-full border border-slate-300 rounded px-3 py-2"
                />
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleSaveEdit}
                  disabled={savingEdit}
                  className="flex-1 bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 disabled:opacity-50"
                >
                  {t("save")}
                </button>
                <button
                  onClick={() => setEditingAccount(null)}
                  disabled={savingEdit}
                  className="flex-1 bg-slate-200 text-slate-700 py-2 rounded font-semibold hover:bg-slate-300"
                >
                  {t("cancel")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
