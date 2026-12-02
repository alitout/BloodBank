import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BarChartSquare02, Building07, ClockRewind, Droplets01, File02, Settings01, Users01 } from "@untitledui/icons";
import { useLanguage } from "./LanguageContext.jsx";
import AppLayout from "./AppLayout.jsx";

const ADMIN_TAB_IDS = [
  "overview",
  "requests",
  "hospitals",
  "donations",
  "accounts",
  "management",
  "pending",
];

const getStoredAdminTab = () => {
  const savedTab =
    localStorage.getItem(
      "adminActiveTab"
    );

  if (savedTab === "profiles") {
    return "pending";
  }

  return ADMIN_TAB_IDS.includes(
    savedTab
  )
    ? savedTab
    : "overview";
};

export default function AdminLayout({ children }) {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab,] = useState(getStoredAdminTab);

  const tabs = [
    { id: "overview", label: language === "ar" ? "نظرة عامة" : "Overview", icon: BarChartSquare02 },
    { id: "requests", label: language === "ar" ? "الطلبات" : "Requests", icon: File02 },
    { id: "hospitals", label: language === "ar" ? "المستشفيات" : "Hospitals", icon: Building07 },
    { id: "donations", label: language === "ar" ? "التبرعات" : "Donations", icon: Droplets01 },
    { id: "accounts", label: language === "ar" ? "الحسابات" : "Accounts", icon: Users01 },
    { id: "management", label: language === "ar" ? "الإدارة" : "Management", icon: Settings01 },
    { id: "pending", label: language === "ar" ? "قيد الانتظار" : "Pending", icon: ClockRewind }
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);

    localStorage.setItem("adminActiveTab", tabId);
    const searchParams = new URLSearchParams(location.search);
    searchParams.set("tab", tabId);
    /*
     * Remove an old pending section
     * when moving to another main tab.
     */
    if (tabId !== "pending") {
      searchParams.delete(
        "section"
      );
    }

    navigate(
      {
        pathname: location.pathname,
        search: `?${searchParams.toString()}`,
      },
      {
        replace: true,
      }
    );

    window.dispatchEvent(
      new CustomEvent(
        "closeMobileMenu"
      )
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  useEffect(() => {
    const searchParams =
      new URLSearchParams(
        location.search
      );

    let requestedTab =
      searchParams.get("tab");

    if (
      requestedTab === "profiles"
    ) {
      requestedTab = "pending";

      searchParams.set(
        "tab",
        "pending"
      );

      searchParams.set(
        "section",
        "profile-requests"
      );
    } else if (
      !ADMIN_TAB_IDS.includes(
        requestedTab
      )
    ) {
      requestedTab =
        getStoredAdminTab();

      searchParams.set(
        "tab",
        requestedTab
      );

      searchParams.delete(
        "section"
      );
    }

    setActiveTab(
      requestedTab
    );

    localStorage.setItem(
      "adminActiveTab",
      requestedTab
    );

    const normalizedSearch =
      `?${searchParams.toString()}`;

    if (
      normalizedSearch !==
      location.search
    ) {
      navigate(
        {
          pathname:
            location.pathname,
          search:
            normalizedSearch,
        },
        {
          replace: true,
        }
      );
    }
  }, [
    location.pathname,
    location.search,
    navigate,
  ]);

  // Mobile menu component
  const MobileMenu = (
    <div className="space-y-2">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => handleTabClick(tab.id)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition text-left ${activeTab === tab.id
            ? "bg-slate-800 text-white border-l-4 border-slate-600"
            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
        >
          <tab.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
          {tab.label}
        </button>
      ))}
    </div>
  );

  return (
    <AppLayout mobileMenu={MobileMenu}>
      <div className="space-y-6">
        {/* Tab Navigation - Desktop only */}
        <div className="hidden md:flex gap-2 border-b border-slate-200 overflow-x-auto pb-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`px-4 py-2 font-semibold text-sm transition whitespace-nowrap flex items-center gap-2 ${activeTab === tab.id
                ? "text-slate-900 border-b-2 border-slate-900 -mb-2"
                : "text-slate-600 hover:text-slate-900"
                }`}
            >
              <tab.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div>
          {children}
        </div>
      </div>
    </AppLayout>
  );
}
