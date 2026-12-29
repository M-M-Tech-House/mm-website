import type { Metadata } from "next"
import EliminacionDeDatosContent from "@/components/legal/EliminacionDeDatosContent"

export const metadata: Metadata = {
  title: "Eliminación de Datos de Facebook | M&M Tech House",
  description:
    "Instrucciones para solicitar la eliminación de los datos que M&M Tech House recibió de Facebook y Messenger.",
  alternates: { canonical: "https://mmtechhouse.co/privacidad-facebook/eliminacion-de-datos" },
  openGraph: {
    title: "Eliminación de Datos de Facebook | M&M Tech House",
    description:
      "Instrucciones para solicitar la eliminación de los datos que M&M Tech House recibió de Facebook y Messenger.",
    type: "website",
    locale: "es_CO",
    url: "https://mmtechhouse.co/privacidad-facebook/eliminacion-de-datos",
  },
}

export default function EliminacionDeDatosPage() {
  return <EliminacionDeDatosContent />
}