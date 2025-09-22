"use client";
import { createContext, useContext, useState } from "react";

export type User = {
  name: string;
  role: string;
  favoriteColor: string;
};

type Ctx = {
  user: User;
  setUser:  React.Dispatch<React.SetStateAction<User>>;
};

const UserCtx = createContext<Ctx | null>(null);

export function UserProvider({ children}: {children: React.ReactNode}) {
    const [user, setUser] = useState<User>({name : "", role: "", favoriteColor: "#0ea5e9"});
    return <UserCtx.Provider value={{user, setUser}}>{children}</UserCtx.Provider>;
}

export function useUser() {
    const ctx = useContext(UserCtx);
    if (!ctx) throw new Error("useUser debe usarse dentro de UserProvider");
    return ctx;
}
