import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "./LanguageContext.jsx";
import { useAuth } from "./AuthContext.jsx";
import { useDB } from "./DBContext.jsx";
import { useDataCache } from "./DataCacheContext.jsx";
import { API_BASE_URL, getAccessToken } from "../utils/api.js";
import { useNavigate } from "react-router-dom";
import { Heart, AlertCircle, Check, Droplet, MapPin, Users, Search, Filter, Lock, Eye, Phone } from "lucide-react";
import { getConnectionBlockReason, getWaitingPeriodInformation } from "../utils/connectionAssessment.js";
import { Truck01, } from "@untitledui/icons";

export const RequestsList = () => {
  const { t, language } = useLanguage();
  const location = useLocation();
  const { accessToken, user, refreshUserProfile } = useAuth();
  const { requesters, refreshRequesters } = useDB();
  const { getCachedData } = useDataCache();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [assignedRequests, setAssignedRequests] = useState(new Set());
  const [assigningId, setAssigningId] = useState(null);
  const [showUnitsModal, setShowUnitsModal] = useState(false);
  const [selectedRequestForUnits, setSelectedRequestForUnits] = useState(null);
  const [unitsToAssign, setUnitsToAssign] = useState(1);
  const [showOnlyCorrespondent, setShowOnlyCorrespondent] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [bloodTypeFilter, setBloodTypeFilter] = useState("all");

  useEffect(() => {
    if (
      typeof refreshRequesters !==
      "function"
    ) {
      return undefined;
    }

    const intervalId =
      window.setInterval(
        () => {
          refreshRequesters();
        },
        10000
      );

    const handleVisibility =
      () => {
        if (
          document.visibilityState ===
          "visible"
        ) {
          refreshRequesters();
        }
      };

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {
      window.clearInterval(
        intervalId
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );
    };
  }, [refreshRequesters]);

  // Check cache first and load initial data
  useEffect(() => {
    const cachedRequests = getCachedData(user?.role, 'availableRequests');
    if (cachedRequests && Array.isArray(cachedRequests)) {
      setLoading(false);
    }
  }, [user?.role, getCachedData]);

  useEffect(() => {
    if (
      typeof refreshUserProfile !==
      "function"
    ) {
      return undefined;
    }

    refreshUserProfile();

    const intervalId =
      window.setInterval(() => {
        refreshUserProfile();
      }, 15000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [refreshUserProfile]);

  // Filter logic
  const filteredRequests = requesters.filter((req) => {
    const fullName = `${req.fname || ""} ${req.fatherName || ""} ${req.lname || ""}`.toLowerCase();
    const hospital = (req.hospital || "").toLowerCase();
    const bloodType = req.bloodType || "";
    const status = req.status || "";

    const matchesSearch =
      fullName.includes(searchTerm.toLowerCase()) ||
      hospital.includes(searchTerm.toLowerCase()) ||
      bloodType.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesBloodType =
      bloodTypeFilter === "all" || bloodType === bloodTypeFilter;

    // Only show active (pending) requests to users
    const isActiveRequest = status === "pending";
    const matchesCorrespondent = !showOnlyCorrespondent || req.connectionAssessment?.compatible === true;

    // Check if request has available units
    const totalAssigned = req.assignedDonors?.reduce((sum, d) => sum + d.unitsAssigned, 0) || 0;
    const hasAvailableUnits = totalAssigned < req.unitsNeeded;

    return matchesSearch && matchesBloodType && isActiveRequest && matchesCorrespondent && hasAvailableUnits;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-50 border-yellow-200 text-yellow-700';
      case 'fulfilled': return 'bg-green-50 border-green-200 text-green-700';
      case 'cancelled': return 'bg-red-50 border-red-200 text-red-700';
      default: return 'bg-slate-50 border-slate-200 text-slate-700';
    }
  };

  const handleAssignSelf = async (requestId, unitsCount) => {
    if (user?.profileCompletion?.submissionPending) return;
    const selectedAssessment =
      selectedRequestForUnits
        ?.connectionAssessment;

    if (
      selectedAssessment &&
      !selectedAssessment
        .platformEligible
    ) {
      window.alert(
        getConnectionBlockReason(
          selectedAssessment,
          t
        )
      );

      return;
    }
    if (assignedRequests.has(requestId)) return;

    setAssigningId(requestId);
    try {
      const token = getAccessToken();
      if (!token) throw new Error('No authentication token found.');
      const response = await fetch(`${API_BASE_URL}/requesters/${requestId}/assign-self`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          unitsRequested: unitsCount || 1
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to assign yourself");
      }

      setAssignedRequests((currentRequests) => {
        const updatedRequests = new Set(currentRequests);
        updatedRequests.add(requestId);
        return updatedRequests;
      });
      alert(t("donorAssignSuccess"));
      setShowUnitsModal(false);
      setSelectedRequestForUnits(null);
      setUnitsToAssign(1);
      window.dispatchEvent(new CustomEvent("donor-assignment-updated"));
      navigate("/dashboard?tab=assigned", { replace: true, });
    } catch (err) {
      alert(`${t("error")}: ${err.message}`);
      console.error("Error assigning self:", err);
    } finally {
      setAssigningId(null);
    }
  };

  const openUnitsModal = (request) => {
    if (user?.profileCompletion?.submissionPending) return;
    if (
      !request
        ?.connectionAssessment
        ?.platformEligible
    ) {
      window.alert(
        getConnectionBlockReason(
          request?.connectionAssessment,
          t
        )
      );

      return;
    }
    const totalAssigned = request.assignedDonors?.reduce((sum, d) => sum + d.unitsAssigned, 0) || 0;
    const maxAvailable = request.unitsNeeded - totalAssigned;
    setSelectedRequestForUnits({ ...request, maxAvailable });
    setUnitsToAssign(Math.min(1, maxAvailable));
    setShowUnitsModal(true);
  };

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
        <AlertCircle className="text-red-500" size={20} />
        <div>
          <p className="font-semibold text-red-800">{t("error")}</p>
          <p className="text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />

          <div>
            <p className="font-semibold text-blue-900">
              {t("donationInformation")}
            </p>

            <p className="text-sm text-blue-800 mt-1">
              {t("donationMatchingDisclaimer")}
            </p>
          </div>
        </div>
      </div>

      {/* Header Info */}
      <div className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-lg p-4">
        <p className="text-red-800 font-semibold">
          {language === "ar"
            ? `${filteredRequests.length} من ${requesters.length} طلب`
            : `${filteredRequests.length} of ${requesters.length} request${requesters.length !== 1 ? "s" : ""
            }`}
        </p>
      </div>

      {/* Filters Section */}
      <div className="bg-white rounded-lg shadow-md p-4 space-y-3">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900">
            {language === "ar" ? "الطلبات" : "Requests"}
          </h3>
          <Filter size={20} className="text-slate-600" />
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder={t("searchPlaceholder") || "Search by name or hospital..."}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
          />
        </div>

        {/* Filter Row */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <select
            value={bloodTypeFilter}
            onChange={(e) => setBloodTypeFilter(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
          >
            <option value="all">{t("bloodType")} - {t("all")}</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
          </select>

          <label className="flex items-center gap-2 p-2 border border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50">
            <input
              type="checkbox"
              checked={showOnlyCorrespondent}
              onChange={(e) => setShowOnlyCorrespondent(e.target.checked)}
              className="w-4 h-4 text-red-600 rounded focus:ring-red-600"
            />
            <span className="text-sm font-medium text-slate-700">
              {language === "ar"
                ? "متوافقة فقط"
                : "Compatible Only"}
            </span>
          </label>
        </div>

        {user?.role === "donor" && (
          <div className="text-sm text-slate-600 p-2 bg-blue-50 rounded-lg border border-blue-200">
            {language === "ar"
              ? `فصيلة دمك: ${user?.bloodType || "غير محدد"}`
              : `Your blood type: ${user?.bloodType || "Not specified"}`}
          </div>
        )}
      </div>

      {/* Empty State */}
      {filteredRequests.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-lg">
          <Heart size={60} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-600 text-lg">
            {language === "ar" ? "لا توجد طلبات" : "No requests found"}
          </p>
          <p className="text-gray-500 text-sm mt-2">
            {language === "ar"
              ? "حاول تغيير المرشحات"
              : "Try adjusting your filters"}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredRequests.map((req) => {
            const requestId =
              req._id || req.id;

            const assessment =
              req.connectionAssessment;

            const canDonate =
              !user?.profileCompletion?.submissionPending && assessment?.platformEligible ===
              true;

            const blockReason =
              user?.profileCompletion?.submissionPending ? t("donationPausedForProfileReview") : getConnectionBlockReason(
                assessment,
                t
              );

            const waitingPeriod =
              getWaitingPeriodInformation(
                assessment
              );

            const isAssigned =
              assignedRequests.has(
                requestId
              );

            const isAssigning =
              assigningId === requestId;

            return (
              <div
                key={requestId}
                className={`p-4 border rounded-lg ${getStatusColor(
                  req.status
                )}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold">
                      {req.fname}{" "}
                      {req.fatherName}{" "}
                      {req.lname}
                    </h4>

                    <p className="text-sm">
                      {req.hospital}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-2xl font-bold">
                      {req.bloodType}
                    </span>

                    {req.bloodGenre && (
                      <p className="text-xs capitalize">
                        {t(req.bloodGenre)}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs mb-3">
                  <div>
                    {t("units")}:{" "}
                    {req.unitsNeeded}
                  </div>

                  <div>
                    {t("date")}:{" "}
                    {req.date}
                  </div>

                  <div className="capitalize">
                    {t(req.status)}
                  </div>
                </div>

                {req.description && (
                  <p className="text-xs mb-3 italic">
                    {req.description}
                  </p>
                )}

                <div
                  className={`mb-3 flex items-center gap-2 rounded-lg border p-3 ${req.transportationAvailable ===
                    true
                    ? "border-red-200 bg-red-50 text-red-700"
                    : "border-slate-200 bg-slate-50 text-slate-600"
                    }`}
                >
                  <Truck01
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />

                  <div>
                    <p className="text-xs font-semibold">
                      {t(
                        "transportationAvailability"
                      )}
                    </p>

                    <p className="mt-0.5 text-xs">
                      {req.transportationAvailable ===
                        true
                        ? t(
                          "transportationAvailable"
                        )
                        : t(
                          "transportationNotAvailable"
                        )}
                    </p>
                  </div>
                </div>

                <div className="mb-3 rounded-lg border border-slate-200 bg-white p-3">
                  <p className="mb-2 text-xs font-semibold text-slate-700">
                    {t(
                      "requesterContactInformation"
                    )}
                  </p>

                  <div className="space-y-1 text-xs text-slate-600">
                    <a
                      href={
                        req.requesterContact
                          ?.phone
                          ? `tel:${req.requesterContact.phone}`
                          : undefined
                      }
                      className="flex items-center gap-2 hover:text-red-600"
                    >
                      <Phone className="h-4 w-4" />

                      {req.requesterContact
                        ?.phone ||
                        t("notProvided")}
                    </a>

                  </div>
                </div>

                {/* Request-specific waiting period */}
                {waitingPeriod.active && (
                  <div className="mb-3 flex items-start gap-3 rounded-lg border border-orange-200 bg-orange-50 p-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />

                    <div>
                      <p className="text-sm font-semibold text-orange-800">
                        {t(
                          "waitingPeriodActive"
                        )}
                      </p>

                      <p className="mt-1 text-sm text-orange-700">
                        {t("timeRemaining")}:{" "}
                        {
                          waitingPeriod
                            .remainingDays
                        }{" "}
                        {waitingPeriod
                          .remainingDays === 1
                          ? t("day")
                          : t("days")}
                      </p>

                      <p className="mt-1 text-sm text-orange-700">
                        {t(
                          "canDonateAgainStarting"
                        )}
                        :{" "}
                        {
                          waitingPeriod
                            .formattedNextEligibleDate
                        }
                      </p>

                      <p className="mt-1 text-xs text-orange-700">
                        {t(
                          "cannotDonateDuringWaitingPeriod"
                        )}
                      </p>
                    </div>
                  </div>
                )}

                {/* Non-cooldown restriction */}
                {!canDonate &&
                  !waitingPeriod.active && (
                    <div className="mb-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />

                      <p className="text-xs text-amber-800">
                        {blockReason}
                      </p>
                    </div>
                  )}

                {user?.role === "donor" &&
                  req.status === "pending" && (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/request-detail/${requestId}`,
                            {
                              state: {
                                from:
                                  `${location.pathname}${location.search}`,
                              },
                            }
                          )
                        }
                        className="flex-1 py-2 px-3 rounded-lg font-semibold text-sm transition flex items-center justify-center gap-2 bg-blue-500 text-white hover:bg-blue-600 active:scale-95"
                      >
                        <Eye size={16} />
                        {t("view")}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (
                            canDonate &&
                            !isAssigned &&
                            !isAssigning
                          ) {
                            openUnitsModal(req);
                          }
                        }}
                        disabled={
                          !canDonate ||
                          isAssigned ||
                          isAssigning
                        }
                        title={
                          canDonate
                            ? t("donateNow")
                            : blockReason
                        }
                        className={`flex-1 py-2 px-3 rounded-lg font-semibold text-sm transition flex items-center justify-center gap-2 ${isAssigned
                          ? "bg-green-500 text-white cursor-not-allowed"
                          : isAssigning
                            ? "bg-blue-500 text-white opacity-70 cursor-wait"
                            : canDonate
                              ? "bg-red-500 text-white hover:bg-red-600 active:scale-95"
                              : "bg-gray-300 text-gray-600 cursor-not-allowed"
                          }`}
                      >
                        {isAssigned ? (
                          <>
                            <Check size={16} />
                            {t("assigned")}
                          </>
                        ) : isAssigning ? (
                          <>
                            <span className="loading-ring loading-ring--small" aria-hidden="true" />

                            {t("assigning")}
                          </>
                        ) : canDonate ? (
                          <>
                            <Heart size={16} />
                            {t("donateNow")}
                          </>
                        ) : (
                          <>
                            <Lock size={16} />
                            {t("donateNow")}
                          </>
                        )}
                      </button>
                    </div>
                  )}
              </div>
            );
          })}
        </div>
      )}

      {/* Units Selection Modal */}
      {showUnitsModal && selectedRequestForUnits && (
        <div className="fixed inset-0 dialog-backdrop flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-full mx-4 shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-slate-900">
              {language === "ar" ? "اختر عدد الوحدات" : "Select Units to Donate"}
            </h2>

            <div className="mb-4 p-3 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-600 mb-1">
                {language === "ar" ? "الطلب: " : "Request: "}
                <span className="font-semibold text-slate-900">
                  {selectedRequestForUnits.fname} {selectedRequestForUnits.lname}
                </span>
              </p>
              <p className="text-sm text-slate-600">
                {language === "ar" ? "الوحدات المتاحة: " : "Units Available: "}
                <span className="font-semibold text-slate-900">
                  {selectedRequestForUnits.maxAvailable}
                </span>
              </p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                {language === "ar" ? "الوحدات التي تريد التبرع بها" : "Units to Donate"}
              </label>
              <select
                value={unitsToAssign}
                onChange={(e) => setUnitsToAssign(parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
              >
                {Array.from({ length: selectedRequestForUnits.maxAvailable }, (_, i) => i + 1).map(
                  (num) => (
                    <option key={num} value={num}>
                      {num} {language === "ar" ? "وحدة" : "unit(s)"}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  handleAssignSelf(selectedRequestForUnits._id, unitsToAssign);
                }}
                disabled={assigningId === selectedRequestForUnits._id}
                className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {assigningId === selectedRequestForUnits._id ? (
                  <>
                    <span className="loading-ring loading-ring--small" aria-hidden="true" />
                    {language === "ar" ? "جاري..." : "Assigning..."}
                  </>
                ) : (
                  language === "ar" ? "تأكيد" : "Confirm"
                )}
              </button>
              <button
                onClick={() => {
                  setShowUnitsModal(false);
                  setSelectedRequestForUnits(null);
                  setUnitsToAssign(1);
                }}
                className="flex-1 bg-slate-300 text-slate-900 py-2 px-4 rounded-lg font-semibold hover:bg-slate-400 transition"
              >
                {language === "ar" ? "إلغاء" : "Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
