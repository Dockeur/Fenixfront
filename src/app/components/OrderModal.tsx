"use client";

import React, { useState } from "react";
import { X, MessageCircle, Loader2, CheckCircle2, CreditCard, Smartphone } from "lucide-react";
import axiosInstance from "@/src/api/axiosInstance";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: {
    id: number;
    title: string;
    price_p: string;
    price_n: string;
    authors?: { name: string }[];
  };
}

export default function OrderModal({ isOpen, onClose, book }: OrderModalProps) {
  const [format, setFormat] = useState<"physical" | "digital">("physical");
  const [paymentMethod, setPaymentMethod] = useState<"whatsapp" | "elyonpay">("whatsapp");
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  if (!isOpen) return null;

  const price = format === "physical" ? parseFloat(book.price_p) : parseFloat(book.price_n);
  const total = price * quantity;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axiosInstance.post("/orders", {
        customer_name: customerName,
        customer_phone: customerPhone,
        customer_email: customerEmail,
        payment_method: paymentMethod,
        book_id: book.id,
        quantity,
        book_format: format,
        notes,
      });

      const orderId = response.data.data.order.id;

      if (paymentMethod === "whatsapp") {
        const waResponse = await axiosInstance.get(`/orders/${orderId}/whatsapp`);
        setWhatsappUrl(waResponse.data.data.url);
      }

      setSuccess(true);
    } catch (err: any) {
      alert(err.response?.data?.message || "Erreur lors de la commande");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    setWhatsappUrl("");
    setCustomerName("");
    setCustomerPhone("");
    setCustomerEmail("");
    setNotes("");
    setQuantity(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4" onClick={handleClose}>
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-[var(--fenix-border)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 z-10 rounded-full p-1.5 text-[var(--fenix-muted)] hover:bg-slate-100 transition-colors"
        >
          <X size={20} />
        </button>

        {success ? (
          <div className="p-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 size={32} className="text-green-600" />
            </div>
            <h3 className="text-xl font-black text-[var(--fenix-text)]">Commande enregistrée !</h3>
            <p className="mt-2 text-sm text-[var(--fenix-muted)]">
              {paymentMethod === "whatsapp"
                ? "Vous allez être redirigé vers WhatsApp pour finaliser votre commande."
                : "Votre paiement est en cours de traitement."}
            </p>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition-all hover:bg-[#1da851] hover:shadow-lg"
              >
                <MessageCircle size={20} />
                Ouvrir WhatsApp
              </a>
            )}

            <button
              onClick={handleClose}
              className="mt-4 block w-full text-sm font-medium text-[var(--fenix-muted)] hover:text-[var(--fenix-text)]"
            >
              Fermer
            </button>
          </div>
        ) : (
          <div className="p-6">
            <div className="mb-6">
              <h3 className="text-lg font-black text-[var(--fenix-text)]">Commander ce livre</h3>
              <p className="text-sm text-[var(--fenix-muted)]">
                {book.title} {book.authors?.[0] ? `par ${book.authors[0].name}` : ""}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--fenix-muted)]">
                  Format
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormat("physical")}
                    className={`rounded-xl border-2 p-3 text-left transition-all ${
                      format === "physical"
                        ? "border-[var(--fenix-blue)] bg-[var(--fenix-blue)]/5"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <p className="text-xs font-bold text-[var(--fenix-muted)]">Papier</p>
                    <p className="text-lg font-black text-[var(--fenix-text)]">{book.price_p} FCFA</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormat("digital")}
                    className={`rounded-xl border-2 p-3 text-left transition-all ${
                      format === "digital"
                        ? "border-[var(--fenix-blue)] bg-[var(--fenix-blue)]/5"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <p className="text-xs font-bold text-[var(--fenix-muted)]">PDF</p>
                    <p className="text-lg font-black text-[var(--fenix-text)]">{book.price_n} FCFA</p>
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--fenix-muted)]">
                  Paiement
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("whatsapp")}
                    className={`flex items-center gap-2 rounded-xl border-2 p-3 transition-all ${
                      paymentMethod === "whatsapp"
                        ? "border-[#25D366] bg-[#25D366]/5"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <MessageCircle size={18} className="text-[#25D366]" />
                    <span className="text-sm font-bold">WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("elyonpay")}
                    className={`flex items-center gap-2 rounded-xl border-2 p-3 transition-all ${
                      paymentMethod === "elyonpay"
                        ? "border-[var(--fenix-orange)] bg-[var(--fenix-orange)]/5"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <Smartphone size={18} className="text-[var(--fenix-orange)]" />
                    <span className="text-sm font-bold">ElyonPay</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--fenix-muted)]">
                  Quantité
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-10 w-10 rounded-xl border border-slate-200 text-lg font-bold hover:bg-slate-50 transition-colors"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-lg font-bold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-10 w-10 rounded-xl border border-slate-200 text-lg font-bold hover:bg-slate-50 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--fenix-muted)]">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--fenix-muted)]">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10"
                    placeholder="+237 6XX XXX XXX"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--fenix-muted)]">
                  Email (pour la livraison numérique)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10"
                  placeholder="vous@email.com"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--fenix-muted)]">
                  Notes (optionnel)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10 resize-none"
                  placeholder="Instructions spéciales..."
                />
              </div>

              <div className="rounded-xl bg-[var(--fenix-sand)] p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--fenix-muted)]">Sous-total</span>
                  <span className="font-bold">{total.toLocaleString()} FCFA</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !customerName}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--fenix-blue)] py-3 text-sm font-bold text-white transition-all hover:bg-[var(--fenix-blue-dark)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Traitement en cours...
                  </>
                ) : paymentMethod === "whatsapp" ? (
                  <>
                    <MessageCircle size={18} />
                    Commander via WhatsApp
                  </>
                ) : (
                  <>
                    <CreditCard size={18} />
                    Payer avec ElyonPay
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
