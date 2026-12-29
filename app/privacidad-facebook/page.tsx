import type { Metadata } from "next"
import PrivacyFacebookContent from "@/components/legal/PrivacyFacebookContent"

export const metadata: Metadata = {
  title: "Política de Privacidad de Facebook y Messenger | M&M Tech House",
  description:
    "Cómo M&M Tech House recopila, usa, protege y permite eliminar los datos recibidos de Facebook y Messenger a través de Meta Graph API.",
  alternates: { canonical: "https://mmtechhouse.co/privacidad-facebook" },
  openGraph: {
    title: "Política de Privacidad de Facebook y Messenger | M&M Tech House",
    description:
      "Cómo M&M Tech House recopila, usa, protege y permite eliminar los datos recibidos de Facebook y Messenger a través de Meta Graph API.",
    type: "website",
    locale: "es_CO",
    url: "https://mmtechhouse.co/privacidad-facebook",
  },
}

export default function PrivacyFacebookPage() {
  return <PrivacyFacebookContent />
}