import React, {
    useState,
} from "react";

import {
    AlertCircle,
    Loader,
    Trash2,
    X,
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

const readResponse = async (
    response
) => {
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

export const DeleteRequestModal = ({
    request,
    onClose,
    onSubmitted,
}) => {
    const {
        accessToken,
    } = useAuth();

    const {
        t,
    } = useLanguage();

    const [
        reason,
        setReason,
    ] = useState("");

    const [
        submitting,
        setSubmitting,
    ] = useState(false);

    const [
        error,
        setError,
    ] = useState("");

    const handleSubmit =
        async (event) => {
            event.preventDefault();

            const cleanedReason =
                reason.trim();

            if (!cleanedReason) {
                setError(
                    t(
                        "deletionReasonRequired"
                    )
                );

                return;
            }

            try {
                setSubmitting(true);
                setError("");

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
                        `${API_BASE_URL}/requesters/${request._id}/delete-request`,
                        {
                            method: "POST",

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
                                    reason:
                                        cleanedReason,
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
                            "deletionSubmissionFailed"
                        )
                    );
                }

                onSubmitted?.(
                    data.requester
                );
            } catch (
            submitError
            ) {
                setError(
                    submitError.message
                );
            } finally {
                setSubmitting(false);
            }
        };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center dialog-backdrop p-4">
            <form
                onSubmit={
                    handleSubmit
                }
                className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
            >
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            {t(
                                "requestDeletion"
                            )}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {t(
                                "requestDeletionDescription"
                            )}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={
                            submitting
                        }
                        aria-label={
                            t("close")
                        }
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {error && (
                    <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />

                        {error}
                    </div>
                )}

                <label className="mt-5 block">
                    <span className="mb-1 block text-sm font-semibold text-slate-700">
                        {t(
                            "deletionReason"
                        )}
                    </span>

                    <textarea
                        value={reason}
                        onChange={(event) =>
                            setReason(
                                event.target.value
                            )
                        }
                        rows={4}
                        maxLength={500}
                        required
                        disabled={
                            submitting
                        }
                        className="w-full rounded-lg border border-slate-300 p-3 focus:border-red-600 focus:outline-none disabled:bg-slate-100"
                    />

                    <p className="mt-1 text-right text-xs text-slate-400">
                        {reason.length}/500
                    </p>
                </label>

                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                    {t(
                        "deletionApprovalNotice"
                    )}
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={
                            submitting
                        }
                        className="flex-1 rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                    >
                        {t("cancel")}
                    </button>

                    <button
                        type="submit"
                        disabled={
                            submitting ||
                            !reason.trim()
                        }
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {submitting ? (
                            <span className="loading-ring loading-ring--small" aria-hidden="true" />
                        ) : (
                            <Trash2 className="h-4 w-4" />
                        )}

                        {t(
                            "submitDeletion"
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default DeleteRequestModal;