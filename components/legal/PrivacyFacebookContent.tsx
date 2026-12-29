"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Shield, Lock, Database, Trash2, FileText, Mail, Brain, ChevronDown, ArrowRight } from "lucide-react"

const LAST_UPDATED = "29 de diciembre de 2026"

const navLinks = [
  { id: "informacion-que-recopilamos", label: "Información" },
  { id: "como-utilizamos-la-informacion", label: "Uso de datos" },
  { id: "permisos-de-meta", label: "Permisos de Meta" },
  { id: "seguridad", label: "Seguridad" },
]

const sections = [
  { id: "informacion-que-recopilamos", label: "1. Información que recopilamos" },
  { id: "como-utilizamos-la-informacion", label: "2. Cómo utilizamos la información" },
  { id: "permisos-de-meta", label: "3. Permisos de Meta y su uso" },
  { id: "compartir-informacion", label: "4. Compartir información" },
  { id: "seguridad", label: "5. Seguridad" },
  { id: "eliminacion-de-datos", label: "6. Eliminación de datos" },
  { id: "tus-derechos", label: "7. Tus derechos" },
  { id: "contacto", label: "8. Contacto" },
]

const permissions = [
  {
    name: "pages_show_list",
    description:
      "Listar las páginas de Facebook que administras, para que elijas cuál conectar a la plataforma.",
  },
  {
    name: "pages_messaging",
    description:
      "Leer los mensajes directos de la página conectada y responderlos desde la bandeja de la plataforma.",
  },
  {
    name: "pages_manage_metadata",
    description:
      "Suscribir la página conectada a los webhooks de Meta para recibir sus mensajes y comentarios.",
  },
  {
    name: "pages_read_engagement",
    description:
      "Leer las publicaciones de la página conectada y los comentarios que los usuarios dejan en ellas.",
  },
  {
    name: "pages_manage_engagement",
    description:
      "Responder o moderar los comentarios de la página conectada desde la plataforma.",
  },
]

const collectedData = [
  "El identificador de usuario de Facebook que Meta asigna a tu cuenta frente a la aplicación (app-scoped ID).",
  "El nombre de perfil público del usuario, cuando Meta lo incluye en el mensaje o comentario.",
  "El contenido de los mensajes directos y comentarios que el usuario envía a la página conectada, incluidos archivos adjuntos, imágenes y notas de voz.",
  "Los metadatos técnicos de cada mensaje: fecha, hora, tipo de mensaje e identificadores de la conversación.",
  "Los datos del personal de la empresa cliente que autoriza la conexión: identificador y nombre de la página que eligió conectar.",
  "Los datos de las páginas de Facebook que la empresa autoriza a conectar: identificador de la página y token de acceso necesario para operar con la API de Meta.",
  "Datos de diagnóstico y registro técnico del servicio, como errores y direcciones IP de las conexiones, para operar la plataforma de forma segura.",
]

const useOfData = [
  "Prestar el servicio de bandeja de entrada omnicanal: recibir, almacenar, mostrar y responder los mensajes directos y comentarios que llegan a la página de Facebook conectada.",
  "Ejecutar el robot de atención configurado por la empresa cliente (flujos de respuesta, palabras clave y reglas de escalamiento a un asesor humano).",
  "Gestionar la conexión OAuth con Meta: guardar el token de acceso y el identificador de la página para suscribir la página a los webhooks de mensajes y comentarios.",
  "Mantener la seguridad y el funcionamiento del servicio: detectar errores, abusos y fallos de entrega.",
  "Atender solicitudes de soporte, acceso y eliminación de datos.",
]

const sharing = [
  {
    title: "Con la empresa cliente",
    text: "Dueña de la página conectada: es quien opera el canal de atención y ve los mensajes y comentarios en su bandeja.",
  },
  {
    title: "Con proveedores de infraestructura",
    text: "Que nos permiten operar el servicio (bases de datos gestionadas, almacenamiento de archivos, colas de mensajes y notificaciones en tiempo real), bajo obligaciones de confidencialidad.",
  },
  {
    title: "Por requerimiento legal",
    text: "Cuando una autoridad competente lo solicita de forma válida.",
  },
]

export default function PrivacyFacebookContent() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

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
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-sm font-semibold text-slate-600 hover:text-[#264164] transition-colors"
              >
                {link.label}
              </button>
            ))}
            <Link
              href="/privacidad-facebook/eliminacion-de-datos"
              className="text-sm font-semibold text-slate-600 hover:text-[#264164] transition-colors"
            >
              Eliminación de datos
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#264164] text-white font-bold text-sm rounded-xl hover:bg-[#1f3552] transition-all duration-300 shadow-sm shadow-[#264164]/10"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              Volver al inicio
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
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-left text-sm font-semibold text-slate-700 hover:text-[#264164] py-1.5"
                >
                  {link.label}
                </button>
              ))}
              <Link
                href="/privacidad-facebook/eliminacion-de-datos"
                className="text-sm font-semibold text-slate-700 hover:text-[#264164] py-1.5"
              >
                Eliminación de datos
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#264164] text-white font-bold text-sm rounded-xl hover:bg-[#1f3552] transition-all"
              >
                Volver al inicio
              </Link>
            </div>
          </motion.div>
        )}
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-10 right-[15%] w-72 h-72 bg-[#457bb3]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-[10%] w-80 h-80 bg-[#68c6d7]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="bg-white/75 backdrop-blur-md border border-white/60 rounded-[32px] p-8 md:p-12 shadow-[0_20px_50px_rgba(36,88,147,0.04)]">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-[#264164]/5 flex items-center justify-center shrink-0">
                <Shield className="w-8 h-8 md:w-9 md:h-9 text-[#264164]" />
              </div>

              <div className="flex-1">
                <div className="mb-4">
                  <span className="text-xs font-bold tracking-wider text-[#264164] uppercase bg-[#264164]/5 px-4 py-1.5 rounded-full border border-[#264164]/10">
                    M&amp;M Tech House
                  </span>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-slate-900">
                  Política de Privacidad de{" "}
                  <span className="bg-gradient-to-r from-[#264164] to-[#457bb3] bg-clip-text text-transparent">
                    Facebook y Messenger
                  </span>
                </h1>
                <p className="mt-4 text-slate-500 text-base md:text-lg max-w-2xl leading-relaxed">
                  Cómo tratamos los datos que recibimos de Facebook y Messenger a través de Meta Graph API: qué
                  información recopilamos, cómo la usamos, cómo la protegemos y cómo puedes solicitar su
                  eliminación.
                </p>
                <p className="text-xs text-slate-400 mt-3">Última actualización: {LAST_UPDATED}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Link
                href="/privacidad-facebook/eliminacion-de-datos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#264164] text-white font-bold text-sm rounded-2xl hover:bg-[#1f3552] transition-all duration-300 shadow-lg shadow-[#264164]/15"
              >
                <Trash2 className="w-4 h-4" />
                Eliminación de datos
              </Link>
              <a
                href="mailto:info@mmtechhouse.co"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#264164] font-bold text-sm rounded-2xl border border-slate-200/80 shadow-md shadow-[#264164]/5 hover:shadow-lg transition-all duration-300"
              >
                <Mail className="w-4 h-4 text-[#457bb3]" />
                info@mmtechhouse.co
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick cards */}
      <section id="contenido" className="relative z-10 mx-auto max-w-6xl px-6 pb-4 scroll-mt-24">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-7 border border-slate-100/80 shadow-[0_4px_20px_rgba(15,23,42,0.02)] hover:border-[#264164]/20 hover:shadow-[0_20px_40px_rgba(38,65,100,0.04)] transition-all duration-500">
            <div className="w-12 h-12 rounded-2xl bg-[#264164]/5 flex items-center justify-center mb-5">
              <Lock className="w-5 h-5 text-[#264164]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Solo los datos necesarios</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Recopilamos únicamente la información necesaria para prestar el servicio de mensajería y gestión
              de comentarios de las páginas de Facebook que la empresa cliente conecta de forma voluntaria.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 border border-slate-100/80 shadow-[0_4px_20px_rgba(15,23,42,0.02)] hover:border-[#264164]/20 hover:shadow-[0_20px_40px_rgba(38,65,100,0.04)] transition-all duration-500">
            <div className="w-12 h-12 rounded-2xl bg-[#264164]/5 flex items-center justify-center mb-5">
              <Trash2 className="w-5 h-5 text-[#264164]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Eliminación de datos a solicitud</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Puedes pedir la eliminación de tus datos de Facebook en cualquier momento. Consulta las{" "}
              <Link
                href="/privacidad-facebook/eliminacion-de-datos"
                className="font-semibold text-[#457bb3] underline decoration-[#457bb3]/30 hover:decoration-[#457bb3]"
              >
                instrucciones de eliminación de datos
              </Link>{" "}
              o escríbenos a{" "}
              <a
                href="mailto:info@mmtechhouse.co"
                className="font-semibold text-[#457bb3] underline decoration-[#457bb3]/30 hover:decoration-[#457bb3]"
              >
                info@mmtechhouse.co
              </a>
              .
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 border border-slate-100/80 shadow-[0_4px_20px_rgba(15,23,42,0.02)] hover:border-[#264164]/20 hover:shadow-[0_20px_40px_rgba(38,65,100,0.04)] transition-all duration-500">
            <div className="w-12 h-12 rounded-2xl bg-[#264164]/5 flex items-center justify-center mb-5">
              <Shield className="w-5 h-5 text-[#264164]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Cumplimiento con Meta</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Nuestro uso de los datos recibidos de Facebook sigue las{" "}
              <a
                href="https://developers.facebook.com/terms/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#457bb3] underline decoration-[#457bb3]/30 hover:decoration-[#457bb3]"
              >
                Políticas de la Plataforma de Meta
              </a>{" "}
              y los Términos para Desarrolladores.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="space-y-10">
          {/* 1. Información que recopilamos */}
          <section id="informacion-que-recopilamos" className="scroll-mt-28 bg-white rounded-3xl p-7 md:p-9 border border-slate-100/80 shadow-[0_4px_20px_rgba(15,23,42,0.02)]">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 flex items-center gap-3 mb-5">
              <span className="w-10 h-10 rounded-2xl bg-[#264164]/5 flex items-center justify-center shrink-0">
                <Database className="w-5 h-5 text-[#264164]" />
              </span>
              1. Información que recopilamos
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-5">
              Recopilamos la información que Meta nos entrega cuando una página de Facebook se conecta a nuestra
              plataforma y cuando un usuario interactúa con esa página por mensaje directo o comentario:
            </p>
            <ul className="space-y-3">
              {collectedData.map((item) => (
                <li key={item} className="flex gap-3 text-sm md:text-base text-slate-600 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#457bb3] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 2. Cómo utilizamos la información */}
          <section id="como-utilizamos-la-informacion" className="scroll-mt-28 bg-white rounded-3xl p-7 md:p-9 border border-slate-100/80 shadow-[0_4px_20px_rgba(15,23,42,0.02)]">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 flex items-center gap-3 mb-5">
              <span className="w-10 h-10 rounded-2xl bg-[#264164]/5 flex items-center justify-center shrink-0">
                <Brain className="w-5 h-5 text-[#264164]" />
              </span>
              2. Cómo utilizamos la información
            </h2>
            <ul className="space-y-3">
              {useOfData.map((item) => (
                <li key={item} className="flex gap-3 text-sm md:text-base text-slate-600 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#457bb3] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 3. Permisos de Meta y su uso */}
          <section id="permisos-de-meta" className="scroll-mt-28 bg-white rounded-3xl p-7 md:p-9 border border-slate-100/80 shadow-[0_4px_20px_rgba(15,23,42,0.02)]">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 flex items-center gap-3 mb-5">
              <span className="w-10 h-10 rounded-2xl bg-[#264164]/5 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-[#264164]" />
              </span>
              3. Permisos de Meta y su uso
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-6">
              Al conectar una cuenta o página de Facebook, la aplicación solicita los siguientes permisos de
              Meta. Cada permiso se usa solo para la finalidad descrita:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {permissions.map((permission) => (
                <div
                  key={permission.name}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70"
                >
                  <h4 className="font-extrabold text-slate-900 text-sm mb-1.5">
                    <code className="text-[#264164]">{permission.name}</code>
                  </h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{permission.description}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mt-6">
              La plataforma no solicita permisos de Meta para publicar contenido en Facebook, administrar anuncios
              ni acceder a datos que no estén relacionados con los canales de mensajería y comentarios descritos.
              No vendemos ni usamos los datos obtenidos de Meta para fines publicitarios.
            </p>
          </section>

          {/* 4. Compartir información */}
          <section id="compartir-informacion" className="scroll-mt-28 bg-white rounded-3xl p-7 md:p-9 border border-slate-100/80 shadow-[0_4px_20px_rgba(15,23,42,0.02)]">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-5">4. Compartir información</h2>
            <div className="space-y-4">
              {sharing.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#457bb3] shrink-0" />
                  <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                    <strong className="text-slate-900">{item.title}:</strong> {item.text}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed mt-5">
              M&amp;M Tech House no vende, comercializa, transfiere ni comparte la información obtenida de Meta
              con terceros no relacionados, redes de anuncios u otros servidores de análisis externos. El uso de
              los datos recibidos de Facebook se limita a lo descrito en esta política.
            </p>
          </section>

          {/* 5. Seguridad */}
          <section id="seguridad" className="scroll-mt-28 bg-white rounded-3xl p-7 md:p-9 border border-slate-100/80 shadow-[0_4px_20px_rgba(15,23,42,0.02)]">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-4">5. Seguridad</h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              Los tokens de acceso a las APIs de Meta se guardan del lado del servidor en un gestor de secretos,
              nunca en el navegador ni en el panel. Las conexiones usan HTTPS y las peticiones de los webhooks de
              Meta se verifican con la firma HMAC-SHA256 antes de procesar cualquier evento. La información se
              aísla por empresa cliente (tenant) en las bases de datos.
            </p>
          </section>

          {/* 6. Eliminación de datos */}
          <section id="eliminacion-de-datos" className="scroll-mt-28 bg-white rounded-3xl p-7 md:p-9 border border-slate-100/80 shadow-[0_4px_20px_rgba(15,23,42,0.02)]">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 flex items-center gap-3 mb-5">
              <span className="w-10 h-10 rounded-2xl bg-[#264164]/5 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-[#264164]" />
              </span>
              6. Eliminación de datos
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-5">
              Tienes derecho a solicitar la eliminación de la información que tenemos sobre ti obtenida de
              Facebook y Messenger. Para hacerlo, sigue las instrucciones publicadas en:
            </p>
            <Link
              href="/privacidad-facebook/eliminacion-de-datos"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#264164] text-white font-bold text-sm hover:bg-[#1f3552] transition-all duration-300 shadow-lg shadow-[#264164]/15"
            >
              <Trash2 className="w-4 h-4" />
              Instrucciones de eliminación de datos
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed mt-5">
              También puedes escribir a{" "}
              <a
                href="mailto:info@mmtechhouse.co?subject=Eliminaci%C3%B3n%20de%20datos%20de%20Facebook"
                className="font-semibold text-[#457bb3] underline decoration-[#457bb3]/30 hover:decoration-[#457bb3]"
              >
                info@mmtechhouse.co
              </a>{" "}
              con el asunto &quot;Eliminación de datos de Facebook&quot;. Responderemos en un plazo de hasta 30
              días calendario.
            </p>
          </section>

          {/* 7. Tus derechos */}
          <section id="tus-derechos" className="scroll-mt-28 bg-white rounded-3xl p-7 md:p-9 border border-slate-100/80 shadow-[0_4px_20px_rgba(15,23,42,0.02)]">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-4">7. Tus derechos</h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              De acuerdo con la Ley 1581 de 2012 de Colombia y demás normas aplicables, puedes conocer, actualizar,
              rectificar y solicitar la eliminación de tus datos personales, así como revocar la autorización de
              su tratamiento. Para ejercer estos derechos escríbenos a{" "}
              <a
                href="mailto:info@mmtechhouse.co"
                className="font-semibold text-[#457bb3] underline decoration-[#457bb3]/30 hover:decoration-[#457bb3]"
              >
                info@mmtechhouse.co
              </a>
              .
            </p>
          </section>

          {/* 8. Contacto */}
          <section
            id="contacto"
            className="scroll-mt-28 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#264164] via-[#1f3552] to-[#264164] text-white p-8 md:p-10 border border-white/10 shadow-xl shadow-[#264164]/10"
          >
            <div className="absolute top-0 right-0 w-72 h-72 bg-[#457bb3]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-[#68c6d7]/10 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-xl md:text-2xl font-extrabold text-white mb-1.5">
                  ¿Tienes alguna pregunta sobre esta política?
                </h2>
                <p className="text-sm text-slate-300">Escríbenos directamente y responderemos a la brevedad.</p>
              </div>
              <a
                href="mailto:info@mmtechhouse.co"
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
            <Link href="/privacidad-facebook/eliminacion-de-datos" className="hover:text-[#264164] transition-colors font-medium">
              Eliminación de datos
            </Link>
            <Link href="/encaja/privacy" className="hover:text-[#264164] transition-colors font-medium">
              Privacidad de EnCaja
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