"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactModal } from "@/components/contact-modal"
import { motion } from "framer-motion"
import { 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  Code2, 
  Globe, 
  Smartphone, 
  Cpu, 
  Workflow, 
  Layers, 
  ShieldCheck, 
  Zap, 
  Bot, 
  Send,
  FileText 
} from "lucide-react"

// Definición de tipo para los detalles de los servicios
interface ServiceDetail {
  title: string
  subtitle: string
  badge: string
  icon: React.ComponentType<any>
  colorClass: string      // Color principal de texto y acentos
  accentBg: string        // Fondo claro con color de acento
  badgeBg: string         // Fondo del badge
  bgGradient: string      // Gradiente de fondo para la sección hero
  description: string
  youtubeId: string       // ID de YouTube para demostración
  benefitsTitle: string
  benefits: {
    title: string
    description: string
    icon: React.ComponentType<any>
  }[]
  useCasesTitle: string
  useCases: {
    title: string
    description: string
    badge: string
  }[]
  ctaText: string
}

// Base de datos estática de servicios
const servicesData: Record<string, ServiceDetail> = {
  "software-a-la-medida": {
    title: "Desarrollo de Software a la Medida",
    subtitle: "Sistemas robustos construidos específicamente para las reglas y flujos de tu negocio.",
    badge: "Software Único",
    icon: Code2,
    colorClass: "text-[#264164]",
    accentBg: "bg-[#264164]/5 border-[#264164]/10",
    badgeBg: "bg-[#264164]/10 text-[#264164]",
    bgGradient: "from-slate-50 via-blue-50/20 to-slate-50",
    description: "Creamos soluciones desde cero alineadas al 100% con tus necesidades reales de operación. Eliminamos el software prefabricado sobrecargado de funciones innecesarias que solo complican a tu equipo. Diseñamos herramientas escalables, seguras y de alto rendimiento que crecen a la par de tu empresa.",
    
    // REEMPLAZA EL youtubeId CON EL ID DE TU VIDEO DE YOUTUBE.
    // Ejemplo: Si tu enlace es https://www.youtube.com/watch?v=dQw4w9WgXcQ, usa "dQw4w9WgXcQ"
    youtubeId: "dQw4w9WgXcQ",
    
    benefitsTitle: "¿Por qué elegir nuestro software a la medida?",
    benefits: [
      {
        title: "Adaptación Exacta",
        description: "El software se adapta a tu negocio y flujos de trabajo tradicionales, eliminando curvas de aprendizaje forzadas.",
        icon: Workflow
      },
      {
        title: "Escalabilidad Total",
        description: "Desarrollado con arquitectura moderna y modular para permitir el crecimiento futuro y nuevas integraciones sin límites.",
        icon: Layers
      },
      {
        title: "Seguridad y Control",
        description: "Propiedad total sobre tu código y tus datos, implementando los estándares más robustos de cifrado y privacidad.",
        icon: ShieldCheck
      }
    ],
    useCasesTitle: "Lo que podemos construir para ti",
    useCases: [
      {
        title: "ERPs y CRMs Personalizados",
        description: "Sistemas de gestión centralizados para automatizar inventarios, facturación, clientes y reportes en tiempo real.",
        badge: "Gestión"
      },
      {
        title: "Integración de Sistemas (APIs)",
        description: "Conexión fluida entre plataformas existentes para unificar datos y eliminar el reingreso manual de información.",
        badge: "Automatización"
      },
      {
        title: "Portales de Clientes / Proveedores",
        description: "Plataformas de autoservicio seguras para cotizaciones, facturas y seguimiento de pedidos sin demoras.",
        badge: "Servicio"
      }
    ],
    ctaText: "¿Listo para optimizar tu operación con software exclusivo?"
  },
  "sitios-web": {
    title: "Sitios Web Profesionales",
    subtitle: "Presencia digital premium diseñada para cargar al instante y convertir visitas en clientes recurrentes.",
    badge: "Presencia y conversión",
    icon: Globe,
    colorClass: "text-[#457bb3]",
    accentBg: "bg-[#457bb3]/5 border-[#457bb3]/10",
    badgeBg: "bg-[#457bb3]/10 text-[#457bb3]",
    bgGradient: "from-slate-50 via-[#457bb3]/5 to-slate-50",
    description: "Tu sitio web es tu carta de presentación digital. Creamos experiencias web de alta gama, optimizadas para posicionamiento SEO en Google y diseñadas bajo principios de conversión científica. Cada píxel está cuidado para transmitir confianza, autoridad y guiar a tus usuarios de manera fluida hacia el contacto comercial.",
    
    // REEMPLAZA EL youtubeId CON EL ID DE TU VIDEO DE YOUTUBE.
    youtubeId: "dQw4w9WgXcQ",
    
    benefitsTitle: "Beneficios de nuestra ingeniería web",
    benefits: [
      {
        title: "Carga Ultrarrápida",
        description: "Sitios web ligeros y optimizados técnicamente (Core Web Vitals) que mejoran la retención de usuarios y conversiones.",
        icon: Zap
      },
      {
        title: "SEO de Alto Impacto",
        description: "Estructuración semántica limpia y configuración de metadatos correcta para garantizar visibilidad en búsquedas orgánicas.",
        icon: Sparkles
      },
      {
        title: "Diseño Responsivo Completo",
        description: "Experiencias de usuario fluidas y perfectamente legibles optimizadas tanto para dispositivos móviles como pantallas grandes.",
        icon: Smartphone
      }
    ],
    useCasesTitle: "Nuestras soluciones web",
    useCases: [
      {
        title: "Landing Pages de Conversión",
        description: "Páginas de aterrizaje específicas para campañas de marketing digital, enfocadas en captación ágil de leads y ventas.",
        badge: "Campañas"
      },
      {
        title: "E-commerce de Alto Tráfico",
        description: "Tiendas virtuales optimizadas con pasarelas de pago integradas, gestión ágil de inventario y Checkout rápido.",
        badge: "E-commerce"
      },
      {
        title: "Sitios Corporativos Premium",
        description: "Portales de identidad institucional que reflejan la solidez, seriedad y el valor diferencial de tu marca.",
        badge: "Marca"
      }
    ],
    ctaText: "¿Quieres un sitio web que realmente genere clientes para tu empresa?"
  },
  "aplicativos-moviles": {
    title: "Aplicativos Móviles",
    subtitle: "Lleva tu negocio directo al bolsillo de tus clientes con aplicaciones móviles nativas y eficientes.",
    badge: "iOS y Android",
    icon: Smartphone,
    colorClass: "text-[#264164]",
    accentBg: "bg-[#264164]/5 border-[#264164]/10",
    badgeBg: "bg-[#264164]/10 text-[#264164]",
    bgGradient: "from-slate-50 via-indigo-50/10 to-slate-50",
    description: "Diseñamos y desarrollamos aplicaciones móviles intuitivas, fluidas y atractivas para iOS y Android. Ponemos el foco en interfaces limpias que logran una retención excepcional del usuario final. Aprovechamos las capacidades nativas del hardware (notificaciones push, cámara, GPS, almacenamiento offline) de forma optimizada.",
    
    // REEMPLAZA EL youtubeId CON EL ID DE TU VIDEO DE YOUTUBE.
    youtubeId: "dQw4w9WgXcQ",
    
    benefitsTitle: "Tu negocio en dispositivos móviles",
    benefits: [
      {
        title: "Desempeño Nativo Fluido",
        description: "Código optimizado para garantizar respuestas rápidas, transiciones suaves y consumo eficiente de batería.",
        icon: Zap
      },
      {
        title: "Funcionamiento Offline",
        description: "Capacidades de almacenamiento local de datos para que la aplicación siga operativa aun sin conexión de internet.",
        icon: Layers
      },
      {
        title: "Engagement Continuo",
        description: "Implementación estratégica de notificaciones push para mantener activos, informados e involucrados a tus usuarios.",
        icon: Bot
      }
    ],
    useCasesTitle: "Aplicaciones que desarrollamos",
    useCases: [
      {
        title: "Marketplace & Delivery Móvil (Caso Merkhanto)",
        description: "Ecosistemas integrales como Merkhanto con catálogo por cobertura postal, pagos en línea (Wompi), rastreo de pedidos y panel para proveedores.",
        badge: "Marketplace"
      },
      {
        title: "Sistemas de Fidelización",
        description: "Acumulación de puntos, cupones de descuento interactivos, membresías y ofertas dirigidas directo al usuario.",
        badge: "Clientes"
      },
      {
        title: "Sistemas de Operación Móvil",
        description: "Herramientas portátiles para que tu equipo comercial o técnico registre ventas, inventarios y reportes en campo.",
        badge: "Operativo"
      }
    ],
    ctaText: "¿Listo para crear la app móvil que conectará a tus usuarios?"
  },
  "inteligencia-artificial": {
    title: "Inteligencia Artificial",
    subtitle: "Reconocimiento de voz e imágenes y automatizaciones inteligentes adaptadas a la operación diaria de tu negocio.",
    badge: "Automatización inteligente",
    icon: Bot,
    colorClass: "text-[#264164]",
    accentBg: "bg-[#264164]/5 border-[#264164]/10",
    badgeBg: "bg-[#264164]/10 text-[#264164]",
    bgGradient: "from-slate-50 via-purple-50/20 to-slate-50",
    description: "Integramos soluciones prácticas de inteligencia artificial para resolver fricciones reales de tu negocio. Desde procesamiento avanzado de documentos hasta asistentes automáticos de voz. Hacemos que la IA sea accesible, segura y útil para tu operación diaria, logrando ahorrar cientos de horas de trabajo administrativo repetitivo.",
    
    // REEMPLAZA EL youtubeId CON EL ID DE TU VIDEO DE YOUTUBE.
    youtubeId: "dQw4w9WgXcQ",
    
    benefitsTitle: "¿Cómo la Inteligencia Artificial acelera tu negocio?",
    benefits: [
      {
        title: "Reconocimiento de Voz",
        description: "Permite a tus operarios o clientes interactuar de viva voz para transcribir datos y completar facturas complejas de forma rápida.",
        icon: Sparkles
      },
      {
        title: "Lectura de Imágenes (OCR Inteligente)",
        description: "Clasifica y procesa recibos o documentos mediante fotos, extrayendo datos clave automáticamente y registrándolos en tu sistema.",
        icon: Layers
      },
      {
        title: "Privacidad y Modelos Locales",
        description: "Análisis inteligente de información crítica utilizando modelos locales de lenguaje (LLMs) con privacidad total de datos.",
        icon: ShieldCheck
      }
    ],
    useCasesTitle: "Casos de uso creativos que implementamos",
    useCases: [
      {
        title: "Facturación por Dictado de Voz",
        description: "Dile adiós al ingreso manual. Un sistema de dictado inteligente escucha el cobro, analiza los campos y genera la factura automáticamente.",
        badge: "Voz & Datos"
      },
      {
        title: "Reconocimiento de Documentos y Facturas",
        description: "Lector OCR inteligente que escanea facturas de proveedores en PDF o fotos físicas, extrae los montos y detecta impuestos en segundos.",
        badge: "Visión"
      },
      {
        title: "Categorización Inteligente de Tickets",
        description: "Modelos que leen bandejas de soporte técnico, clasifican el problema, priorizan por criticidad y sugieren soluciones al agente.",
        badge: "Soporte"
      }
    ],
    ctaText: "¿Quieres ver cómo la IA puede optimizar y automatizar tus procesos manuales?"
  },
  "domotica-iot": {
    title: "Domótica & IoT",
    subtitle: "Conectividad física y telemetría en tiempo real unificada directamente con tus sistemas de gestión.",
    badge: "Espacios conectados",
    icon: Cpu,
    colorClass: "text-[#264164]",
    accentBg: "bg-[#264164]/5 border-[#264164]/10",
    badgeBg: "bg-[#264164]/10 text-[#264164]",
    bgGradient: "from-slate-50 via-[#457bb3]/10 to-slate-50",
    description: "Conectamos el mundo físico con el digital. Diseñamos sistemas IoT (Internet de las Cosas) que permiten monitorear variables de entorno en tiempo real (temperatura, humedad, energía) e interactuar físicamente con interruptores, cerraduras y sensores integrados a tu plataforma de software habitual.",
    
    // REEMPLAZA EL youtubeId CON EL ID DE TU VIDEO DE YOUTUBE.
    youtubeId: "dQw4w9WgXcQ",
    
    benefitsTitle: "Beneficios de un ecosistema IoT",
    benefits: [
      {
        title: "Monitoreo Ambiental Activo",
        description: "Sensores calibrados que reportan de manera continua variables críticas, generando alertas instantáneas ante cualquier anomalía física.",
        icon: Layers
      },
      {
        title: "Control a Distancia Seguro",
        description: "Encendido y apagado remoto de luces, motores o climatizadores con bitácora de auditoría histórica e inicios de sesión seguros.",
        icon: Zap
      },
      {
        title: "Sincronización OEE de Planta",
        description: "Los eventos de producción de tu maquinaria física alimentan directamente tus bases de datos para graficar la eficiencia real de planta.",
        icon: Workflow
      }
    ],
    useCasesTitle: "Especialidades IoT y automatización física",
    useCases: [
      {
        title: "Telemetría Industrial OEE",
        description: "Sensores de vibración o conteo acoplados a maquinaria industrial para medir tiempos de parada y productividad automáticamente.",
        badge: "Productividad"
      },
      {
        title: "Cadena de Frío e Inventario Inteligente",
        description: "Sensores inalámbricos de temperatura para alertas automáticas en silos de almacenamiento, garantizando la calidad del producto.",
        badge: "Monitoreo"
      },
      {
        title: "Control Automatizado de Iluminación y Clima",
        description: "Optimización del uso de energía en oficinas y plantas a través de sensores de ocupación y programación inteligente.",
        badge: "Eficiencia"
      }
    ],
    ctaText: "¿Interesado en integrar telemetría IoT y automatización en tu empresa?"
  }
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export default function ServiceDetailPage({ params }: PageProps) {
  // Unwrap parameters promise
  const { slug } = React.use(params)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const service = servicesData[slug]

  // Actualizar el título de la página dinámicamente para SEO
  useEffect(() => {
    if (service) {
      document.title = `${service.title} | M&M Tech House`
    }
  }, [service])

  // Si el servicio no existe, renderizar un estado de no encontrado elegante
  if (!service) {
    return (
      <main className="min-h-screen relative flex flex-col justify-between bg-slate-50">
        <Header />
        <div className="container mx-auto px-6 py-40 flex flex-col items-center justify-center text-center flex-grow max-w-xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-10 border border-slate-200 shadow-xl"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#264164]/5 flex items-center justify-center mb-6 mx-auto">
              <Cpu className="w-8 h-8 text-[#264164]" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-4">Servicio no encontrado</h1>
            <p className="text-slate-500 text-sm leading-relaxed mb-8">
              El servicio solicitado no existe o ha sido movido. Por favor, vuelve al inicio para ver todas nuestras especialidades.
            </p>
            <Link
              href="/#servicios"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#264164] text-white font-bold text-sm rounded-xl hover:bg-[#1f3552] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Volver a Especialidades
            </Link>
          </motion.div>
        </div>
        <Footer />
      </main>
    )
  }

  const ServiceIcon = service.icon

  return (
    <main className="min-h-screen relative bg-slate-50/50 flex flex-col justify-between">
      <Header />
      
      {/* Sección Hero de Servicio */}
      <section className={`pt-32 pb-20 md:pt-40 md:pb-28 relative overflow-hidden bg-gradient-to-b ${service.bgGradient}`}>
        {/* Soft background glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#457bb3]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#264164]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 max-w-6xl">
          {/* Breadcrumbs / Volver */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link 
              href="/#servicios" 
              className="inline-flex items-center gap-2 text-slate-500 hover:text-[#264164] transition-colors mb-8 group text-xs md:text-sm font-semibold uppercase tracking-wider"
            >
              <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1.5 transition-transform" />
              Nuestras Especialidades
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Contenido Izquierdo */}
            <div className="lg:col-span-7 flex flex-col items-start">
              {/* Badge */}
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`text-xs font-bold tracking-wider uppercase px-4 py-1.5 rounded-full border ${service.accentBg} ${service.colorClass} mb-6`}
              >
                {service.badge}
              </motion.span>

              {/* Título y Subtítulo */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight"
              >
                {service.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg md:text-xl text-slate-600 mt-6 leading-relaxed font-medium"
              >
                {service.subtitle}
              </motion.p>

              {/* Descripción Detallada */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-slate-500 text-sm md:text-base mt-6 leading-relaxed max-w-2xl"
              >
                {service.description}
              </motion.p>
            </div>

            {/* Icono de Servicio Destacado (Derecha) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="lg:col-span-5 hidden lg:flex justify-center"
            >
              <div className="w-64 h-64 rounded-3xl bg-white border border-slate-100 shadow-[0_20px_50px_rgba(38,65,100,0.06)] flex items-center justify-center relative group">
                <div className={`absolute inset-4 rounded-2xl bg-slate-50/50 flex items-center justify-center transition-transform duration-500 group-hover:scale-105`}>
                  <ServiceIcon className={`w-32 h-32 ${service.colorClass} opacity-80`} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sección del Video Demostrativo de YouTube */}
      <section className="py-16 md:py-24 bg-white relative">
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <span className="text-xs font-bold tracking-wider text-[#457bb3] uppercase bg-[#457bb3]/5 px-4 py-1.5 rounded-full border border-[#457bb3]/10">
              Demostración Interactiva
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-4 mb-4 text-slate-900 tracking-tight">
              Mira lo que podemos <span className="bg-gradient-to-r from-[#264164] to-[#457bb3] bg-clip-text text-transparent">desarrollar para ti</span>
            </h2>
            <p className="text-slate-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
              Un vistazo rápido en video a nuestras implementaciones reales y cómo interactúan los usuarios finales con la tecnología.
            </p>
          </motion.div>

          {/* Contenedor del Reproductor de Video en Aspect Ratio 16:9 con Sombra Premium */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="bg-slate-900 rounded-3xl p-2 md:p-3 shadow-[0_30px_70px_rgba(15,23,42,0.12)] border border-slate-200/50 relative overflow-hidden"
          >
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 relative">
              <video
                src={`/videos/demo-${slug}.mp4`}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover absolute inset-0"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sección de Beneficios Clave */}
      <section className="py-20 bg-slate-50/30 border-y border-slate-200/50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {service.benefitsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.benefits.map((benefit, index) => {
              const BenefitIcon = benefit.icon
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_4px_20px_rgba(15,23,42,0.015)] transition-all duration-300 hover:border-[#264164]/10 hover:shadow-[0_15px_35px_rgba(38,65,100,0.03)] hover:-translate-y-1 flex flex-col items-start"
                >
                  <div className={`w-12 h-12 rounded-xl ${service.badgeBg} flex items-center justify-center mb-6`}>
                    <BenefitIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{benefit.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{benefit.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Casos de Uso / Qué Podemos Desarrollar */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {service.useCasesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.useCases.map((useCase, index) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50/50 rounded-3xl p-8 border border-slate-200/40 relative flex flex-col justify-between"
              >
                <div>
                  <span className={`text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-md ${service.badgeBg} inline-block mb-4`}>
                    {useCase.badge}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{useCase.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{useCase.description}</p>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-200/40 flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <CheckCircle2 className={`w-4 h-4 ${service.colorClass}`} /> Implementación Llave en Mano
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección CTA Final de Contacto */}
      <section className="py-20 md:py-28 bg-[#264164] text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(69,123,179,0.2),transparent_45%)]" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#457bb3]/10 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6">
              {service.ctaText}
            </h2>
            <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Agenda una sesión estratégica rápida con nuestro equipo de ingeniería. Analizamos tu requerimiento, te proponemos la solución tecnológica adecuada y te cotizamos de forma clara y transparente.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={() => {
                  if (typeof window !== "undefined" && (window as any).gtag_report_conversion) {
                    (window as any).gtag_report_conversion();
                  }
                  setIsModalOpen(true);
                }}
                className="w-full sm:w-auto px-8 py-4 bg-white text-[#264164] font-bold text-base rounded-2xl hover:bg-slate-100 hover:scale-105 transition-all duration-300 shadow-xl shadow-[#264164]/20 flex items-center justify-center gap-2"
              >
                Mandar SOS <Send className="w-4.5 h-4.5" />
              </button>
              <a
                href="/Brochure_Servicios_MM_Tech_House.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-4 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-white font-bold text-base rounded-2xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <FileText className="w-4.5 h-4.5 text-[#68c6d7]" />
                Brochure Oficial (PDF)
              </a>
              <Link
                href="/#servicios"
                className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 hover:border-white/50 text-white font-bold text-base rounded-2xl hover:bg-white/5 transition-all duration-300 flex items-center justify-center"
              >
                Ver otros servicios
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      
      {/* Modal de Contacto Compartido */}
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  )
}
