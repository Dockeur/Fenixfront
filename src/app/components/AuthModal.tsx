"use client";

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/src/store/store";
import { loginUser, registerUser, clearError } from "@/src/store/features/auth/authSlice";
import { X, Mail, Lock, User, Eye, EyeOff, Loader2 } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: "login" | "register";
}

export default function AuthModal({ isOpen, onClose, defaultMode = "login" }: AuthModalProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, user } = useSelector((state: RootState) => state.auth);

  const [mode, setMode] = useState<"login" | "register">(defaultMode);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    gender: "",
  });

  useEffect(() => {
    if (user) onClose();
  }, [user, onClose]);

  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(clearError());

    if (mode === "login") {
      dispatch(loginUser({ email: form.email, password: form.password }));
    } else {
      if (form.password !== form.password_confirmation) return;
      dispatch(
        registerUser({
          name: form.name,
          email: form.email,
          password: form.password,
          password_confirmation: form.password_confirmation,
          gender: form.gender || undefined,
        })
      );
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4" onClick={onClose}>
      <div
        className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl border border-[var(--fenix-border)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#f0f9ff] via-white to-[#fff7ed] opacity-60" />

        <div className="relative p-8">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full p-1.5 text-[var(--fenix-muted)] hover:bg-slate-100 hover:text-[var(--fenix-text)] transition-colors"
          >
            <X size={20} />
          </button>

          <div className="mb-6 text-center">
            <h2 className="text-2xl font-black text-[var(--fenix-text)]">
              {mode === "login" ? "Bon retour !" : "Rejoignez Fenix Book"}
            </h2>
            <p className="mt-1 text-sm text-[var(--fenix-muted)]">
              {mode === "login"
                ? "Connectez-vous pour accéder à votre espace"
                : "Créez votre compte pour commencer"}
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--fenix-muted)]">
                  Nom complet
                </label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-[var(--fenix-text)] outline-none transition focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10"
                    placeholder="Votre nom"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--fenix-muted)]">
                Email
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-[var(--fenix-text)] outline-none transition focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10"
                  placeholder="vous@email.com"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--fenix-muted)]">
                Mot de passe
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-11 text-sm text-[var(--fenix-text)] outline-none transition focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {mode === "register" && (
              <>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--fenix-muted)]">
                    Confirmer le mot de passe
                  </label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password_confirmation"
                      value={form.password_confirmation}
                      onChange={handleChange}
                      required
                      minLength={8}
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-[var(--fenix-text)] outline-none transition focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10"
                      placeholder="••••••••"
                    />
                  </div>
                  {form.password && form.password_confirmation && form.password !== form.password_confirmation && (
                    <p className="mt-1 text-xs text-red-500">Les mots de passe ne correspondent pas</p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--fenix-muted)]">
                    Genre
                  </label>
                  <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[var(--fenix-text)] outline-none transition focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10"
                  >
                    <option value="">Non spécifié</option>
                    <option value="male">Homme</option>
                    <option value="female">Femme</option>
                    <option value="other">Autre</option>
                  </select>
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--fenix-blue)] py-3 text-sm font-bold text-white transition-all hover:bg-[var(--fenix-blue-dark)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Chargement...
                </>
              ) : mode === "login" ? (
                "Se connecter"
              ) : (
                "Créer mon compte"
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--fenix-muted)]">
            {mode === "login" ? "Pas encore de compte ?" : "Déjà un compte ?"}{" "}
            <button
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                dispatch(clearError());
              }}
              className="font-bold text-[var(--fenix-orange)] hover:underline"
            >
              {mode === "login" ? "S'inscrire" : "Se connecter"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
