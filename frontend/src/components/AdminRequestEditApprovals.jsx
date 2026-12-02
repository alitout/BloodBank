import { useTextPrompt } from "./TextPrompt.jsx";
import React, {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";

import {
    AlertCircle,
    CheckCircle,
    Clock,
    Loader,
    Mail,
    Phone,
    XCircle,
} from "lucide-react";

import {
    useAuth,
} from "./AuthContext.jsx";

import {
    useLanguage,
} from "./LanguageContext.jsx";

import {
    API_BASE_URL,
    getAccessToken,
} from "../utils/api.js";

import {
    formatDateDDMMYYYY,
} from "../utils/dateFormat.js";

const readResponse =
    async (response) => {
        const contentType =
            response.headers.get(
                "content-type"
            );

        if (
            contentType?.includes(
                "application/json"
            )
        ) {
            return response.json();
        }

        return {
            error:
                (await response.text()) ||
                `Request failed with status ${response.status}`,
        };
    };

export const AdminRequestEditApprovals = ({
    onPendingCountChange,
}) => {
    const {
        accessToken,
    } = useAuth();

    const {
        t,
        language,
    } = useLanguage();
    const promptText = useTextPrompt();

    const [
        requests,
        setRequests,
    ] = useState([]);

    const [
        loading,
        setLoading,
    ] = useState(true);
    const [countReady, setCountReady] = useState(false);

    const [
        processingId,
        setProcessingId,
    ] = useState(null);

    const [
        error,
        setError,
    ] = useState("");

    const requestInProgressRef =
        useRef(false);

    const mountedRef =
        useRef(true);

    useEffect(() => {
        mountedRef.current =
            true;

        return () => {
            mountedRef.current =
                false;
        };
    }, []);

    useEffect(() => {
        if (!countReady) return;
        onPendingCountChange?.(
            requests.length
        );
    }, [
        countReady,
        requests.length,
        onPendingCountChange,
    ]);

    const fetchPendingEdits =
        useCallback(
            async ({
                showLoader = false,
            } = {}) => {
                if (
                    requestInProgressRef
                        .current
                ) {
                    return;
                }

                requestInProgressRef
                    .current =
                    true;

                try {
                    if (showLoader) {
                        setLoading(true);
                    }

                    const token =
                        getAccessToken() ||
                        accessToken;

                    if (!token) {
                        throw new Error(
                            t(
                                "authenticationRequired"
                            )
                        );
                    }

                    const response =
                        await fetch(
                            `${API_BASE_URL}/requesters/admin/pending-edits`,
                            {
                                method:
                                    "GET",

                                headers: {
                                    Authorization:
                                        `Bearer ${token}`,

                                    Accept:
                                        "application/json",
                                },
                            }
                        );

                    const data =
                        await readResponse(
                            response
                        );

                    if (!response.ok) {
                        throw new Error(
                            data?.error ||
                            t(
                                "requestEditsLoadFailed"
                            )
                        );
                    }

                    if (
                        mountedRef.current
                    ) {
                        setRequests(
                            Array.isArray(
                                data?.requests
                            )
                                ? data.requests
                                : []
                        );

                        setCountReady(true);
                        setError("");
                    }
                } catch (
                fetchError
                ) {
                    console.error(
                        "[ADMIN REQUEST EDITS] Fetch:",
                        fetchError
                    );

                    if (
                        mountedRef.current
                    ) {
                        setError(
                            fetchError.message
                        );
                    }
                } finally {
                    requestInProgressRef
                        .current =
                        false;

                    if (
                        mountedRef.current
                    ) {
                        setLoading(false);
                    }
                }
            },
            [
                accessToken,
                t,
            ]
        );

    useEffect(() => {
        fetchPendingEdits({
            showLoader: true,
        });

        const intervalId =
            window.setInterval(
                () =>
                    fetchPendingEdits({
                        showLoader:
                            false,
                    }),
                10000
            );

        const handleUpdate =
            () =>
                fetchPendingEdits({
                    showLoader:
                        false,
                });

        window.addEventListener(
            "admin-pending-updated",
            handleUpdate
        );

        return () => {
            window.clearInterval(
                intervalId
            );

            window.removeEventListener(
                "admin-pending-updated",
                handleUpdate
            );
        };
    }, [fetchPendingEdits]);

    const removeRequest =
        (requestId) => {
            setRequests(
                (current) =>
                    current.filter(
                        (request) =>
                            request._id !==
                            requestId
                    )
            );

            window.dispatchEvent(
                new CustomEvent(
                    "admin-pending-updated"
                )
            );
        };

    const handleApprove =
        async (requestId) => {
            const confirmed =
                window.confirm(
                    t(
                        "confirmApproveRequestEdit"
                    )
                );

            if (!confirmed) {
                return;
            }

            try {
                setProcessingId(
                    requestId
                );

                setError("");

                const token =
                    getAccessToken() ||
                    accessToken;

                const response =
                    await fetch(
                        `${API_BASE_URL}/requesters/admin/${requestId}/edit/approve`,
                        {
                            method:
                                "PATCH",

                            headers: {
                                Authorization:
                                    `Bearer ${token}`,

                                Accept:
                                    "application/json",
                            },
                        }
                    );

                const data =
                    await readResponse(
                        response
                    );

                if (!response.ok) {
                    throw new Error(
                        data?.error ||
                        t(
                            "requestEditActionFailed"
                        )
                    );
                }

                removeRequest(
                    requestId
                );
            } catch (
            approveError
            ) {
                setError(
                    approveError.message
                );
            } finally {
                setProcessingId(
                    null
                );
            }
        };

    const handleReject =
        async (requestId) => {
            const enteredReason =
                await promptText(
                    t(
                        "requestEditRejectionPrompt"
                    )
                );

            if (
                enteredReason ===
                null
            ) {
                return;
            }

            const rejectionReason =
                enteredReason.trim();

            if (!rejectionReason) {
                setError(
                    t(
                        "rejectionReasonRequired"
                    )
                );

                return;
            }

            try {
                setProcessingId(
                    requestId
                );

                setError("");

                const token =
                    getAccessToken() ||
                    accessToken;

                const response =
                    await fetch(
                        `${API_BASE_URL}/requesters/admin/${requestId}/edit/reject`,
                        {
                            method:
                                "PATCH",

                            headers: {
                                Authorization:
                                    `Bearer ${token}`,

                                "Content-Type":
                                    "application/json",

                                Accept:
                                    "application/json",
                            },

                            body:
                                JSON.stringify({
                                    rejectionReason,
                                }),
                        }
                    );

                const data =
                    await readResponse(
                        response
                    );

                if (!response.ok) {
                    throw new Error(
                        data?.error ||
                        t(
                            "requestEditActionFailed"
                        )
                    );
                }

                removeRequest(
                    requestId
                );
            } catch (
            rejectError
            ) {
                setError(
                    rejectError.message
                );
            } finally {
                setProcessingId(
                    null
                );
            }
        };

    const getFieldLabel =
        (field) => {
            const translated =
                t(field);

            return translated ===
                field
                ? field
                : translated;
        };

    const formatValue = (
        field,
        value
    ) => {
        if (
            value === null ||
            value === undefined ||
            value === ""
        ) {
            return t(
                "notProvided"
            );
        }

        if (
            field ===
            "transportationAvailable"
        ) {
            return value
                ? t(
                    "transportationAvailable"
                )
                : t(
                    "transportationNotAvailable"
                );
        }

        if (
            field === "date"
        ) {
            return (
                formatDateDDMMYYYY(
                    value
                ) ||
                value
            );
        }

        if (
            field ===
            "bloodGenre"
        ) {
            return t(value);
        }

        return String(value);
    };

    if (
        loading &&
        requests.length === 0
    ) {
        return (
            <div className="flex justify-center py-8">
                <span className="loading-ring loading-ring--large" aria-hidden="true" />
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {error && (
                <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />

                    {error}
                </div>
            )}

            {requests.length === 0 ? (
                <div className="rounded-lg bg-slate-50 p-6 text-center text-sm text-slate-500">
                    <CheckCircle className="mx-auto mb-2 h-8 w-8 text-slate-400" />

                    {t(
                        "noPendingRequestEdits"
                    )}
                </div>
            ) : (
                requests.map(
                    (request) => {
                        const changes =
                            request
                                .pendingEdit
                                ?.changes ||
                            {};

                        const isProcessing =
                            processingId ===
                            request._id;

                        return (
                            <article
                                key={request._id}
                                className="pending-review-card"
                            >
                                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                    <div>
                                        <h4 className="font-bold text-slate-900">
                                            {request.fname}{" "}
                                            {request.fatherName}{" "}
                                            {request.lname}
                                        </h4>

                                        <p className="mt-1 text-sm text-slate-600">
                                            {request.hospital} —{" "}
                                            {request.bloodType}
                                        </p>

                                        <div className="mt-3 space-y-1 text-sm text-slate-600">
                                            <p className="flex items-center gap-2">
                                                <Phone className="h-4 w-4" />

                                                {request
                                                    .requesterContact
                                                    ?.phone ||
                                                    t(
                                                        "notProvided"
                                                    )}
                                            </p>

                                            <p className="flex items-center gap-2">
                                                <Mail className="h-4 w-4" />

                                                {request
                                                    .requesterContact
                                                    ?.email ||
                                                    t(
                                                        "notProvided"
                                                    )}
                                            </p>
                                        </div>
                                    </div>

                                    <span className="inline-flex h-fit items-center gap-1 self-start rounded-full bg-blue-100 px-3 py-1.5 text-xs font-semibold leading-none text-blue-800">
                                        <Clock className="h-4 w-4" />

                                        {t(
                                            "pendingReview"
                                        )}
                                    </span>
                                </div>

                                <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200">
                                    <table className="w-full min-w-[520px]">
                                        <thead className="bg-slate-100">
                                            <tr>
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700">
                                                    {t("field")}
                                                </th>

                                                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700">
                                                    {t(
                                                        "currentValue"
                                                    )}
                                                </th>

                                                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700">
                                                    {t(
                                                        "requestedValue"
                                                    )}
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody className="divide-y divide-slate-200">
                                            {Object.entries(
                                                changes
                                            ).map(
                                                ([
                                                    field,
                                                    value,
                                                ]) => (
                                                    <tr key={field}>
                                                        <td className="px-4 py-3 text-sm font-semibold text-slate-800">
                                                            {getFieldLabel(
                                                                field
                                                            )}
                                                        </td>

                                                        <td className="px-4 py-3 text-sm text-slate-600">
                                                            {formatValue(
                                                                field,
                                                                request[
                                                                field
                                                                ]
                                                            )}
                                                        </td>

                                                        <td className="bg-green-50 px-4 py-3 text-sm font-semibold text-green-800">
                                                            {formatValue(
                                                                field,
                                                                value
                                                            )}
                                                        </td>
                                                    </tr>
                                                )
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleApprove(
                                                request._id
                                            )
                                        }
                                        disabled={
                                            isProcessing ||
                                            Boolean(
                                                processingId
                                            )
                                        }
                                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                                    >
                                        {isProcessing ? (
                                            <span className="loading-ring loading-ring--small" aria-hidden="true" />
                                        ) : (
                                            <CheckCircle className="h-4 w-4" />
                                        )}

                                        {t("approve")}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleReject(
                                                request._id
                                            )
                                        }
                                        disabled={
                                            isProcessing ||
                                            Boolean(
                                                processingId
                                            )
                                        }
                                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                                    >
                                        <XCircle className="h-4 w-4" />

                                        {t("reject")}
                                    </button>
                                </div>
                            </article>
                        );
                    }
                )
            )}
        </div>
    );
};

export default AdminRequestEditApprovals;
