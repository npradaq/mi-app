"use client";

import { useAuthors } from "@/context/AuthorsContext";
import { Author } from "@/types/author";
import { useRouter } from "next/navigation";

import "@/i18n/config";
import { useTranslation } from "react-i18next";

function truncate(s: string, n = 180) {
  return s.length > n ? s.slice(0, n) + "…" : s;
}

export default function AuthorList() {
  const { authors, startEdit, removeAuthor, changeFavState, isFav } = useAuthors();
  const router = useRouter();
  const { t } = useTranslation();

  if (authors.length === 0) return <p>{t("noAuthors")}</p>;

  function onEdit(a: Author) {
    startEdit(a);
    router.push("/gestionar");
  }

  function onDelete(id: number) {
    if (confirm("¿Eliminar este autor?")) {
      removeAuthor(id);
    }
  }

  function onFav(id: number) {
    changeFavState(id);
  }

  return (
    <div className="container">
      <div className="row g-3">
        {authors.map((a) => (
          <div key={a.id} className="col-12 col-sm-6 col-lg-4 col-xl-3">
            <div className="card h-100 shadow-sm">
              <img src={a.image} alt={a.name} className="card-img-top" />

              <div className="card-body d-flex flex-column">
                <h5 className="card-title mb-1">{a.name}</h5>
                <div className="card-subtitle text-muted mb-2">
                  Nacimiento: {a.birthDate}
                </div>
                <p className="card-text">
                  {truncate(a.description ?? "", 180)}
                </p>
              </div>

              <div className="card-footer bg-transparent border-0 pt-0">
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => onEdit(a)}
                  >
                    {t("edit")}
                  </button>
                  <button
                    style={{ backgroundColor: isFav(a.id) ? "#ffd700" : "", color: isFav(a.id) ? "#212529" : "" }}
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => onFav(a.id)}
                  >
                    {t("Favorite")}
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(a.id)}
                  >
                    {t("delete")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
