"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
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
  Users,
  ChevronRight,
  Clock,
  Layers,
  Award,
  AlertCircle,
  HelpCircle,
  Check,
  X
} from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactModal } from "@/components/contact-modal"

export default function MentoriaPage() {
  const [selectedRoute, setSelectedRoute] = useState<"A" | "B">("A")
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    email: "",
    phone: "",
    route: "A",
    notes: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Open mailto with pre-filled content
    const subject = encodeURIComponent(`Postulación al Programa de Mentoría PoC - ${formData.company}`)
    const body = encodeURIComponent(
      `Empresa: ${formData.company}\n` +
      `Representante: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Teléfono: ${formData.phone}\n` +
      `Ruta Seleccionada: ${formData.route === "A" ? "Ruta A: Marketing & Ventas" : "Ruta B: Inventario & Operación"}\n` +
      `Detalles o desafío a resolver: ${formData.notes}\n`
    )
    window.location.href = `mailto:info@mmtechhouse.co?subject=${subject}&body=${body}`
    setFormSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-[#457bb3] selection:text-white">
      <Header />

      <main className="flex-grow pt-28 md:pt-36 pb-24 relative overflow-hidden">
        {/* Glows */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-tr from-[#264164]/10 via-[#457bb3]/15 to-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-0" />

        <div className="container mx-auto px-6 relative z-10 max-w-6xl">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-8">
            <Link href="/" className="hover:text-[#264164] transition-colors">Inicio</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#264164]">Programa de Mentoría & PoC</span>
          </div>

          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto mb-16 md:mb-24"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#264164]/5 border border-[#264164]/15 mb-5 shadow-sm">
              <Sparkles className="w-4 h-4 text-[#457bb3]" />
              <span className="text-xs font-extrabold tracking-wider text-[#264164] uppercase">
                Convocatoria Gratuita de 3 Semanas • Cupos Limitados
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
              Mentoría Técnica &{" "}
              <span className="bg-gradient-to-r from-[#264164] via-[#355883] to-[#457bb3] bg-clip-text text-transparent">
                Prueba de Concepto (PoC)
              </span>
            </h1>

            <p className="text-slate-600 text-lg md:text-xl leading-relaxed mb-10">
              Acompañamos a pequeñas empresas y comercios a diagnosticar sus cuellos de botella y comprobar la solución con un{" "}
              <strong className="text-slate-900 font-bold">prototipo funcional en vivo</strong> antes de invertir en software definitivo.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="/Programa_Mentoria_PoC_MM_Tech_House.pdf"
                download="Programa_Mentoria_PoC_MM_Tech_House.pdf"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#264164] text-white font-bold text-sm hover:bg-[#1b2f48] transition-all duration-300 shadow-lg shadow-[#264164]/20 group"
              >
                <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                Descargar Documento Oficial (PDF)
              </a>

              <a
                href="#postulacion"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-100 hover:text-slate-900 transition-all duration-300 shadow-sm"
              >
                Postular mi Empresa
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/Programa_Mentoria_PoC_MM_Tech_House.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-4 text-xs font-bold text-[#457bb3] hover:text-[#264164] transition-colors"
              >
                <FileText className="w-4 h-4" />
                Ver en Web
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm text-center">
              <div className="text-2xl md:text-3xl font-extrabold text-[#264164] mb-1">3 Semanas</div>
              <div className="text-xs text-slate-500 font-medium">Acompañamiento ágil</div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm text-center">
              <div className="text-2xl md:text-3xl font-extrabold text-emerald-600 mb-1">$0 COP</div>
              <div className="text-xs text-slate-500 font-medium">Inversión monetaria</div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm text-center">
              <div className="text-2xl md:text-3xl font-extrabold text-[#457bb3] mb-1">1 Prototipo</div>
              <div className="text-xs text-slate-500 font-medium">PoC funcional en vivo</div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm text-center">
              <div className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-1">1 a 1</div>
              <div className="text-xs text-slate-500 font-medium">Sesiones con ingenieros</div>
            </div>
          </div>

          {/* 1. OBJETIVO DEL PROGRAMA */}
          <section className="mb-24">
            <div className="max-w-3xl mb-10">
              <span className="text-xs font-extrabold tracking-wider text-[#457bb3] uppercase">
                Metodología
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2 mb-4 tracking-tight">
                No te entregamos diapositivas. Demostramos el valor con código real.
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                La mayoría de consultorías cobran millones por entregables teóricos. Nuestro programa se basa en una Prueba de Concepto (PoC): construimos una versión funcional en entorno de pruebas de tu flujo más crítico para que experimentes la automatización antes de tomar decisiones.
              </p>
            </div>

            {/* Routes Card Selection */}
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-100">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Selección Obligatoria de Ruta Única
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Para asegurar la entrega en 3 semanas, cada empresa enfoca su mentoría en una sola área.
                  </p>
                </div>

                <div className="inline-flex p-1.5 bg-slate-100 rounded-2xl shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedRoute("A")}
                    className={`flex items-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
                      selectedRoute === "A"
                        ? "bg-[#264164] text-white shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <TrendingUp className="w-4 h-4" />
                    Ruta A: Ventas
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRoute("B")}
                    className={`flex items-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
                      selectedRoute === "B"
                        ? "bg-[#264164] text-white shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Ruta B: Inventario
                  </button>
                </div>
              </div>

              {/* Dynamic Route Info */}
              {selectedRoute === "A" ? (
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="inline-block px-3 py-1 rounded-md bg-blue-50 text-[#264164] text-xs font-bold mb-3">
                      RUTA A: MARKETING & VENTAS
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900 mb-4">
                      Automatización del Embudo Comercial
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                      Ideal para empresas cuyos prospectos se enfrían por falta de respuestas automáticas inmediatas, desorden en canales de chat o cotizaciones que nunca se siguen.
                    </p>

                    <div className="space-y-3">
                      <div className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>Diagnóstico del recorrido del cliente desde el primer contacto.</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>Diseño de alertas instantáneas y respuestas estandarizadas.</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>Registro automático de oportunidades en tableros tipo CRM.</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                      Entregable de la PoC:
                    </span>
                    <div className="text-base font-bold text-[#264164] mb-3">
                      Flujo Demo de Captación y Notificación
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      Montamos una demostración donde un cliente potencial llena un formulario en la web y, en segundos, tu equipo recibe una notificación estructurada en WhatsApp o correo electrónico, mientras el prospecto queda guardado en un tablero comercial.
                    </p>
                    <div className="text-xs font-mono bg-white p-3 rounded-lg border border-slate-200 text-slate-700">
                      Formulario Web ➔ Notificación Instantánea ➔ Registro en CRM
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="inline-block px-3 py-1 rounded-md bg-amber-50 text-amber-800 text-xs font-bold mb-3">
                      RUTA B: INVENTARIO & OPERACIÓN
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900 mb-4">
                      Gestión Inteligente de Existencias
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                      Ideal para comercios que pierden ventas por quedarse sin existencias de sus productos estrella, o que mantienen sobrestock con capital atrapado en bodega.
                    </p>

                    <div className="space-y-3">
                      <div className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>Diagnóstico de entradas, salidas y mermas invisibles.</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>Definición de stock mínimo y puntos de reorden óptimos.</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>Reglas de disparo para advertencias automáticas de compras.</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                      Entregable de la PoC:
                    </span>
                    <div className="text-base font-bold text-[#264164] mb-3">
                      Prototipo Demo de Kardex y Alertas de Stock
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      Montamos una base de prueba que simula ventas de productos. Tan pronto el stock disponible cae por debajo del umbral mínimo, el sistema dispara automáticamente una alerta de reposición al área de compras.
                    </p>
                    <div className="text-xs font-mono bg-white p-3 rounded-lg border border-slate-200 text-slate-700">
                      Venta Simulada ➔ Descuento de Stock ➔ Alerta Automática de Reposición
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* 2. CRONOGRAMA DE 3 SEMANAS */}
          <section className="mb-24">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold tracking-wider text-[#457bb3] uppercase">
                Paso a Paso
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
                Cronograma de las 3 Semanas
              </h2>
              <p className="text-slate-600 text-sm mt-2">
                Sesiones semanales de 60 minutos directamente con ingenieros de software.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Semana 1 */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#264164] text-white flex items-center justify-center font-extrabold text-lg mb-6 shadow-md shadow-[#264164]/20">
                    01
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#457bb3] block mb-1">
                    Semana 1 • 60 min
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    Diagnóstico & Caso de Uso
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    Mapeamos el proceso operativo actual de la ruta elegida e identificamos el cuello de botella más costoso. Delimitamos el flujo clave (*Happy Path*) a prototipar.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 text-xs font-semibold text-slate-500">
                  Entregable: Definición del flujo clave para la PoC.
                </div>
              </div>

              {/* Semana 2 */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#457bb3] text-white flex items-center justify-center font-extrabold text-lg mb-6 shadow-md shadow-[#457bb3]/20">
                    02
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#457bb3] block mb-1">
                    Semana 2 • 60 min
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    Arquitectura & Validación
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    Presentamos el diagrama de arquitectura técnica y la lógica del flujo. Validamos los datos muestra con tu equipo y configuramos el entorno de pruebas *Sandbox*.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 text-xs font-semibold text-slate-500">
                  Entregable: Aprobación de la arquitectura del prototipo.
                </div>
              </div>

              {/* Semana 3 */}
              <div className="bg-white rounded-3xl p-8 border-2 border-emerald-500/30 shadow-md flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-extrabold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                  Sesión Cumbre
                </div>
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-extrabold text-lg mb-6 shadow-md shadow-emerald-600/20">
                    03
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 block mb-1">
                    Semana 3 • 60 min
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    Demo PoC en Vivo & Hoja de Ruta
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    Demostración en tiempo real de la Prueba de Concepto funcionando. Te entregamos la Hoja de Ruta Técnica con recomendaciones de escalabilidad e integración.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 text-xs font-semibold text-emerald-700">
                  Entregable: Demostración funcional + Documento técnico.
                </div>
              </div>
            </div>
          </section>

          {/* 3. ALCANCE Y BLINDAJE TECNICO */}
          <section className="mb-24">
            <div className="max-w-3xl mb-10">
              <span className="text-xs font-extrabold tracking-wider text-[#457bb3] uppercase">
                Transparencia & Blindaje
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2 mb-4 tracking-tight">
                ¿Qué es y qué NO es la Prueba de Concepto (PoC)?
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Establecemos límites claros para proteger los sistemas de tu empresa y garantizar un prototipo ágil sin costos ocultos.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* In Scope */}
              <div className="bg-emerald-50/60 rounded-3xl p-8 border border-emerald-200">
                <div className="flex items-center gap-2.5 text-emerald-800 font-bold text-base mb-6">
                  <Check className="w-5 h-5 bg-emerald-600 text-white rounded-full p-1 shrink-0" />
                  <span>Lo que SÍ incluye la PoC Gratuita</span>
                </div>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm text-emerald-950">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                    <span><strong>Entorno Sandbox Seguro:</strong> Prototipo montado en entorno controlado de M&M Tech House con datos simulados.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-emerald-950">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                    <span><strong>Un Único Flujo Clave (*Happy Path*):</strong> Automatización de un recorrido completo para comprobar la viabilidad.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-emerald-950">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                    <span><strong>Demostración Funcional en Vivo:</strong> Exhibición interactiva durante la sesión de la Semana 3.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-emerald-950">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                    <span><strong>Hoja de Ruta Técnica:</strong> Documento con el diseño de arquitectura y especificaciones.</span>
                  </li>
                </ul>
              </div>

              {/* Out of Scope */}
              <div className="bg-rose-50/60 rounded-3xl p-8 border border-rose-200">
                <div className="flex items-center gap-2.5 text-rose-800 font-bold text-base mb-6">
                  <X className="w-5 h-5 bg-rose-600 text-white rounded-full p-1 shrink-0" />
                  <span>Fuera de Alcance (Límites Claros)</span>
                </div>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm text-rose-950">
                    <AlertCircle className="w-4 h-4 text-rose-600 mt-1 shrink-0" />
                    <span><strong>No es Producción:</strong> No se conecta a tus servidores, bases de datos reales ni banca operativa.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-rose-950">
                    <AlertCircle className="w-4 h-4 text-rose-600 mt-1 shrink-0" />
                    <span><strong>Sin Migración Masiva de Datos:</strong> No incluye carga de catálogos históricos completos ni carteras masivas.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-rose-950">
                    <AlertCircle className="w-4 h-4 text-rose-600 mt-1 shrink-0" />
                    <span><strong>No es Software Final Comercial:</strong> Es un prototipo demostrativo para validar la viabilidad técnica.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-rose-950">
                    <AlertCircle className="w-4 h-4 text-rose-600 mt-1 shrink-0" />
                    <span><strong>Sin Soporte Continuado No Remunerado:</strong> Para soporte y operación continuada se requiere contrato posterior.</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* 4. PRINCIPIO VALOR POR VALOR & CONTINUIDAD */}
          <section className="mb-24">
            <div className="bg-gradient-to-br from-[#264164] to-[#1b2f48] rounded-3xl p-8 md:p-12 text-white">
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-slate-200 mb-4">
                    <Users className="w-3.5 h-3.5 text-emerald-400" />
                    Alianza Profesional
                  </div>
                  <h3 className="text-2xl md:text-3xl font-extrabold mb-4 tracking-tight">
                    Modelo de Colaboración "Valor por Valor"
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    Al ser un programa 100% gratuito de alto valor en ingeniería, solicitamos compromisos mutuos:
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>Asistencia puntual a las 3 sesiones agendadas de 60 minutos.</span>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>Participación de un tomador de decisión (socio, fundador o líder de área).</span>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>Entrega de una breve reseña o testimonio honesto al finalizar la Semana 3.</span>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>Considerar a M&M Tech House como primera opción para el desarrollo definitivo.</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/10">
                  <h4 className="text-lg font-bold mb-3 text-white">
                    Continuidad tras la Graduación
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed mb-6">
                    En la Semana 3 tendrás plena claridad técnica y podrás elegir libremente:
                  </p>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="text-xs font-bold text-white mb-1">Opción A: Implementación Interna</div>
                      <p className="text-[11px] text-slate-300">
                        Te quedas con el informe técnico y el diseño de arquitectura para implementarlo por tu cuenta.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/30">
                      <div className="text-xs font-bold text-emerald-300 mb-1">Opción B: Pase a Producción con Beneficio</div>
                      <p className="text-[11px] text-slate-300">
                        Si decides que M&M Tech House lo desarrolle e integre a tus sistemas reales, recibirás una propuesta formal con tarifa preferencial para empresas graduadas.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. FORMULARIO DE POSTULACION */}
          <section id="postulacion" className="scroll-mt-32">
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-xl shadow-slate-900/5 max-w-3xl mx-auto">
              <div className="text-center mb-8">
                <span className="text-xs font-extrabold tracking-wider text-[#264164] uppercase bg-slate-100 px-3 py-1 rounded-full">
                  Postulación Oficial
                </span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-3 tracking-tight">
                  Inscribe a tu Empresa en la Convocatoria
                </h3>
                <p className="text-slate-500 text-sm mt-2">
                  Diligencia el formulario para evaluar la postulación de tu negocio y coordinar la primera sesión de diagnóstico.
                </p>
              </div>

              {formSubmitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                  <h4 className="text-lg font-bold text-emerald-950 mb-1">¡Postulación Enviada con Éxito!</h4>
                  <p className="text-xs text-emerald-800 leading-relaxed mb-4">
                    Se ha generado tu solicitud de postulación. Nuestro equipo de ingeniería revisará los datos de tu empresa y se comunicará contigo vía WhatsApp o correo electrónico para coordinar la primera sesión de la Semana 1.
                  </p>
                  <a
                    href="/Programa_Mentoria_PoC_MM_Tech_House.pdf"
                    download="Programa_Mentoria_PoC_MM_Tech_House.pdf"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Descargar Acta Oficial en PDF
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Route Selection Radio */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                      Eje Temático a Postular (Selecciona uno solo):
                    </label>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <label className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                        formData.route === "A"
                          ? "border-[#264164] bg-[#264164]/5 shadow-sm"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}>
                        <input
                          type="radio"
                          name="route"
                          value="A"
                          checked={formData.route === "A"}
                          onChange={() => setFormData({ ...formData, route: "A" })}
                          className="mt-1 accent-[#264164]"
                        />
                        <div>
                          <span className="text-xs font-bold text-slate-900 block">Ruta A: Marketing & Ventas</span>
                          <span className="text-[11px] text-slate-500">Captación digital, avisos automáticos y CRM</span>
                        </div>
                      </label>

                      <label className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                        formData.route === "B"
                          ? "border-[#264164] bg-[#264164]/5 shadow-sm"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}>
                        <input
                          type="radio"
                          name="route"
                          value="B"
                          checked={formData.route === "B"}
                          onChange={() => setFormData({ ...formData, route: "B" })}
                          className="mt-1 accent-[#264164]"
                        />
                        <div>
                          <span className="text-xs font-bold text-slate-900 block">Ruta B: Inventario & Operación</span>
                          <span className="text-[11px] text-slate-500">Control de bodega y alertas de stock crítico</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Nombre de la Empresa *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Ej. Comercializadora Andina"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#264164] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Representante / Cargo *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ej. Carlos Mendoza - Gerente"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#264164] text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Correo Electrónico de Contacto *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="gerencia@empresa.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#264164] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+57 300 123 4567"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#264164] text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      ¿Qué proceso o cuello de botella te gustaría resolver con la PoC? (Opcional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Ej. Nos demoramos más de 2 horas en responder a los clientes que llegan por la web..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#264164] text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#264164] text-white font-bold text-sm hover:bg-[#1b2f48] transition-colors shadow-lg shadow-[#264164]/15 flex items-center justify-center gap-2"
                  >
                    Enviar Postulación al Programa
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </div>
  )
}
