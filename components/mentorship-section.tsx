"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Rocket, 
  Download, 
  CheckCircle2, 
  Calendar, 
  ShieldCheck, 
  FileText, 
  ArrowRight, 
  Sparkles,
  ShoppingBag,
  TrendingUp,
  ExternalLink,
  Users
} from "lucide-react"
import { ContactModal } from "./contact-modal"

export function MentorshipSection() {
  const [selectedRoute, setSelectedRoute] = useState<"A" | "B">("A")
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  return (
    <section id="mentoria" className="py-24 md:py-32 relative overflow-hidden bg-gradient-to-b from-white via-slate-50/70 to-slate-100/50">
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-[#264164]/5 via-[#457bb3]/10 to-emerald-500/5 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#264164]/5 border border-[#264164]/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#457bb3]" />
            <span className="text-xs font-bold tracking-wider text-[#264164] uppercase">
              Programa Gratuito de 3 Semanas
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-5">
            Mentoría Estratégica &{" "}
            <span className="bg-gradient-to-r from-[#264164] to-[#457bb3] bg-clip-text text-transparent">
              Prueba de Concepto (PoC)
            </span>
          </h2>

          <p className="text-slate-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Elimina el riesgo antes de invertir. Diagnóstica un cuello de botella crítico de tu negocio y recibe un{" "}
            <strong className="text-slate-900 font-semibold">prototipo funcional en vivo</strong> desarrollado por nuestro equipo de ingeniería.
          </p>
        </motion.div>

        {/* Highlight Card: How it works & Routes */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Left Column: Route Selector & Details (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-white rounded-3xl p-8 md:p-10 border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.03)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#457bb3]">
                  Elige un único eje de trabajo
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Cupo 100% Gratuito
                </span>
              </div>

              {/* Toggle Buttons */}
              <div className="grid grid-cols-2 gap-3 p-1.5 bg-slate-100 rounded-2xl mb-8">
                <button
                  type="button"
                  onClick={() => setSelectedRoute("A")}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs md:text-sm font-bold transition-all duration-300 ${
                    selectedRoute === "A"
                      ? "bg-[#264164] text-white shadow-md shadow-[#264164]/20"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
                >
                  <TrendingUp className="w-4 h-4" />
                  Ruta A: Ventas & Marketing
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRoute("B")}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs md:text-sm font-bold transition-all duration-300 ${
                    selectedRoute === "B"
                      ? "bg-[#264164] text-white shadow-md shadow-[#264164]/20"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  Ruta B: Inventario & Operación
                </button>
              </div>

              {/* Route Content */}
              {selectedRoute === "A" ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#264164]/10 flex items-center justify-center text-[#264164]">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        Automatización de Marketing y Ventas
                      </h3>
                      <p className="text-xs text-slate-500">
                        Para empresas que pierden prospectos por demoras en atención manual.
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3 pt-2">
                    <li className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-[#10b981] mt-0.5 shrink-0" />
                      <span>Diagnóstico profundo de tu embudo de prospección y puntos de fuga.</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-[#10b981] mt-0.5 shrink-0" />
                      <span>Diseño de arquitectura de respuestas y avisos automáticos comerciales.</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-[#10b981] mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-slate-900 font-semibold">PoC Funcional en Vivo:</strong> Flujo demo de captación digital (ej. Formulario Web ➔ Notificación instantánea por WhatsApp/Email ➔ Creación de registro en CRM).
                      </span>
                    </li>
                  </ul>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#457bb3]/10 flex items-center justify-center text-[#457bb3]">
                      <ShoppingBag className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        Gestión Inteligente de Inventario
                      </h3>
                      <p className="text-xs text-slate-500">
                        Para comercios que sufren desabastecimientos o mermas sin control.
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3 pt-2">
                    <li className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-[#10b981] mt-0.5 shrink-0" />
                      <span>Diagnóstico de registro de entradas, salidas y costos ocultos en bodega.</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-[#10b981] mt-0.5 shrink-0" />
                      <span>Definición de umbrales críticos de mercancía y lógica de reaprovisionamiento.</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-[#10b981] mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-slate-900 font-semibold">PoC Funcional en Vivo:</strong> Prototipo demo de movimientos (ej. Simulación de venta ➔ Descuento de stock en base de datos ➔ Disparo de alerta de reposición).
                      </span>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Note banner */}
            <div className="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3 text-xs text-slate-600">
              <ShieldCheck className="w-5 h-5 text-[#264164] shrink-0" />
              <span>
                <strong>Blindaje Técnico:</strong> La PoC se construye sobre un entorno seguro de pruebas (*Sandbox* con datos muestra), protegiendo tus sistemas reales.
              </span>
            </div>
          </motion.div>

          {/* Right Column: 3 Weeks Roadmap & Download CTA (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 bg-gradient-to-br from-[#264164] to-[#1b2f48] rounded-3xl p-8 md:p-10 text-white flex flex-col justify-between shadow-xl shadow-[#264164]/15"
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-[#457bb3]" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Cronograma del Programa
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-6 tracking-tight">
                Del Diagnóstico a la Demo en Vivo
              </h3>

              {/* 3 Step Timeline */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center font-bold text-xs shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Semana 1: Diagnóstico (60 min)</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Mapeo del proceso y delimitación del caso de éxito clave (*Happy Path*).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center font-bold text-xs shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Semana 2: Arquitectura (60 min)</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Presentación de lógica, herramientas recomendadas y datos muestra.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center font-bold text-xs text-emerald-300 shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-emerald-300">Semana 3: Demo PoC en Vivo (60 min)</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Demostración funcional del prototipo y entrega de la Hoja de Ruta Técnica.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Download and Postulate Card */}
            <div className="pt-6 border-t border-white/10 space-y-3">
              <a
                href="/Programa_Mentoria_PoC_MM_Tech_House.pdf"
                download="Programa_Mentoria_PoC_MM_Tech_House.pdf"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white text-[#264164] font-bold text-sm hover:bg-slate-100 transition-all duration-300 shadow-md group"
              >
                <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                Descargar Documento Completo (PDF)
              </a>

              <div className="flex items-center justify-between gap-3 pt-1">
                <a
                  href="/Programa_Mentoria_PoC_MM_Tech_House.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Ver Versión Web
                  <ExternalLink className="w-3 h-3 ml-0.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setIsContactModalOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  Postular mi Empresa
                  <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Partnership / Valor por Valor footer box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#264164]/5 flex items-center justify-center text-[#264164] shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900">
                Modelo de Colaboración "Valor por Valor"
              </h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                Sin cobros monetarios ocultos. Solo requerimos asistencia puntual de los socios/líderes, entrega de datos muestra y una retroalimentación o testimonio al finalizar.
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsContactModalOpen(true)}
              className="px-6 py-3 rounded-xl bg-[#264164] text-white text-sm font-bold hover:bg-[#1b2f48] transition-colors shadow-sm"
            >
              Postular mi Empresa
            </button>
            <a
              href="/Programa_Mentoria_PoC_MM_Tech_House.pdf"
              download="Programa_Mentoria_PoC_MM_Tech_House.pdf"
              className="p-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
              title="Descargar PDF"
            >
              <Download className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </section>
  )
}
