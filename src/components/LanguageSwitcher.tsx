"use client";

import "@/i18n/config";
import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
    const {  t, i18n } = useTranslation();

    return (
        <div style={{ display: "flex", gap: 8 }}>
            <span>{t("language")}:</span>
            <button onClick={() => i18n.changeLanguage("es")}>ES</button>
            <button onClick={() => i18n.changeLanguage("en")}>EN</button>
        </div>
    );

}