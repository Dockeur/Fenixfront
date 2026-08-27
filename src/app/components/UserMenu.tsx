"use client";

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/src/store/store";
import { logoutUser } from "@/src/store/features/auth/authSlice";
import { X, User, LogOut, BookOpen, ChevronDown } from "lucide-react";

interface UserMenuProps {
  onOpenAuth?: () => void;
}

export default function UserMenu({ onOpenAuth }: UserMenuProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const [isOpen, setIsOpen] = useState(false);

  if (!user) {
    return (
      <button
        onClick={onOpenAuth}
        className="flex items-center gap-2 rounded-full border border-[var(--fenix-blue)]/20 bg-white/80 px-4 py-2 text-sm font-semibold text-[var(--fenix-blue)] transition-all hover:bg-[var(--fenix-blue)] hover:text-white hover:shadow-md"
      >
        <User size={16} />
        <span className="hidden sm:inline">Connexion</span>
      </button>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-full border border-[var(--fenix-border)] bg-white px-3 py-1.5 text-sm font-semibold text-[var(--fenix-text)] transition-all hover:shadow-md"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--fenix-blue)] text-white text-xs font-bold">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <span className="hidden sm:inline max-w-[100px] truncate">{user.name}</span>
        <ChevronDown size={14} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-[9998]" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full z-[9999] mt-2 w-56 rounded-2xl border border-[var(--fenix-border)] bg-white py-2 shadow-xl">
            <div className="border-b border-slate-100 px-4 py-3">
              <p className="text-sm font-bold text-[var(--fenix-text)] truncate">{user.name}</p>
              <p className="text-xs text-[var(--fenix-muted)] truncate">{user.email}</p>
              <span className="mt-1 inline-block rounded-full bg-[var(--fenix-blue)]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--fenix-blue)]">
                {user.role === "admin" ? "Administrateur" : "Membre"}
              </span>
            </div>

            <div className="py-1">
              <a
                href="/mes-livres"
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--fenix-text)] transition hover:bg-slate-50"
              >
                <BookOpen size={16} className="text-[var(--fenix-muted)]" />
                Mes livres
              </a>
            </div>

            <div className="border-t border-slate-100 py-1">
              <button
                onClick={() => {
                  dispatch(logoutUser());
                  setIsOpen(false);
                }}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 transition hover:bg-red-50"
              >
                <LogOut size={16} />
                Déconnexion
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
