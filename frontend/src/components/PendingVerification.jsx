import React, { useCallback, useState, useEffect } from "react";
import { useLanguage } from "./LanguageContext.jsx";
import { useAuth } from "./AuthContext.jsx";
import { useDataCache } from "./DataCacheContext.jsx";
import { CheckCircle } from "lucide-react";
import { authAPI, API_BASE_URL, getAccessToken } from "../utils/api.js";
import { Link, useLocation } from "react-router-dom";
import { AdminProfileRequestsTab } from "./AdminProfileRequestsTab.jsx";
import AdminDonationApprovals from "./AdminDonationApprovals.jsx";
import AdminRequestApprovals from "./AdminRequestApprovals.jsx";
import AdminRequestEditApprovals from "./AdminRequestEditApprovals.jsx";
import AdminRequestDeletionApprovals from "./AdminRequestDeletionApprovals.jsx";

export const PendingVerification = () => {
  const { t, language } = useLanguage();
  const { user: authUser, accessToken } = useAuth();
  const [error, setError] = useState("");
  const { invalidateCache } = useDataCache();
  const [pendingUsers, setPendingUsers] = useState([]);
  const [pendingDeletions, setPendingDeletions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const location = useLocation();
  const [pendingCounts, setPendingCounts,] = useState({ requestApprovals: 0, customHospitals: 0, requestEdits: 0, profileRequests: 0, donations: 0, });
  const [countsLoading, setCountsLoading,] = useState({ requestApprovals: true, customHospitals: true, requestEdits: true, profileRequests: true, donations: true, });

  useEffect(() => {
    if (!accessToken) {
      setCountsLoading({
        requestApprovals: false,
        customHospitals: false,
        profileRequests: false,
        donations: false,
        requestEdits: false,
      });

      return undefined;
    }

    return undefined;
  }, [accessToken]);

  const handleRequestCountsChange =
    useCallback(
      ({
        requests,
        hospitals,
      }) => {
        setPendingCounts(
          (current) => ({
            ...current,

            requestApprovals:
              requests,

            customHospitals:
              hospitals,
          })
        );

        setCountsLoading(
          (current) => ({
            ...current,

            requestApprovals:
              false,

            customHospitals:
              false,
          })
        );
      },
      []
    );

  const handleRequestEditCountChange =
    useCallback(
      (count) => {
        setPendingCounts(
          (current) => ({
            ...current,

            requestEdits:
              count,
          })
        );

        setCountsLoading(
          (current) => ({
            ...current,

            requestEdits:
              false,
          })
        );
      },
      []
    );

  const handleProfileCountChange =
    useCallback(
      (count) => {
        setPendingCounts(
          (currentCounts) => ({
            ...currentCounts,
            profileRequests:
              count,
          })
        );

        setCountsLoading(
          (currentLoading) => ({
            ...currentLoading,
            profileRequests:
              false,
          })
        );
      },
      []
    );

  const handleDonationCountChange =
    useCallback(
      (count) => {
        setPendingCounts(
          (currentCounts) => ({
            ...currentCounts,
            donations:
              count,
          })
        );

        setCountsLoading(
          (currentLoading) => ({
            ...currentLoading,
            donations:
              false,
          })
        );
      },
      []
    );

  const fetchPendingUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const token =
        getAccessToken() ||
        accessToken;

      if (!token) {
        throw new Error(
          "Authentication required"
        );
      }

      /*
       * Use the same endpoint as the
       * notification bell.
       */
      const response =
        await fetch(
          `${API_BASE_URL}/auth/admin/accounts`,
          {
            method: "GET",
            headers: {
              Authorization:
                `Bearer ${token}`,
              Accept:
                "application/json"
            }
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error ||
          "Failed to load pending accounts"
        );
      }

      const pending =
        Array.isArray(data)
          ? data.filter(
            (account) =>
              account.verifiedByAdmin !==
              true
          )
          : [];

      setPendingUsers(
        pending
      );
    } catch (fetchError) {
      console.error(
        "[PENDING VERIFICATION] Fetch error:",
        fetchError
      );

      setError(
        fetchError.message
      );

      setPendingUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!accessToken) {
      setLoading(false);
      return;
    }

    fetchPendingUsers();
  }, [accessToken]);

  const count = (key) => countsLoading[key] ? null : pendingCounts[key];
  const categories = [
    ["pending-custom-hospitals", t("pendingCustomHospitals"), count("customHospitals")],
    ["blood-request-approvals", t("requestsReadyForApproval"), count("requestApprovals")],
    ["request-deletion-approvals", t("requestDeletionApprovals"), pendingDeletions?.length],
    ["request-edit-approvals", t("requestEditApprovals"), count("requestEdits")],
    ["profile-requests", language === "ar" ? "طلبات الملف الشخصي" : "Profile Requests", count("profileRequests")],
    ["donation-confirmations", language === "ar" ? "تأكيدات التبرع" : "Donation Confirmations", count("donations")],
    ["profile-verifications", t("accountsPendingVerification"), loading || error ? null : pendingUsers.length],
  ];
  const requested = new URLSearchParams(location.search).get("section") || location.hash.slice(1);
  const normalized = requested === "request-approvals" ? "blood-request-approvals" : requested;
  const [activeSection, activeLabel] = categories.find(([id]) => id === normalized) || categories[1];

  useEffect(() => {
    if (!requested) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(activeSection)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeSection, requested, location.key]);

  const handleVerify = async (uid) => {
    try {
      const result = await authAPI.verifyUser(uid);
      if (!result.success) {
        throw new Error(
          result.error ||
          "Failed to verify account"
        );
      }
      if (result.success) {
        setMessageType(
          "success"
        );

        setMessage(
          t("verificationSuccess")
        );

        setPendingUsers(
          (currentUsers) =>
            currentUsers.filter(
              (pendingUser) =>
                pendingUser.uid !== uid
            )
        );

        invalidateCache(
          authUser?.role,
          "pendingUsers"
        );

        window.dispatchEvent(
          new CustomEvent(
            "admin-pending-updated"
          )
        );

        setTimeout(() => {
          setMessage("");
          setMessageType("");
        }, 3000);
      }
      window.dispatchEvent(
        new CustomEvent("admin-pending-updated")
      );
    } catch (error) {
      setMessageType("error");
      setMessage(t("verificationError"));
      setTimeout(() => {
        setMessage("");
        setMessageType("");
      }, 3000);
    }
  };

  return (
    <div id="admin-pending-review" className="pending-review space-y-6">
      <nav aria-label={t("pendingTab")} className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {categories.map(([id, label, total]) => {
          const search = new URLSearchParams(location.search);
          search.set("section", id);
          const selected = activeSection === id;
          return (
            <Link key={id} to={{ pathname: location.pathname, search: search.toString() }}
              aria-current={selected ? "page" : undefined}
              className={`rounded-xl border p-4 transition-colors ${selected
                ? "border-red-400 bg-red-50 text-red-800"
                : "border-slate-200 bg-white text-slate-800 hover:border-red-200"}`}>
              <span className="block text-sm font-semibold">{label}</span>
              <span className="mt-1 flex h-8 items-center text-2xl font-bold tabular-nums">
                {total ?? <span className="loading-ring loading-ring--small" role="status" aria-label={t("loading")} />}
              </span>
            </Link>
          );
        })}
      </nav>

      <section id={activeSection} className="scroll-mt-24 space-y-4">
        <h3 className="text-lg font-bold text-slate-900">{activeLabel}</h3>
        <div hidden={!["pending-custom-hospitals", "blood-request-approvals"].includes(activeSection)}>
          <AdminRequestApprovals section={activeSection} deletionRequests={pendingDeletions}
            onCountsChange={handleRequestCountsChange} />
        </div>
        <div hidden={activeSection !== "request-deletion-approvals"}>
          <AdminRequestDeletionApprovals onRequestsChange={setPendingDeletions} />
        </div>
        <div hidden={activeSection !== "request-edit-approvals"}>
          <AdminRequestEditApprovals onPendingCountChange={handleRequestEditCountChange} />
        </div>
        <div hidden={activeSection !== "profile-requests"}>
          <AdminProfileRequestsTab pendingOnly onPendingCountChange={handleProfileCountChange} />
        </div>
        <div hidden={activeSection !== "donation-confirmations"}>
          <AdminDonationApprovals onPendingCountChange={handleDonationCountChange} />
        </div>
        <div hidden={activeSection !== "profile-verifications"} className="space-y-4">
        {message && (
          <div className={`p-4 rounded-lg font-semibold ${messageType === "success"
            ? "bg-green-50 border border-green-200 text-green-800"
            : "bg-red-50 border border-red-200 text-red-800"
            }`}>
            {message}
          </div>
        )}
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}
        {loading ? (
          <div className="text-center py-8" role="status" aria-label={t("loading")}>
            <span className="loading-ring loading-ring--large" aria-hidden="true" />
          </div>
        ) : pendingUsers.length === 0 ? (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center">
            <CheckCircle className="w-12 h-12 text-blue-600 mx-auto mb-3" />
            <p className="text-blue-900 font-semibold">
              {t("noPendingAccounts")}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingUsers.map((pUser) => (
              <article key={pUser.uid} className="pending-review-card">
                <h4 className="font-bold text-slate-900">
                  {pUser.role === "donor" ? [pUser.fname, pUser.lname].filter(Boolean).join(" ")
                    : pUser.role === "hospital" ? pUser.hospitalName
                    : [pUser.superAdminFName, pUser.superAdminLName].filter(Boolean).join(" ")}
                </h4>
                <p className="mt-1 break-all text-sm">{pUser.email}</p>
                <p className="mt-2 text-sm">{t(`role_${pUser.role}`)} · {new Date(pUser.createdAt).toLocaleDateString()}</p>
                <button type="button" onClick={() => handleVerify(pUser.uid)}
                  className="mt-4 rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700">
                  {t("verify")}
                </button>
              </article>
            ))}
          </div>
        )}
        </div>
      </section>
    </div>
  );
};
