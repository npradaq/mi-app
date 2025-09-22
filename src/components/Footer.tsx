"use client";
import { useUser } from "@/context/UserContext";
import "@/i18n/config";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";


export default function Footer() {
    const {user} = useUser();
    const { t } = useTranslation();

    return (
    <footer style={{padding:"1rem", borderTop:"1px solid #ddd"}}>
      <small>{user.role ? t("roleLine", {role: user.role }) : t("rolePlaceholder") }</small>
      <LanguageSwitcher />
    </footer>
    );
}