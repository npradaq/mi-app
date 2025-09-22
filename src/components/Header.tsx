"use client";

import { useUser } from "@/context/UserContext";
import "@/i18n/config";
import { useTranslation } from "react-i18next";
import HeaderTabs from "@/components/HeaderTabs";

export default function Header() {
    const {user} = useUser();
    const { t } = useTranslation();

    return (
        <header style={{padding:"1rem", background: user.favoriteColor, color:"#fff"}}>
            <h1>{t("appTitle")}</h1>
            {user.name && <p>{t("greeting", {name: user.name })}</p>}
            <HeaderTabs />
        </header>
    );

}