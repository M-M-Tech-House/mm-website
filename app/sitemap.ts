import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mmtechhouse.co'
  
  const routes = [
    '',
    '/encaja',
    '/mentoria',
    '/herramientas/cuenta-de-cobro',
    '/herramientas/dashboard-oee',
    '/herramientas/automatizacion-iot',
    '/herramientas/politica-sst',
    '/herramientas/politica-calidad',
    '/privacidad-facebook',
    '/privacidad-facebook/eliminacion-de-datos',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }))
}
