import React from "react"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { Shield, Lock, Database, Trash2, FileText, ChevronLeft, Mail, Info, Brain } from "lucide-react"

const LAST_UPDATED = "29 de diciembre de 2026"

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
  "Los identificadores que Meta entrega del usuario de Facebook que interactúa con la página conectada (identificador de usuario de la app por el que Meta identifica al usuario frente a la aplicación).",
  "El nombre de perfil público del usuario, cuando Meta lo incluye en el mensaje o comentario.",
  "El contenido de los mensajes directos y comentarios que el usuario envía a la página conectada, incluidos archivos adjuntos, imágenes y notas de voz.",
  "Los metadatos técnicos de cada mensaje: fecha, hora, tipo de mensaje e identificadores de la conversación.",
  "Los datos del personal de la empresa cliente que autoriza la conexión: identificador y nombre de la página que eligió conectar.",
  "Los datos de las páginas de Facebook que la empresa autoriza a conectar: identificador de la página y token de acceso necesario para operar con la API de Meta.",
  "Datos de diagnóstico y registro técnico del servicio, como errores y direcciones IP de las conexiones, para operar la plataforma de forma segura.",
]

export const metadata: Metadata = {
  title: "Política de Privacidad de Facebook y Messenger | M&M Tech House",
  description:
    "Cómo M&M Tech House recopila, usa, protege y permite eliminar los datos recibidos de Facebook y Messenger a través de Meta Graph API.",
  alternates: { canonical: "https://mmtechhouse.com/privacidad-facebook" },
  openGraph: {
    title: "Política de Privacidad de Facebook y Messenger | M&M Tech House",
    description:
      "Cómo M&M Tech House recopila, usa, protege y permite eliminar los datos recibidos de Facebook y Messenger a través de Meta Graph API.",
    type: "website",
    locale: "es_CO",
    url: "https://mmtechhouse.com/privacidad-facebook",
  },
}

export default function PrivacyFacebookPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-lime-500 selection:text-slate-950">
      {/* Background gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] bg-lime-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        {/* Navigation / Header */}
        <nav className="flex flex-wrap justify-between items-center gap-4 mb-12">
          <Link
            href="/"
            className="flex items-center gap-2 text-slate-400 hover:text-lime-400 transition-colors text-sm group"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Volver al inicio
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-widest text-slate-400">Desarrollado por</span>
            <div className="w-10 h-10 flex items-center justify-center">
              <Image
                src="/images/logo.png"
                alt="M&M Tech House"
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
          </div>
        </nav>

        {/* Title Section */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-16 border-b border-slate-800 pb-10">
          <div className="relative w-24 h-24 shrink-0 rounded-full bg-white p-2 flex items-center justify-center shadow-lg shadow-lime-500/20 border border-slate-800">
            <div className="absolute inset-0 rounded-full bg-lime-500/10 blur-md" />
            <Image
              src="/images/logo.png"
              alt="M&M Tech House"
              width={80}
              height={80}
              className="relative z-10 object-contain"
            />
          </div>

          <div className="text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-500/10 text-lime-400 text-xs font-medium mb-4">
              <Shield className="w-3.5 h-3.5" />
              Seguridad & Privacidad
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent sm:text-5xl">
              Política de Privacidad de Facebook y Messenger
            </h1>
            <p className="mt-4 text-slate-400 text-lg max-w-2xl">
              Cómo tratamos los datos que recibimos de Facebook y Messenger a través de Meta Graph API: qué
              información recopilamos, cómo la usamos, cómo la protegemos y cómo puedes solicitar su eliminación.
            </p>
            <p className="text-xs text-slate-500 mt-2">Última actualización: {LAST_UPDATED}</p>
          </div>
        </div>

        {/* Content Layout */}
        <div className="space-y-12">
          {/* Meta Platform Compliance Box */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20">
            <div className="flex gap-4">
              <Info className="w-6 h-6 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-blue-400 mb-2">Cumplimiento de la Plataforma y Políticas de Meta</h3>
                <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                  Esta política aplica al uso de las APIs de Meta (Facebook Login, Meta Graph API, Facebook
                  Messenger Platform y Facebook Pages) por parte de <strong>M&M Tech House</strong> en sus
                  integraciones y productos. Al usar estos servicios, también se aplican las{" "}
                  <Link
                    href="https://developers.facebook.com/terms/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-blue-300 hover:text-blue-200"
                  >
                    Políticas de la Plataforma de Meta
                  </Link>{" "}
                  y los{" "}
                  <Link
                    href="https://developers.facebook.com/terms/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-blue-300 hover:text-blue-200"
                  >
                    Términos para Desarrolladores de Meta
                  </Link>
                  .
                </p>
                <div className="border-t border-slate-800/60 pt-3 mt-3">
                  <p className="text-xs text-slate-400 italic font-mono">
                    &quot;M&amp;M Tech House&apos;s use and transfer of information received from Meta APIs to
                    any other app will adhere to Meta Platform Terms and Developer Policies.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <nav
            aria-label="Contenido de la política"
            className="p-6 rounded-xl bg-slate-900/60 border border-slate-800/80"
          >
            <p className="text-xs uppercase tracking-widest text-slate-400 mb-3">Contenido</p>
            <ul className="grid sm:grid-cols-2 gap-2 text-sm">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-slate-400 hover:text-lime-400 transition-colors"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Highlights */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <div className="w-10 h-10 rounded-lg bg-lime-500/10 flex items-center justify-center text-lime-400 mb-4">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg mb-2">Solo los datos necesarios</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Recopilamos únicamente la información necesaria para prestar el servicio de mensajería y gestión
                de comentarios de las páginas de Facebook que la empresa cliente conecta de forma voluntaria.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <div className="w-10 h-10 rounded-lg bg-lime-500/10 flex items-center justify-center text-lime-400 mb-4">
                <Trash2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg mb-2">Eliminación de datos a solicitud</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Puedes pedir la eliminación de tus datos de Facebook en cualquier momento. Consulta las{" "}
                <Link
                  href="/privacidad-facebook/eliminacion-de-datos"
                  className="underline text-lime-300 hover:text-lime-200"
                >
                  instrucciones de eliminación de datos
                </Link>{" "}
                o escríbenos a info@mmtechhouse.co.
              </p>
            </div>
          </div>

          {/* 1. Información que recopilamos */}
          <section id="informacion-que-recopilamos" className="space-y-6 scroll-mt-24">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-lime-400" />
              1. Información que recopilamos
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Recopilamos la información que Meta nos entrega cuando una página de Facebook se conecta a nuestra
              plataforma y cuando un usuario interactúa con esa página por mensaje directo o comentario:
            </p>
            <ul className="space-y-3 text-sm text-slate-400 leading-relaxed">
              {collectedData.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 2. Cómo utilizamos la información */}
          <section id="como-utilizamos-la-informacion" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Brain className="w-5 h-5 text-lime-400" />
              2. Cómo utilizamos la información
            </h2>
            <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
              <li>
                Prestar el servicio de bandeja de entrada omnicanal: recibir, almacenar, mostrar y responder los
                mensajes directos y comentarios que llegan a la página de Facebook conectada.
              </li>
              <li>
                Ejecutar el robot de atención configurado por la empresa cliente (flujos de respuesta, palabras
                clave y reglas de escalamiento a un asesor humano).
              </li>
              <li>
                Gestionar la conexión OAuth con Meta: guardar el token de acceso y el identificador de la página
                para suscribir la página a los webhooks de mensajes y comentarios.
              </li>
              <li>
                Mantener la seguridad y el funcionamiento del servicio: detectar errores, abusos y fallos de
                entrega.
              </li>
              <li>Atender solicitudes de soporte, acceso y eliminación de datos.</li>
            </ul>
          </section>

          {/* 3. Permisos de Meta y su uso */}
          <section id="permisos-de-meta" className="space-y-6 scroll-mt-24">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-lime-400" />
              3. Permisos de Meta y su uso
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Al conectar una cuenta o página de Facebook, la aplicación solicita los siguientes permisos de Meta.
              Cada permiso se usa solo para la finalidad descrita:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {permissions.map((permission) => (
                <div
                  key={permission.name}
                  className="p-5 rounded-xl bg-slate-900/60 border border-slate-800/80"
                >
                  <h4 className="font-bold text-white text-sm mb-1">
                    <code className="text-lime-400">{permission.name}</code>
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">{permission.description}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              La plataforma no solicita permisos de Meta para publicar contenido en Facebook, administrar anuncios
              ni acceder a datos que no estén relacionados con los canales de mensajería y comentarios descritos.
              No vendemos ni usamos los datos obtenidos de Meta para fines publicitarios.
            </p>
          </section>

          {/* 4. Compartir información */}
          <section id="compartir-informacion" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl font-bold text-white">4. Compartir información</h2>
            <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
              <li>
                <strong className="text-white">Con la empresa cliente</strong> dueña de la página conectada: es
                quien opera el canal de atención y ve los mensajes y comentarios en su bandeja.
              </li>
              <li>
                <strong className="text-white">Con proveedores de infraestructura</strong> que nos permiten
                operar el servicio (bases de datos gestionadas, almacenamiento de archivos, colas de mensajes y
                notificaciones en tiempo real), bajo obligaciones de confidencialidad.
              </li>
              <li>
                <strong className="text-white">Por requerimiento legal</strong>: cuando una autoridad competente
                lo solicita de forma válida.
              </li>
            </ul>
            <p className="text-sm text-slate-400 leading-relaxed">
              M&amp;M Tech House no vende, comercializa, transfiere ni comparte la información obtenida de Meta
              con terceros no relacionados, redes de anuncios u otros servidores de análisis externos. El uso de
              los datos recibidos de Facebook se limita a lo descrito en esta política.
            </p>
          </section>

          {/* 5. Seguridad */}
          <section id="seguridad" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl font-bold text-white">5. Seguridad</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Los tokens de acceso a las APIs de Meta se guardan del lado del servidor en un gestor de secretos,
              nunca en el navegador ni en el panel. Las conexiones usan HTTPS y las peticiones de los webhooks de
              Meta se verifican con la firma HMAC-SHA256 antes de procesar cualquier evento. La información se
              aísla por empresa cliente (tenant) en las bases de datos.
            </p>
          </section>

          {/* 6. Eliminación de datos */}
          <section id="eliminacion-de-datos" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-lime-400" />
              6. Eliminación de datos
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Tienes derecho a solicitar la eliminación de la información que tenemos sobre ti obtenida de
              Facebook y Messenger. Para hacerlo, sigue las instrucciones publicadas en:
            </p>
            <Link
              href="/privacidad-facebook/eliminacion-de-datos"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-lime-500 text-slate-950 font-bold text-sm hover:bg-lime-400 transition-colors shadow-lg shadow-lime-500/20"
            >
              <Trash2 className="w-4 h-4" />
              Instrucciones de eliminación de datos
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              También puedes escribir a{" "}
              <a
                href="mailto:info@mmtechhouse.co?subject=Eliminaci%C3%B3n%20de%20datos%20de%20Facebook"
                className="underline text-lime-300 hover:text-lime-200"
              >
                info@mmtechhouse.co
              </a>{" "}
              con el asunto &quot;Eliminación de datos de Facebook&quot;. Responderemos en un plazo de hasta 30
              días calendario.
            </p>
          </section>

          {/* 7. Tus derechos */}
          <section id="tus-derechos" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl font-bold text-white">7. Tus derechos</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              De acuerdo con la Ley 1581 de 2012 de Colombia y demás normas aplicables, puedes conocer, actualizar,
              rectificar y solicitar la eliminación de tus datos personales, así como revocar la autorización de
              su tratamiento. Para ejercer estos derechos escríbenos a{" "}
              <a
                href="mailto:info@mmtechhouse.co"
                className="underline text-lime-300 hover:text-lime-200"
              >
                info@mmtechhouse.co
              </a>
              .
            </p>
          </section>

          {/* 8. Contacto */}
          <section id="contacto" className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6 scroll-mt-24">
            <div>
              <h2 className="font-bold text-lg mb-1 text-white">¿Tienes alguna pregunta sobre esta política?</h2>
              <p className="text-sm text-slate-400">
                Escríbenos directamente y responderemos a la brevedad.
              </p>
            </div>
            <a
              href="mailto:info@mmtechhouse.co"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-lime-500 text-slate-950 font-bold text-sm hover:bg-lime-400 transition-colors shadow-lg shadow-lime-500/20"
            >
              <Mail className="w-4 h-4" />
              info@mmtechhouse.co
            </a>
          </section>
        </div>

        {/* Footer */}
        <div className="mt-20 border-t border-slate-900 pt-8 text-center text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} M&M Tech House. Todos los derechos reservados.</p>
          <div className="mt-4 space-x-4">
            <Link href="/privacidad-facebook/eliminacion-de-datos" className="hover:text-lime-400 transition-colors">
              Eliminación de datos
            </Link>
            <Link href="/encaja/privacy" className="hover:text-lime-400 transition-colors">
              Privacidad de EnCaja
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}