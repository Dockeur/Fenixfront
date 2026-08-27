"use client"

import React, { useState, useRef, useEffect } from 'react'
import MainLayout from '../components/partials/mainlayout'
import { User, Mail, Phone, BookOpen, FileText, Send, CheckCircle, Upload, Linkedin, MessageCircle } from 'lucide-react'

const WHATSAPP_NUMBER = "237690000000"

interface FormData {
  fullName: string
  email: string
  phone: string
  hasPublished: string
  whatsapp: string
  linkedin: string
  facebook: string
  motivation: string
}

const ManuscritPage: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    hasPublished: '',
    whatsapp: '',
    linkedin: '',
    facebook: '',
    motivation: ''
  })
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [manuscriptFile, setManuscriptFile] = useState<File | null>(null)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const cvInputRef = useRef<HTMLInputElement>(null)
  const manuscriptInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'cv' | 'manuscript') => {
    const file = e.target.files?.[0]
    if (file) {
      if (type === 'cv') setCvFile(file)
      else setManuscriptFile(file)
    }
  }

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Le nom complet est requis'
    if (!formData.email.trim()) newErrors.email = "L'email est requis"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Email invalide'
    if (!formData.phone.trim()) newErrors.phone = 'Le téléphone est requis'
    if (!formData.hasPublished) newErrors.hasPublished = 'Veuillez répondre à cette question'
    if (!formData.motivation.trim()) newErrors.motivation = 'La motivation est requise'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)

    const message = `📚 *Nouvelle soumission de manuscrit*

👤 *Auteur :* ${formData.fullName}
📧 *Email :* ${formData.email}
📱 *Téléphone :* ${formData.phone}
💬 *WhatsApp :* ${formData.whatsapp || 'Non renseigné'}
🔗 *LinkedIn :* ${formData.linkedin || 'Non renseigné'}
📘 *Facebook :* ${formData.facebook || 'Non renseigné'}

📝 *Déjà publié :* ${formData.hasPublished === 'oui' ? 'Oui' : 'Non'}

💡 *Motivation :*
${formData.motivation}

📎 *CV :* ${cvFile ? cvFile.name : 'Non joint'}
📖 *Manuscrit :* ${manuscriptFile ? manuscriptFile.name : 'Non joint'}`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`

    await new Promise(resolve => setTimeout(resolve, 800))
    window.open(whatsappUrl, '_blank')
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <MainLayout>
        <div className="min-h-screen bg-gradient-to-b from-[var(--fenix-sand)] to-white flex items-center justify-center px-4 pt-[72px] lg:pt-[168px]">
          <div className="w-full max-w-lg rounded-2xl border border-[var(--fenix-border)] bg-white p-10 text-center shadow-xl animate-slide-up">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <CheckCircle size={40} className="text-green-500" />
            </div>
            <h2 className="text-2xl font-black text-[var(--fenix-text)]">Manuscrit envoyé !</h2>
            <p className="mt-3 text-sm text-[var(--fenix-muted)] leading-relaxed">
              Votre candidature a été transmise via WhatsApp. Notre équipe éditoriale l&apos;examinera et vous contactera dans les plus brefs délais.
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false)
                setFormData({ fullName: '', email: '', phone: '', hasPublished: '', whatsapp: '', linkedin: '', facebook: '', motivation: '' })
                setCvFile(null)
                setManuscriptFile(null)
              }}
              className="mt-8 rounded-xl bg-[var(--fenix-blue)] px-8 py-3 text-sm font-bold text-white transition hover:bg-[var(--fenix-blue-dark)] active:scale-95"
            >
              Soumettre un autre manuscrit
            </button>
          </div>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="bg-gradient-to-b from-white via-[var(--fenix-sand)]/30 to-white min-h-screen">
        {/* Hero */}
        <div className="w-full bg-gradient-to-r from-[#1a2d36] to-[var(--fenix-blue-dark)] pt-[72px] lg:pt-[168px] pb-16">
          <div className="container mx-auto px-4 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--fenix-orange-soft)]">Devenez auteur</p>
            <h1 className="mt-4 text-3xl font-black text-white md:text-5xl">Soumettez votre manuscrit</h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-white/70 md:text-base leading-relaxed">
              Envoyez-nous votre livre pour une analyse approfondie par notre équipe éditoriale.
              Que vous soyez auteur émergent ou confirmé, nous examinons chaque œuvre avec attention.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mx-auto max-w-4xl px-4 -mt-8 pb-20">
          <div className="rounded-2xl border border-[var(--fenix-border)] bg-white p-6 shadow-xl sm:p-8 lg:p-10">

            {/* Section 1: Personal Info */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--fenix-blue)] text-white">
                  <User size={18} />
                </div>
                <div>
                  <h2 className="text-lg font-black text-[var(--fenix-text)]">Vos informations</h2>
                  <p className="text-xs text-[var(--fenix-muted)]">Parlez-nous de vous</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">
                    Nom complet <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Votre nom complet"
                      className={`h-[50px] w-full rounded-xl border bg-white pl-10 pr-4 text-sm outline-none transition ${
                        errors.fullName ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10'
                      }`}
                    />
                  </div>
                  {errors.fullName && <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">
                    Adresse e-mail <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="votre@email.com"
                      className={`h-[50px] w-full rounded-xl border bg-white pl-10 pr-4 text-sm outline-none transition ${
                        errors.email ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10'
                      }`}
                    />
                  </div>
                  {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">
                    Téléphone <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+237 6XX XXX XXX"
                      className={`h-[50px] w-full rounded-xl border bg-white pl-10 pr-4 text-sm outline-none transition ${
                        errors.phone ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10'
                      }`}
                    />
                  </div>
                  {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">
                    WhatsApp
                  </label>
                  <div className="relative">
                    <MessageCircle className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="tel"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      placeholder="+237 6XX XXX XXX"
                      className="h-[50px] w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100" />

            {/* Section 2: Questions */}
            <div className="my-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--fenix-orange)] text-white">
                  <BookOpen size={18} />
                </div>
                <div>
                  <h2 className="text-lg font-black text-[var(--fenix-text)]">Questions</h2>
                  <p className="text-xs text-[var(--fenix-muted)]">Complétez les informations additionnelles</p>
                </div>
              </div>

              <div className="mb-6">
                <p className="mb-3 text-sm font-bold text-[var(--fenix-text)]">
                  Avez-vous déjà publié un ouvrage ? <span className="text-red-500">*</span>
                </p>
                <div className="flex gap-4">
                  {['oui', 'non'].map(opt => (
                    <label
                      key={opt}
                      className={`flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium cursor-pointer transition ${
                        formData.hasPublished === opt
                          ? 'border-[var(--fenix-blue)] bg-[var(--fenix-blue)]/5 text-[var(--fenix-blue)]'
                          : 'border-slate-200 text-slate-600 hover:border-[var(--fenix-blue)]/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="hasPublished"
                        value={opt}
                        checked={formData.hasPublished === opt}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <div className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                        formData.hasPublished === opt ? 'border-[var(--fenix-blue)]' : 'border-slate-300'
                      }`}>
                        {formData.hasPublished === opt && <div className="h-2 w-2 rounded-full bg-[var(--fenix-blue)]" />}
                      </div>
                      {opt === 'oui' ? 'Oui' : 'Non'}
                    </label>
                  ))}
                </div>
                {errors.hasPublished && <p className="mt-1 text-xs text-red-500">{errors.hasPublished}</p>}
              </div>

              <div>
                <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">
                  Pourquoi souhaitez-vous rejoindre Fénix ? <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="motivation"
                  value={formData.motivation}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Décrivez votre parcours, vos inspirations et pourquoi vous souhaitez publier avec Fénix..."
                  className={`w-full rounded-xl border bg-white p-4 text-sm outline-none transition resize-none ${
                    errors.motivation ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10'
                  }`}
                />
                {errors.motivation && <p className="mt-1 text-xs text-red-500">{errors.motivation}</p>}
              </div>
            </div>

            <div className="border-t border-slate-100" />

            {/* Section 3: Social & Files */}
            <div className="my-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--fenix-blue)] text-white">
                  <FileText size={18} />
                </div>
                <div>
                  <h2 className="text-lg font-black text-[var(--fenix-text)]">Profil & Documents</h2>
                  <p className="text-xs text-[var(--fenix-muted)]">Liens sociaux et fichiers à joindre</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 mb-6">
                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">
                    LinkedIn
                  </label>
                  <div className="relative">
                    <Linkedin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="url"
                      name="linkedin"
                      value={formData.linkedin}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/in/votre-profil"
                      className="h-[50px] w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">
                    Facebook
                  </label>
                  <div className="relative">
                    <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    <input
                      type="url"
                      name="facebook"
                      value={formData.facebook}
                      onChange={handleChange}
                      placeholder="https://facebook.com/votre-profil"
                      className="h-[50px] w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">
                    CV (PDF)
                  </label>
                  <div
                    onClick={() => cvInputRef.current?.click()}
                    className="group flex h-[120px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 bg-[var(--fenix-sand)]/30 transition hover:border-[var(--fenix-blue)] hover:bg-[var(--fenix-blue)]/5"
                  >
                    <Upload size={24} className="text-slate-400 group-hover:text-[var(--fenix-blue)] transition-colors" />
                    {cvFile ? (
                      <p className="text-sm font-bold text-[var(--fenix-blue)]">{cvFile.name}</p>
                    ) : (
                      <>
                        <p className="text-xs font-bold text-slate-600">Cliquez pour téléverser</p>
                        <p className="text-[11px] text-slate-400">PDF uniquement</p>
                      </>
                    )}
                  </div>
                  <input
                    ref={cvInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={(e) => handleFileChange(e, 'cv')}
                    className="hidden"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">
                    Manuscrit (PDF) <span className="text-red-500">*</span>
                  </label>
                  <div
                    onClick={() => manuscriptInputRef.current?.click()}
                    className="group flex h-[120px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 bg-[var(--fenix-sand)]/30 transition hover:border-[var(--fenix-orange)] hover:bg-[var(--fenix-orange)]/5"
                  >
                    <BookOpen size={24} className="text-slate-400 group-hover:text-[var(--fenix-orange)] transition-colors" />
                    {manuscriptFile ? (
                      <p className="text-sm font-bold text-[var(--fenix-orange)]">{manuscriptFile.name}</p>
                    ) : (
                      <>
                        <p className="text-xs font-bold text-slate-600">Cliquez pour téléverser</p>
                        <p className="text-[11px] text-slate-400">PDF uniquement</p>
                      </>
                    )}
                  </div>
                  <input
                    ref={manuscriptInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={(e) => handleFileChange(e, 'manuscript')}
                    className="hidden"
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="flex justify-center pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-3 rounded-xl bg-[var(--fenix-orange)] px-10 py-4 text-base font-bold text-white transition-all hover:bg-[#e66e00] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Envoyer via WhatsApp
                  </>
                )}
              </button>
            </div>

            <p className="mt-4 text-center text-xs text-[var(--fenix-muted)]">
              Votre dossier sera transmis directement à notre équipe éditoriale via WhatsApp.
            </p>
          </div>
        </form>
      </div>
    </MainLayout>
  )
}

export default ManuscritPage
