import { useCallback, useEffect, useState, } from "react";
import { API_BASE_URL, getAccessToken, } from "../utils/api.js";

export const useAdminPendingNotifications = (
    accessToken,
    {
        autoFetch = true,
        refreshInterval = 60000,
    } = {}
) => {
    const [pendingAccounts, setPendingAccounts,] = useState([]);
    const [pendingDonations, setPendingDonations,] = useState([]);
    const [pendingProfileRequests, setPendingProfileRequests,] = useState([]);
    const [requestApprovals, setPendingRequestApprovals,] = useState([]);
    const [customHospitals, setPendingCustomHospitals,] = useState([]);
    const [loading, setLoading,] = useState(true);
    const [error, setError,] = useState("");
    const [pendingRequestEdits, setPendingRequestEdits,] = useState([]);
    const [pendingRequestDeletions, setPendingRequestDeletions] = useState([]);

    const fetchPendingData =
        useCallback(
            async ({
                showLoader = false,
            } = {}) => {
                const token =
                    getAccessToken() ||
                    accessToken;

                if (!token) {
                    setPendingAccounts([]);
                    setPendingDonations([]);
                    setPendingProfileRequests([]);
                    setPendingRequestApprovals([]);
                    setPendingCustomHospitals([]);
                    setPendingRequestEdits([]);
                    setPendingRequestDeletions([]);
                    setLoading(false);

                    return;
                }
                try {
                    if (showLoader) {
                        setLoading(true);
                    }

                    setError("");

                    const [
                        accountsResponse,
                        donationsResponse,
                        profileResponse,
                        requestsResponse,
                        requestEditsResponse,
                        requestDeletionsResponse,
                    ] = await Promise.all([
                        fetch(
                            `${API_BASE_URL}/auth/admin/accounts`,
                            {
                                headers: {
                                    Authorization:
                                        `Bearer ${token}`,
                                    Accept:
                                        "application/json",
                                },
                            }
                        ),

                        fetch(
                            `${API_BASE_URL}/donations/admin/pending`,
                            {
                                headers: {
                                    Authorization:
                                        `Bearer ${token}`,
                                    Accept:
                                        "application/json",
                                },
                            }
                        ),

                        fetch(
                            `${API_BASE_URL}/auth/profile-requests`,
                            {
                                headers: {
                                    Authorization:
                                        `Bearer ${token}`,
                                    Accept:
                                        "application/json",
                                },
                            }
                        ),

                        fetch(
                            `${API_BASE_URL}/requesters/admin/pending-approval`,
                            {
                                method: "GET",
                                headers: {
                                    Authorization:
                                        `Bearer ${token}`,
                                    Accept:
                                        "application/json",
                                },
                            }
                        ),

                        fetch(
                            `${API_BASE_URL}/requesters/admin/pending-edits`,
                            {
                                method: "GET",
                                headers: {
                                    Authorization:
                                        `Bearer ${token}`,
                                    Accept:
                                        "application/json",
                                },
                            }
                        ),
                        fetch(`${API_BASE_URL}/requesters/admin/pending-deletions`, {
                            headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
                        }).catch(() => null),
                    ]);

                    if (requestDeletionsResponse?.ok) {
                        const data = await requestDeletionsResponse.json().catch(() => null);
                        if (Array.isArray(data?.requests)) setPendingRequestDeletions(data.requests);
                    }

                    const [
                        accountsData,
                        donationsData,
                        profileData,
                        requestsData,
                        requestEditsData,
                    ] = await Promise.all([
                        accountsResponse.json(),
                        donationsResponse.json(),
                        profileResponse.json(),
                        requestsResponse.json(),
                        requestEditsResponse.json(),
                    ]);

                    if (!accountsResponse.ok) {
                        throw new Error(
                            accountsData?.error ||
                            accountsData?.message ||
                            "Failed to load pending accounts"
                        );
                    }

                    if (!donationsResponse.ok) {
                        throw new Error(
                            donationsData?.error ||
                            donationsData?.message ||
                            "Failed to load pending donations"
                        );
                    }

                    if (!profileResponse.ok) {
                        throw new Error(
                            profileData?.error ||
                            profileData?.message ||
                            "Failed to load profile requests"
                        );
                    }

                    if (!requestsResponse.ok) {
                        throw new Error(
                            requestsData?.error ||
                            requestsData?.message ||
                            "Failed to load pending blood requests"
                        );
                    }

                    if (!requestEditsResponse.ok) {
                        throw new Error(
                            requestEditsData?.error ||
                            requestEditsData?.message ||
                            "Failed to load pending request edits"
                        );
                    }

                    const allPendingRequests =
                        Array.isArray(requestsData)
                            ? requestsData
                            : Array.isArray(
                                requestsData?.requests
                            )
                                ? requestsData.requests
                                : [];

                    const requestEdits =
                        Array.isArray(requestEditsData)
                            ? requestEditsData
                            : Array.isArray(
                                requestEditsData?.requests)
                                ? requestEditsData
                                    .requests
                                : [];
                    setPendingRequestEdits(requestEdits);

                    const customHospitalRequests =
                        allPendingRequests.filter(
                            (request) =>
                                request?.hospitalSelectionType ===
                                "other"
                        );

                    const requestsReadyForApproval =
                        allPendingRequests.filter(
                            (request) =>
                                request?.hospitalSelectionType !==
                                "other"
                        );

                    setPendingCustomHospitals(
                        customHospitalRequests
                    );

                    setPendingRequestApprovals(
                        requestsReadyForApproval
                    );

                    const accounts =
                        Array.isArray(
                            accountsData
                        )
                            ? accountsData
                            : [];

                    const donations =
                        Array.isArray(
                            donationsData
                        )
                            ? donationsData
                            : Array.isArray(
                                donationsData?.donations
                            )
                                ? donationsData.donations
                                : [];

                    const profileRequests =
                        Array.isArray(
                            profileData
                        )
                            ? profileData
                            : Array.isArray(
                                profileData?.requests
                            )
                                ? profileData.requests
                                : [];

                    setPendingAccounts(
                        accounts.filter(
                            (account) =>
                                account.verifiedByAdmin !==
                                true
                        )
                    );

                    setPendingDonations(
                        donations
                    );

                    setPendingProfileRequests(
                        profileRequests.filter(
                            (request) =>
                                request.status ===
                                "pending"
                        )
                    );
                } catch (fetchError) {
                    console.error(
                        "[ADMIN NOTIFICATIONS] Fetch error:",
                        fetchError
                    );

                    setError(
                        fetchError.message
                    );
                } finally {
                    setLoading(false);
                }
            },
            [accessToken]
        );

    useEffect(() => {
        if (
            !autoFetch ||
            !accessToken
        ) {
            setLoading(false);

            return undefined;
        }

        fetchPendingData({
            showLoader: true,
        });

        const intervalId =
            window.setInterval(
                () => {
                    if (!document.hidden) fetchPendingData();
                },
                refreshInterval
            );

        const handleUpdate =
            () => {
                fetchPendingData();
            };

        window.addEventListener("focus", handleUpdate);

        window.addEventListener(
            "admin-pending-updated",
            handleUpdate
        );

        window.addEventListener(
            "pending-donations-updated",
            handleUpdate
        );

        return () => {
            window.removeEventListener("focus", handleUpdate);
            window.clearInterval(
                intervalId
            );

            window.removeEventListener(
                "admin-pending-updated",
                handleUpdate
            );

            window.removeEventListener(
                "pending-donations-updated",
                handleUpdate
            );
        };
    }, [
        autoFetch,
        accessToken,
        refreshInterval,
        fetchPendingData,
    ]);

    const removePendingAccount =
        useCallback(
            (uid) => {
                setPendingAccounts(
                    (currentAccounts) =>
                        currentAccounts.filter(
                            (account) =>
                                account.uid !== uid
                        )
                );
            },
            []
        );

    const removePendingDonation =
        useCallback(
            (donationId) => {
                setPendingDonations(
                    (currentDonations) =>
                        currentDonations.filter(
                            (donation) =>
                                donation.donationId !==
                                donationId
                        )
                );
            },
            []
        );

    // The two endpoints can be read on opposite sides of a deletion submission.
    const deletingIds = new Set(pendingRequestDeletions.map((request) => request._id));
    const canReviewRequest = (request) =>
        request.deletionRequest?.status !== "pending" && !deletingIds.has(request._id);
    const pendingRequestApprovals = requestApprovals.filter(canReviewRequest);
    const pendingCustomHospitals = customHospitals.filter(canReviewRequest);

    const pendingCount =
        pendingAccounts.length +
        pendingDonations.length +
        pendingProfileRequests.length +
        pendingRequestApprovals.length +
        pendingCustomHospitals.length +
        pendingRequestEdits.length +
        pendingRequestDeletions.length;

    return {
        pendingAccounts,
        pendingDonations,
        pendingProfileRequests,
        pendingRequestApprovals,
        pendingCustomHospitals,
        pendingRequestEdits,
        pendingRequestDeletions,
        pendingCount,
        loading,
        error,
        refetch:
            fetchPendingData,
        removePendingAccount,
        removePendingDonation,
    };
};
