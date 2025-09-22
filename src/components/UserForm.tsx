"use client";
import { useEffect, useState } from "react";
import { useUser } from "@/context/UserContext";
import "@/i18n/config";
import { useTranslation } from "react-i18next";

type Form = {
    name: string;
    role: string;
    favoriteColor: string;
};

export default function UserForm() {
    const { setUser } = useUser();
    const { t } = useTranslation();

    const [form, setForm] = useState<Form>({
        name: "",
        role: "",
        favoriteColor: "#0ea5e9"
    });

    const [errors, setErrors] = useState<{ name ?: string; role ?: string }>({});

    useEffect(() => {
        const e: typeof errors = {};
        if (!form.name.trim()) e.name = t("nameRequired");
        if (form.role.trim().length < 2) e.role = t("roleMinChars");
        setErrors(e);
    }, [form, t]);

    const hasErrors = Object.keys(errors).length > 0;

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    }


    function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (Object.keys(errors).length === 0) {
            setUser((prev) => ({ ...prev, ...form }));
        }
    }

    return (
    <section className="mx-auto max-w-3xl">
      <div className="rounded-2xl border border-gray-200 shadow-sm overflow-hidden bg-white">
        <div className="bg-gradient-to-r from-sky-500 to-cyan-500 p-6">
          <h2 className="text-black text-xl font-semibold">
            {t("userFormTitle", { defaultValue: "Datos del usuario" })}
          </h2>
          <p className="text-black/90 text-sm">
            {t("userFormSubtitle", { defaultValue: "Completa la información básica" })}
          </p>
        </div>

        <form onSubmit={onSubmit} className="p-6 grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1">
              <span className="text-sm font-medium text-gray-700">{t("name")}</span>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                aria-invalid={!!errors.name}
                className={[
                  "w-full rounded-lg border p-2.5 outline-none transition",
                  errors.name
                    ? "border-red-400 focus:ring-2 focus:ring-red-300"
                    : "border-gray-300 focus:ring-2 focus:ring-sky-300",
                ].join(" ")}
                placeholder={t("namePlaceholder", { defaultValue: "Tu nombre" })}
              />
              {errors.name && (
                <span role="alert" className="text-xs text-red-600">
                  {errors.name}
                </span>
              )}
            </label>

            <div></div>

            <label className="grid gap-1">
              <span className="text-sm font-medium text-gray-700">{t("role")}</span>
              <input
                id="role"
                name="role"
                value={form.role}
                onChange={handleChange}
                aria-invalid={!!errors.role}
                className={[
                  "w-full rounded-lg border p-2.5 outline-none transition",
                  errors.role
                    ? "border-red-400 focus:ring-2 focus:ring-red-300"
                    : "border-gray-300 focus:ring-2 focus:ring-sky-300",
                ].join(" ")}
                placeholder={t("rolePlaceholder", { defaultValue: "Estudiante, Profesor…" })}
              />
              {errors.role && (
                <span role="alert" className="text-xs text-red-600">
                  {errors.role}
                </span>
              )}
            </label>
          </div>

          <div className="grid gap-2">
            <span className="text-sm font-medium text-gray-700">
              {t("favoriteColor")}
            </span>
            <div className="flex items-center gap-3">
              <input
                id="favoriteColor"
                name="favoriteColor"
                type="color"
                value={form.favoriteColor}
                onChange={handleChange}
                className="h-10 w-14 cursor-pointer rounded border border-gray-300"
              />
             
              <div className="flex items-center gap-2">
                <span
                  className="inline-block h-6 w-6 rounded-full ring-1 ring-gray-300"
                  style={{ backgroundColor: form.favoriteColor }}
                  aria-hidden
                />
                <code className="text-sm text-gray-600">{form.favoriteColor}</code>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={hasErrors}
              className={[
                "inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                hasErrors
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-gray-900 hover:bg-black focus-visible:ring-gray-900",
              ].join(" ")}
            >
              {t("submit")}
            </button>
          </div>
        </form>
      </div>
    </section>
  );

}