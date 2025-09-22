"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Author, AuthorInput, AuthorApi } from "@/types/author";

type AuthorsContextType  = {
    authors: Author[];
    favAuthors: Author[];
    editing: Author | null;

    addAuthor: (input: AuthorInput) => void;
    removeAuthor: (id: number) => void;

    startEdit: (a: Author) => void;
    cancelEdit: () => void;
    applyEdit: (updated: Author) => void;
    changeFavState: (id: number) => void;
    isFav: (id: number) => boolean;
};

const AuthorsContext = createContext<AuthorsContextType | undefined>(undefined);

function normalize(api:AuthorApi): Author {
    return {
        id: api.id,
        name: api.name,
        birthDate: api.birthDate,
        description: api.description,
        image: api.image
    };
}

export function AuthorsProvider({ children }: {children: React.ReactNode}) {
    const [authors, setAuthors] = useState<Author[]>([]);
    const [favAuthors, setFavAuthors] = useState<Author[]>([]);
    const [editing, setEditing] = useState<Author | null>(null);

    useEffect(() => {
        fetch("http://127.0.0.1:8080/api/authors")
            .then((r) => r.json())
            .then((data: AuthorApi[]) => setAuthors(data.map(normalize)))
            .catch(() => {
                setAuthors([]);
            });
    }, []);

     const nextId = useMemo(
    () => (authors.length ? Math.max(...authors.map((a) => a.id)) + 1 : 10_000),
    [authors]
  );

    function addAuthor(input: AuthorInput) {
        const nuevo: Author = { id: nextId, ...input };
        setAuthors((prev) => [...prev, nuevo]);
    }

    function removeAuthor(id: number) {
        setAuthors((prev) => prev.filter((a) => a.id !== id));
        if (editing?.id === id) {
            setEditing(null);
        }
    }

    function startEdit(a: Author) {
        setEditing(a);
    }

    function cancelEdit() {
        setEditing(null);
    }

    function applyEdit(updated: Author) {
         setAuthors((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
    setEditing(null);
  }

  function changeFavState(id: number){
    const author = authors.find((a) => a.id === id);
    if (author && !favAuthors.some((a) => a.id === id)) {
        setFavAuthors((prev) => [...prev, author]);
    }
    else if (author && favAuthors.some((a) => a.id === id)) {
        setFavAuthors((prev) => prev.filter((a) => a.id !== id));
    }
  }

  function isFav(id: number){
    return favAuthors.some((a) => a.id === id);
  }

  return (
    <AuthorsContext.Provider
      value={{ authors, favAuthors, editing, addAuthor, removeAuthor, startEdit, cancelEdit, applyEdit, changeFavState, isFav}}
    >
      {children}
    </AuthorsContext.Provider>
  );

}

export function useAuthors() {
    const ctx = useContext(AuthorsContext);
    if (!ctx) throw new Error("useAuthors debe usarse dentro de AuthorsProvider");
    return ctx;
}