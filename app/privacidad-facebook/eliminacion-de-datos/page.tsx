import React from "react"
import Link from "next/link"
import type { Metadata } from "next"
import { Trash2, ChevronLeft, Mail, ListChecks } from "lucide-react"

const LAST_UPDATED = "29 de diciembre de 2026"

export const metadata: Metadata = {
  title: "Eliminación de Datos de Facebook | M&M Tech House",
  description:
    "Instrucciones para solicitar la eliminación de los datos que M&M Tech House recibió de Facebook y Messenger.",
  alternates: { canonical: "https://mmtechhouse.com/privacidad-facebook/eliminacion-de-datos" },
  openGraph: {
    title: "Eliminación de Datos de Facebook | M&M Tech House",
    description:
      "Instrucciones para solicitar la eliminación de los datos que M&M Tech House recibió de Facebook y Messenger.",
    type: "website",
    locale: "es_CO",
    url: "https://mmtechhouse.com/privacidad-facebook/eliminacion-de-datos",
  },
}

export default function EliminacionDeDatosPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-lime-500 selection:text-slate-950">
      {/* Background gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 left-1/4 w-[600px] h-[600px] bg-lime-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-12">
        {/* Navigation */}
        <div className="flex justify-between items-center mb-12">
          <Link
            href="/privacidad-facebook"
            className="flex items-center gap-2 text-slate-400 hover:text-lime-400 transition-colors text-sm group"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Política de Privacidad
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-widest text-slate-400">M&amp;M Tech House</span>
          </div>
        </div>

        {/* Title */}
        <div className="mb-14 border-b border-slate-800 pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-500/10 text-lime-400 text-xs font-medium mb-4">
            <Trash2 className="w-3.5 h-3.5" />
            Control de tus datos
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent sm:text-5xl">
            Eliminación de datos de Facebook
          </h1>
          <p className="mt-4 text-slate-400 text-lg max-w-2xl">
            Cómo pedir que eliminemos la información que M&amp;M Tech House recibió de tu cuenta de Facebook o
            Messenger a través de nuestras integraciones con las APIs de Meta.
          </p>
          <p className="text-xs text-slate-500 mt-2">Última actualización: {LAST_UPDATED}</p>
        </div>

        <div className="space-y-12">
          {/* Qué datos tenemos */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Qué datos tenemos de Facebook</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Cuando interactúas con una página de Facebook o Messenger conectada a nuestra plataforma (por
              ejemplo, al enviar un mensaje directo o un comentario), recibimos y almacenamos:
            </p>
            <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
              <li className="flex gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0" />
                <span>
                  Tu identificador de usuario de Facebook frente a la aplicación (app-scoped ID) y tu nombre de
                  perfil público, cuando Meta lo entrega.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0" />
                <span>
                  El contenido de los mensajes directos y comentarios que envías a la página conectada, incluidos
                  archivos adjuntos.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0" />
                <span>Los datos técnicos de cada mensaje: fecha, hora, tipo e identificadores de conversación.</span>
              </li>
            </ul>
          </section>

          {/* Opción A */}
          <section className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-lime-500/15 text-lime-400 text-xs font-bold">
                A
              </span>
              <h2 className="text-xl font-bold text-white">Opción A: desde tu cuenta de Facebook</h2>
            </div>
            <ol className="space-y-3 text-sm text-slate-300 leading-relaxed list-decimal pl-6">
              <li>
                Ingresa a{" "}
                <Link
                  href="https://www.facebook.com/settings?tab=applications"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-lime-300 hover:text-lime-200"
                >
                  Configuración y privacidad → Configuración → Apps y sitios web
                </Link>
                .
              </li>
              <li>Ubica la aplicación o integración de M&amp;M Tech House en la lista.</li>
              <li>Haz clic en &quot;Eliminar&quot; o &quot;Quitar&quot;.</li>
              <li>
                En la pestaña &quot;Eliminadas&quot;, haz clic en la aplicación y selecciona &quot;Enviar
                solicitud&quot; para que Meta notifique la eliminación de tus datos.
              </li>
            </ol>
          </section>

          {/* Opción B */}
          <section className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-lime-500/15 text-lime-400 text-xs font-bold">
                B
              </span>
              <h2 className="text-xl font-bold text-white">Opción B: por correo electrónico</h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Envía un correo a{" "}
              <a
                href="mailto:info@mmtechhouse.co?subject=Eliminaci%C3%B3n%20de%20datos%20de%20Facebook"
                className="underline text-lime-300 hover:text-lime-200"
              >
                info@mmtechhouse.co
              </a>{" "}
              con el asunto <strong className="text-white">&quot;Eliminación de datos de Facebook&quot;</strong>{" "}
              e incluye:
            </p>
            <ul className="space-y-2 text-sm text-slate-300 leading-relaxed">
              <li className="flex gap-3">
                <ListChecks className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                <span>Tu nombre de perfil de Facebook.</span>
              </li>
              <li className="flex gap-3">
                <ListChecks className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                <span>
                  El enlace a tu perfil de Facebook o el identificador de usuario que aparezca en la conversación.
                </span>
              </li>
              <li className="flex gap-3">
                <ListChecks className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                <span>La página de Facebook con la que interactuaste (si la recuerdas).</span>
              </li>
            </ul>
            <p className="text-sm text-slate-400 leading-relaxed">
              También puedes solicitar la eliminación de los datos de la empresa cliente a través del correo de
              soporte de la página conectada.
            </p>
          </section>

          {/* Qué pasa después */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Qué ocurre después de tu solicitud</h2>
            <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
              <li>
                Confirmaremos la recepción de tu solicitud al correo con el que nos escribas.
              </li>
              <li>
                Eliminaremos los datos personales asociados a tu cuenta de Facebook en un plazo de hasta 30 días
                calendario.
              </li>
              <li>
                Podremos conservar registros mínimos cuando exista una obligación legal o contractual de hacerlo,
                y solo durante el tiempo que esa obligación exija.
              </li>
              <li>
                Los datos que la empresa cliente tenga en sus propios sistemas se rigen por su propia política de
                privacidad.
              </li>
            </ul>
          </section>

          {/* Contacto */}
          <section className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h2 className="font-bold text-lg mb-1 text-white">¿Necesitas ayuda con tu solicitud?</h2>
              <p className="text-sm text-slate-400">Escríbenos y te acompañamos en el proceso.</p>
            </div>
            <a
              href="mailto:info@mmtechhouse.co?subject=Eliminaci%C3%B3n%20de%20datos%20de%20Facebook"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-lime-500 text-slate-950 font-bold text-sm hover:bg-lime-400 transition-colors shadow-lg shadow-lime-500/20"
            >
              <Mail className="w-4 h-4" />
              info@mmtechhouse.co
            </a>
          </section>
        </div>

        {/* Footer */}
        <div className="mt-20 border-t border-slate-900 pt-8 text-center text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} M&amp;M Tech House. Todos los derechos reservados.</p>
          <div className="mt-4 space-x-4">
            <Link href="/privacidad-facebook" className="hover:text-lime-400 transition-colors">
              Política de Privacidad de Facebook
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}