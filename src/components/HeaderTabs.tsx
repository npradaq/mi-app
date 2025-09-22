"use client";
import "@/i18n/config";
import { useTranslation } from "react-i18next";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
    { href: "/", label: "Home" },
    { href: "/crear", label: "Create" },
    { href: "/autores", label: "Authors" },
    { href: "/gestionar", label: "Manage" },
    { href: "/favoritos", label: "Favorites"}, 
];

export default function HeaderTabs() {
    const pathname = usePathname();
    const { t } = useTranslation();

    return (
        <header style={{ padding: "12px 24px", borderBottom: "1px solid #e5e7eb" }}>
            <nav style={{ display: "flex", gap: 12 }}>
                {TABS.map((tab) => {
                    const active = t(pathname) === tab.href || pathname.startsWith(tab.href + "/");
                    return (
                        <Link
                            key={tab.href}
                            href={tab.href}
                            style={{
                            padding: "8px 12px",
                            borderRadius: 8,
                            textDecoration: "none",
                            color: active ? "#111827" : "#374151",
                            background: active ? "#e5e7eb" : "transparent",
                            fontWeight: active ? 600 : 500,
                        }}
                        >
                            {t(tab.label)}

                        </Link>
                    );
                })}
            </nav>
        </header>
    );
}