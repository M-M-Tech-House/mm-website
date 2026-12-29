"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Trash2, Mail, ListChecks, ArrowRight, ChevronDown } from "lucide-react"

const LAST_UPDATED = "29 de diciembre de 2026"

const deletionSteps = [
  {
    title: "Ingresa a la configuración de Facebook",
    text: "Abre Configuración y privacidad → Configuración → Apps y sitios web.",
    link: {
      label: "Abrir configuración de apps de Facebook",
      href: "https://www.facebook.com/settings?tab=applications",
    },
  },
  {
    title: "Ubica la aplicación de M&M Tech House",
    text: "Búscala en la lista de aplicaciones conectadas.",
  },
  {
    title: "Haz clic en Eliminar o Quitar",
    text: "Esto desconecta la aplicación de tu cuenta de Facebook.",
  },
  {
    title: "Envía la solicitud de eliminación",
    text: "En la pestaña Eliminadas, haz clic en la aplicación y selecciona Enviar solicitud para que Meta notifique la eliminación de tus datos.",
  },
]

const emailChecklist = [
  "Tu nombre de perfil de Facebook.",
  "El enlace a tu perfil de Facebook o el identificador de usuario que aparezca en la conversación.",
  "La página de Facebook con la que interactuaste (si la recuerdas).",
]

const afterRequest = [
  "Confirmaremos la recepción de tu solicitud al correo con el que nos escribas.",
  "Eliminaremos los datos personales asociados a tu cuenta de Facebook en un plazo de hasta 30 días calendario.",
  "Podremos conservar registros mínimos cuando exista una obligación legal o contractual de hacerlo, y solo durante el tiempo que esa obligación exija.",
  "Los datos que la empresa cliente tenga en sus propios sistemas se rigen por su propia política de privacidad.",
]

export default function EliminacionDeDatosContent() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const onScrollCheck = () => setIsScrolled(window.scrollY > 20)
  useEffect(() => {
    onScrollCheck()
    window.addEventListener("scroll", onScrollCheck)
    return () => window.removeEventListener("scroll", onScrollCheck)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      e.preventDefault()
      window.location.href = "/"
      return
    }
  }

  return (
    <div className="mesh-gradient min-h-screen text-slate-700 font-sans selection:bg-[#264164] selection:text-white overflow-x-hidden">
      {/* Top bar */}
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-5xl z-50 transition-all duration-300 rounded-2xl ${
          isScrolled
            ? "bg-white/80 backdrop-blur-lg border border-slate-200/50 shadow-[0_10px_35px_rgba(38,65,100,0.06)]"
            : "bg-white/40 backdrop-blur-md border border-slate-200/20 shadow-[0_5px_20px_rgba(38,65,100,0.02)]"
        }`}
      >
        <div className="px-4 md:px-6 py-3 flex items-center justify-between gap-4">
          <Link
            href="/#"
            onClick={(e) => handleNavClick(e, "/#")}
            className="flex items-center gap-2 group shrink-0"
          >
            <div className="w-10 h-10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/images/logo.png"
                alt="M&M Tech House"
                width={40}
                height={40}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-extrabold text-slate-900 tracking-tight text-sm md:text-base hidden sm:inline-block">
              M&M{" "}
              <span className="bg-gradient-to-r from-[#264164] to-[#457bb3] bg-clip-text text-transparent">
                Tech House
              </span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/privacidad-facebook"
              className="text-sm font-semibold text-slate-600 hover:text-[#264164] transition-colors"
            >
              Política de Privacidad
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#264164] text-white font-bold text-sm rounded-xl hover:bg-[#1f3552] transition-all duration-300 shadow-sm shadow-[#264164]/10"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              Ir al inicio
            </Link>
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Menú"
          >
            <ChevronDown
              className={`w-5 h-5 transition-transform duration-300 ${
                isMobileMenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden border-t border-slate-100 bg-white/95 backdrop-blur-lg rounded-b-2xl overflow-hidden"
          >
            <div className="px-4 py-3 flex flex-col gap-2">
              <Link
                href="/privacidad-facebook"
                className="text-sm font-semibold text-slate-700 hover:text-[#264164] py-1.5"
              >
                Política de Privacidad
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#264164] text-white font-bold text-sm rounded-xl hover:bg-[#1f3552] transition-all"
              >
                Ir al inicio
              </Link>
            </div>
          </motion.div>
        )}
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-14 md:pt-40 md:pb-16">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-10 right-[15%] w-72 h-72 bg-[#457bb3]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-[10%] w-80 h-80 bg-[#68c6d7]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <div className="bg-white/75 backdrop-blur-md border border-white/60 rounded-[32px] p-8 md:p-12 shadow-[0_20px_50px_rgba(36,88,147,0.04)]">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-[#264164]/5 flex items-center justify-center shrink-0">
                <Trash2 className="w-8 h-8 md:w-9 md:h-9 text-[#264164]" />
              </div>

              <div className="flex-1">
                <div className="mb-4">
                  <span className="text-xs font-bold tracking-wider text-[#264164] uppercase bg-[#264164]/5 px-4 py-1.5 rounded-full border border-[#264164]/10">
                    Control de tus datos
                  </span>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-slate-900">
                  Eliminación de datos de{" "}
                  <span className="bg-gradient-to-r from-[#264164] to-[#457bb3] bg-clip-text text-transparent">
                    Facebook
                  </span>
                </h1>
                <p className="mt-4 text-slate-500 text-base md:text-lg max-w-2xl leading-relaxed">
                  Cómo pedir que eliminemos la información que M&amp;M Tech House recibió de tu cuenta de Facebook
                  o Messenger a través de nuestras integraciones con las APIs de Meta.
                </p>
                <p className="text-xs text-slate-400 mt-3">Última actualización: {LAST_UPDATED}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <a
                href="mailto:info@mmtechhouse.co?subject=Eliminaci%C3%B3n%20de%20datos%20de%20Facebook"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#264164] text-white font-bold text-sm rounded-2xl hover:bg-[#1f3552] transition-all duration-300 shadow-lg shadow-[#264164]/15"
              >
                <Mail className="w-4 h-4" />
                Solicitar eliminación por correo
              </a>
              <Link
                href="/privacidad-facebook"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#264164] font-bold text-sm rounded-2xl border border-slate-200/80 shadow-md shadow-[#264164]/5 hover:shadow-lg transition-all duration-300"
              >
                Ver Política de Privacidad
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 pb-16 md:pb-20">
        <div className="space-y-10">
          {/* Qué datos tenemos */}
          <section className="bg-white rounded-3xl p-7 md:p-9 border border-slate-100/80 shadow-[0_4px_20px_rgba(15,23,42,0.02)]">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-4">Qué datos tenemos de Facebook</h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-5">
              Cuando interactúas con una página de Facebook o Messenger conectada a nuestra plataforma (por
              ejemplo, al enviar un mensaje directo o un comentario), recibimos y almacenamos:
            </p>
            <ul className="space-y-3">
              <li className="flex gap-3 text-sm md:text-base text-slate-600 leading-relaxed">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#457bb3] shrink-0" />
                <span>
                  Tu identificador de usuario de Facebook frente a la aplicación (app-scoped ID) y tu nombre de
                  perfil público, cuando Meta lo entrega.
                </span>
              </li>
              <li className="flex gap-3 text-sm md:text-base text-slate-600 leading-relaxed">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#457bb3] shrink-0" />
                <span>
                  El contenido de los mensajes directos y comentarios que envías a la página conectada, incluidos
                  archivos adjuntos.
                </span>
              </li>
              <li className="flex gap-3 text-sm md:text-base text-slate-600 leading-relaxed">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#457bb3] shrink-0" />
                <span>
                  Los datos técnicos de cada mensaje: fecha, hora, tipo e identificadores de conversación.
                </span>
              </li>
            </ul>
          </section>

          {/* Opción A */}
          <section className="bg-white rounded-3xl p-7 md:p-9 border border-slate-100/80 shadow-[0_4px_20px_rgba(15,23,42,0.02)]">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-2xl bg-[#264164]/5 text-[#264164] text-sm font-extrabold">
                A
              </span>
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
                Opción A: desde tu cuenta de Facebook
              </h2>
            </div>
            <ol className="space-y-4">
              {deletionSteps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#264164] text-white text-xs font-bold shrink-0">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-bold text-slate-900 text-sm md:text-base">{step.title}</p>
                    <p className="text-sm text-slate-500 leading-relaxed">{step.text}</p>
                    {step.link && (
                      <a
                        href={step.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#264164] hover:text-[#457bb3] transition-colors mt-1"
                      >
                        {step.link.label}
                        <span>→</span>
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Opción B */}
          <section className="bg-white rounded-3xl p-7 md:p-9 border border-slate-100/80 shadow-[0_4px_20px_rgba(15,23,42,0.02)]">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-2xl bg-[#264164]/5 text-[#264164] text-sm font-extrabold">
                B
              </span>
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
                Opción B: por correo electrónico
              </h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-5">
              Envía un correo a{" "}
              <a
                href="mailto:info@mmtechhouse.co?subject=Eliminaci%C3%B3n%20de%20datos%20de%20Facebook"
                className="font-semibold text-[#457bb3] underline decoration-[#457bb3]/30 hover:decoration-[#457bb3]"
              >
                info@mmtechhouse.co
              </a>{" "}
              con el asunto{" "}
              <strong className="text-slate-900">&quot;Eliminación de datos de Facebook&quot;</strong> e incluye:
            </p>
            <ul className="space-y-3">
              {emailChecklist.map((item) => (
                <li key={item} className="flex gap-3 text-sm md:text-base text-slate-600 leading-relaxed">
                  <ListChecks className="w-5 h-5 text-[#457bb3] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-500 leading-relaxed mt-5 bg-slate-50 border border-slate-200/70 rounded-2xl p-4">
              También puedes solicitar la eliminación de los datos de la empresa cliente a través del correo de
              soporte de la página conectada.
            </p>
          </section>

          {/* Qué pasa después */}
          <section className="bg-white rounded-3xl p-7 md:p-9 border border-slate-100/80 shadow-[0_4px_20px_rgba(15,23,42,0.02)]">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-4">
              Qué ocurre después de tu solicitud
            </h2>
            <ul className="space-y-3">
              {afterRequest.map((item) => (
                <li key={item} className="flex gap-3 text-sm md:text-base text-slate-600 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#457bb3] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Contacto */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#264164] via-[#1f3552] to-[#264164] text-white p-8 md:p-10 border border-white/10 shadow-xl shadow-[#264164]/10">
            <div className="absolute top-0 right-0 w-72 h-72 bg-[#457bb3]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-[#68c6d7]/10 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-xl md:text-2xl font-extrabold text-white mb-1.5">
                  ¿Necesitas ayuda con tu solicitud?
                </h2>
                <p className="text-sm text-slate-300">Escríbenos y te acompañamos en el proceso.</p>
              </div>
              <a
                href="mailto:info@mmtechhouse.co?subject=Eliminaci%C3%B3n%20de%20datos%20de%20Facebook"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-[#264164] font-bold text-sm hover:bg-slate-50 transition-all duration-300 shadow-lg shrink-0"
              >
                <Mail className="w-4 h-4 text-[#457bb3]" />
                info@mmtechhouse.co
              </a>
            </div>
          </section>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200/70 bg-white/60 backdrop-blur-sm py-10">
        <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} M&amp;M Tech House. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacidad-facebook" className="hover:text-[#264164] transition-colors font-medium">
              Política de Privacidad de Facebook
            </Link>
            <Link href="/" className="hover:text-[#264164] transition-colors font-medium">
              Inicio
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}