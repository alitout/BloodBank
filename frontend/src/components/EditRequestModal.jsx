import React, {
    useMemo,
    useState,
} from "react";

import {
    AlertCircle,
    Loader,
    Save,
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

const createFormData =
    (request) => ({
        fname:
            request?.fname || "",

        fatherName:
            request?.fatherName || "",

        lname:
            request?.lname || "",

        bloodGenre:
            request?.bloodGenre ||
            "whole_blood",

        bloodType:
            request?.bloodType ||
            "O+",

        unitsNeeded:
            String(
                request?.unitsNeeded ||
                ""
            ),

        date:
            request?.date || "",

        relationToPatient:
            request
                ?.relationToPatient ||
            "",

        description:
            request?.description ||
            "",

        transportationAvailable:
            request
                ?.transportationAvailable ===
            true,
    });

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

export const EditRequestModal = ({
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

    const initialFormData =
        useMemo(
            () =>
                createFormData(
                    request
                ),
            [request]
        );

    const [
        formData,
        setFormData,
    ] = useState(
        initialFormData
    );

    const [
        submitting,
        setSubmitting,
    ] = useState(false);

    const [
        error,
        setError,
    ] = useState("");

    const handleChange =
        (event) => {
            const {
                name,
                value,
            } = event.target;

            setFormData(
                (current) => ({
                    ...current,
                    [name]:
                        value,
                })
            );
        };

    const cleanedPayload =
        useMemo(
            () => ({
                fname:
                    formData.fname.trim(),

                fatherName:
                    formData
                        .fatherName
                        .trim(),

                lname:
                    formData.lname.trim(),

                bloodGenre:
                    formData.bloodGenre,

                bloodType:
                    formData.bloodType,

                unitsNeeded:
                    Number(
                        formData.unitsNeeded
                    ),

                date:
                    formData.date,

                relationToPatient:
                    formData
                        .relationToPatient
                        .trim(),

                description:
                    formData
                        .description
                        .trim(),

                transportationAvailable:
                    formData
                        .transportationAvailable ===
                    true,
            }),
            [formData]
        );

    const initialPayload =
        useMemo(
            () => ({
                fname:
                    initialFormData
                        .fname
                        .trim(),

                fatherName:
                    initialFormData
                        .fatherName
                        .trim(),

                lname:
                    initialFormData
                        .lname
                        .trim(),

                bloodGenre:
                    initialFormData
                        .bloodGenre,

                bloodType:
                    initialFormData
                        .bloodType,

                unitsNeeded:
                    Number(
                        initialFormData
                            .unitsNeeded
                    ),

                date:
                    initialFormData.date,

                relationToPatient:
                    initialFormData
                        .relationToPatient
                        .trim(),

                description:
                    initialFormData
                        .description
                        .trim(),

                transportationAvailable:
                    initialFormData
                        .transportationAvailable ===
                    true,
            }),
            [initialFormData]
        );

    const hasChanges =
        useMemo(
            () =>
                Object.keys(
                    cleanedPayload
                ).some(
                    (field) =>
                        cleanedPayload[field] !==
                        initialPayload[field]
                ),
            [
                cleanedPayload,
                initialPayload,
            ]
        );

    const validUnits =
        Number.isInteger(
            cleanedPayload
                .unitsNeeded
        ) &&
        cleanedPayload
            .unitsNeeded >= 1 &&
        cleanedPayload
            .unitsNeeded <= 50;

    const isComplete =
        Boolean(
            cleanedPayload.fname &&
            cleanedPayload
                .fatherName &&
            cleanedPayload.lname &&
            cleanedPayload
                .bloodGenre &&
            cleanedPayload
                .bloodType &&
            validUnits &&
            cleanedPayload.date &&
            cleanedPayload
                .relationToPatient
        );

    const handleSubmit =
        async (event) => {
            event.preventDefault();

            if (
                !isComplete ||
                !hasChanges
            ) {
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
                        `${API_BASE_URL}/requesters/${request._id}/edit-request`,
                        {
                            method:
                                "POST",

                            headers: {
                                Authorization:
                                    `Bearer ${token}`,

                                "Content-Type":
                                    "application/json",

                                Accept:
                                    "application/json",
                            },

                            body:
                                JSON.stringify(
                                    cleanedPayload
                                ),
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
                            "requestEditSubmissionFailed"
                        )
                    );
                }

                onSubmitted?.(
                    data.requester
                );
            } catch (
            submitError
            ) {
                console.error(
                    "[EDIT REQUEST] Submit:",
                    submitError
                );

                setError(
                    submitError.message
                );
            } finally {
                setSubmitting(false);
            }
        };

    if (!request) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center dialog-backdrop p-4">
            <form
                onSubmit={
                    handleSubmit
                }
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
            >
                <div className="mb-5 flex items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            {t(
                                "editBloodRequest"
                            )}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {t(
                                "editBloodRequestDescription"
                            )}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={
                            submitting
                        }
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                        aria-label={
                            t("close")
                        }
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {error && (
                    <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />

                        <p>{error}</p>
                    </div>
                )}

                <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-3">
                        {[
                            [
                                "fname",
                                t("firstName"),
                            ],
                            [
                                "fatherName",
                                t("fatherName"),
                            ],
                            [
                                "lname",
                                t("lastName"),
                            ],
                        ].map(
                            ([
                                field,
                                label,
                            ]) => (
                                <label
                                    key={field}
                                    className="block"
                                >
                                    <span className="mb-1 block text-sm font-semibold text-slate-700">
                                        {label}
                                    </span>

                                    <input
                                        type="text"
                                        name={field}
                                        value={
                                            formData[
                                            field
                                            ]
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        maxLength={100}
                                        required
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                                    />
                                </label>
                            )
                        )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <label>
                            <span className="mb-1 block text-sm font-semibold text-slate-700">
                                {t(
                                    "bloodType"
                                )}
                            </span>

                            <select
                                name="bloodType"
                                value={
                                    formData
                                        .bloodType
                                }
                                onChange={
                                    handleChange
                                }
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                            >
                                {[
                                    "O+",
                                    "O-",
                                    "A+",
                                    "A-",
                                    "B+",
                                    "B-",
                                    "AB+",
                                    "AB-",
                                ].map(
                                    (type) => (
                                        <option
                                            key={type}
                                            value={type}
                                        >
                                            {type}
                                        </option>
                                    )
                                )}
                            </select>
                        </label>

                        <label>
                            <span className="mb-1 block text-sm font-semibold text-slate-700">
                                {t(
                                    "bloodGenre"
                                )}
                            </span>

                            <select
                                name="bloodGenre"
                                value={
                                    formData
                                        .bloodGenre
                                }
                                onChange={
                                    handleChange
                                }
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                            >
                                <option value="whole_blood">
                                    {t(
                                        "wholeBlood"
                                    )}
                                </option>

                                <option value="plasma">
                                    {t("plasma")}
                                </option>

                                <option value="platelets">
                                    {t(
                                        "platelets"
                                    )}
                                </option>
                            </select>
                        </label>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <label>
                            <span className="mb-1 block text-sm font-semibold text-slate-700">
                                {t(
                                    "unitsNeeded"
                                )}
                            </span>

                            <input
                                type="number"
                                name="unitsNeeded"
                                value={
                                    formData
                                        .unitsNeeded
                                }
                                onChange={
                                    handleChange
                                }
                                min="1"
                                max="50"
                                step="1"
                                required
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                            />
                        </label>

                        <label>
                            <span className="mb-1 block text-sm font-semibold text-slate-700">
                                {t("date")}
                            </span>

                            <input
                                type="date"
                                name="date"
                                value={
                                    formData.date
                                }
                                onChange={
                                    handleChange
                                }
                                required
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                            />
                        </label>
                    </div>

                    <label className="block">
                        <span className="mb-1 block text-sm font-semibold text-slate-700">
                            {t(
                                "relationToPatient"
                            )}
                        </span>

                        <input
                            type="text"
                            name="relationToPatient"
                            value={
                                formData
                                    .relationToPatient
                            }
                            onChange={
                                handleChange
                            }
                            maxLength={200}
                            required
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                        />
                    </label>

                    <label className="block">
                        <span className="mb-1 block text-sm font-semibold text-slate-700">
                            {t(
                                "description"
                            )}
                        </span>

                        <textarea
                            name="description"
                            value={
                                formData
                                    .description
                            }
                            onChange={
                                handleChange
                            }
                            rows={3}
                            maxLength={1000}
                            className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                        />
                    </label>

                    <div className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
                        <span className="text-sm font-semibold text-slate-700">
                            {formData
                                .transportationAvailable
                                ? t(
                                    "transportationAvailable"
                                )
                                : t(
                                    "transportationNotAvailable"
                                )}
                        </span>

                        <button
                            type="button"
                            role="switch"
                            aria-checked={
                                formData
                                    .transportationAvailable
                            }
                            onClick={() =>
                                setFormData(
                                    (current) => ({
                                        ...current,

                                        transportationAvailable:
                                            !current
                                                .transportationAvailable,
                                    })
                                )
                            }
                            className={`relative h-7 w-12 rounded-full transition ${formData
                                    .transportationAvailable
                                    ? "bg-red-600"
                                    : "bg-slate-300"
                                }`}
                        >
                            <span
                                className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${formData
                                        .transportationAvailable
                                        ? "left-6"
                                        : "left-1"
                                    }`}
                            />
                        </button>
                    </div>

                    <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                        {t(
                            "requestEditApprovalNotice"
                        )}
                    </div>
                </div>

                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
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
                            !isComplete ||
                            !hasChanges
                        }
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {submitting ? (
                            <span className="loading-ring loading-ring--small" aria-hidden="true" />
                        ) : (
                            <Save className="h-4 w-4" />
                        )}

                        {submitting
                            ? t(
                                "submitting"
                            )
                            : t(
                                "submitChanges"
                            )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditRequestModal;