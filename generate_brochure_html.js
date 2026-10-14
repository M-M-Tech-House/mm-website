const fs = require('fs');
const path = require('path');

function generateBrochureHTML() {
  const logoPath = path.join(__dirname, 'public/images/logo.png');
  let logoBase64 = '';
  if (fs.existsSync(logoPath)) {
    logoBase64 = 'data:image/png;base64,' + fs.readFileSync(logoPath).toString('base64');
  }

  const htmlContent = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Brochure Corporativo de Servicios - M&M Tech House S.A.S.</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&display=swap" rel="stylesheet">
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&display=swap');

    :root {
      --primary: #264164;
      --accent: #457bb3;
      --cyan: #2aa1bb;
      --dark: #0f172a;
      --body: #334155;
      --muted: #64748b;
      --border: #e2e8f0;
      --card-bg: #f8fafc;
      --success: #10b981;
      --highlight: #eff6ff;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Montserrat', sans-serif;
    }

    body {
      background-color: #f1f5f9;
      color: var(--body);
      line-height: 1.5;
      font-size: 9.5pt;
      -webkit-font-smoothing: antialiased;
    }

    .no-print-bar {
      background: var(--dark);
      color: white;
      padding: 12px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .no-print-bar .title-bar {
      font-weight: 700;
      font-size: 14px;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .no-print-bar .actions {
      display: flex;
      gap: 12px;
    }

    .no-print-bar a.btn-download,
    .no-print-bar button.btn-print {
      background: var(--accent);
      color: white;
      text-decoration: none;
      border: none;
      padding: 8px 16px;
      border-radius: 8px;
      font-weight: 600;
      font-size: 12.5px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: background 0.2s, transform 0.1s;
    }

    .no-print-bar a.btn-download:hover,
    .no-print-bar button.btn-print:hover {
      background: #366494;
    }

    .document-container {
      max-width: 890px;
      margin: 28px auto;
      background: white;
      border-radius: 10px;
      box-shadow: 0 12px 35px rgba(0,0,0,0.07);
    }

    .page {
      padding: 38px 48px;
      position: relative;
      background: white;
    }

    .page-break {
      page-break-after: always;
      border-bottom: 2px dashed #cbd5e1;
    }

    /* Top Branding Accent Bars */
    .header-bar-top {
      height: 5px;
      background: var(--primary);
      width: 100%;
    }

    .header-bar-accent {
      height: 2px;
      background: var(--accent);
      width: 100%;
      margin-bottom: 18px;
    }

    /* Header Content with Logo */
    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 18px;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .header-logo {
      height: 48px;
      width: auto;
      object-fit: contain;
    }

    .company-title {
      font-size: 16px;
      font-weight: 800;
      color: var(--primary);
      letter-spacing: -0.2px;
    }

    .company-subtitle {
      font-size: 8.5px;
      color: var(--muted);
      font-weight: 500;
      margin-top: 2px;
    }

    .doc-badge {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 6px 14px;
      text-align: right;
    }

    .doc-badge-type {
      font-size: 7.5px;
      font-weight: 800;
      color: var(--accent);
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }

    .doc-badge-id {
      font-size: 9.5px;
      font-weight: 800;
      color: var(--dark);
    }

    /* Running Mini Header on subsequent pages */
    .mini-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 16px;
      font-size: 8.5pt;
      color: var(--muted);
    }

    .mini-header strong {
      color: var(--primary);
      font-weight: 700;
    }

    .mini-header .section-tag {
      background: var(--card-bg);
      border: 1px solid var(--border);
      color: var(--accent);
      padding: 3px 10px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 7.5pt;
      text-transform: uppercase;
    }

    /* Hero / Cover Typography */
    .hero-eyebrow {
      text-align: center;
      margin-bottom: 8px;
    }

    .hero-eyebrow span {
      background: var(--primary);
      color: white;
      font-size: 7pt;
      font-weight: 700;
      letter-spacing: 0.8px;
      padding: 4px 12px;
      border-radius: 4px;
      text-transform: uppercase;
    }

    .main-title {
      font-size: 20pt;
      font-weight: 900;
      color: var(--primary);
      text-align: center;
      letter-spacing: -0.5px;
      line-height: 1.15;
      margin-bottom: 6px;
    }

    .main-subtitle {
      font-size: 11pt;
      font-weight: 700;
      color: var(--accent);
      text-align: center;
      margin-bottom: 12px;
    }

    .hero-description {
      font-size: 8.8pt;
      color: var(--body);
      text-align: center;
      max-width: 95%;
      margin: 0 auto 18px auto;
      line-height: 1.55;
    }

    /* Quiénes Somos Card */
    .about-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-left: 4px solid var(--primary);
      border-radius: 6px;
      padding: 14px 18px;
      margin-bottom: 18px;
    }

    .about-title {
      font-size: 10pt;
      font-weight: 800;
      color: var(--primary);
      margin-bottom: 6px;
    }

    .about-text {
      font-size: 8.4pt;
      color: var(--body);
      line-height: 1.5;
      margin-bottom: 8px;
    }

    .about-stats {
      display: flex;
      justify-content: space-between;
      border-top: 1px solid var(--border);
      padding-top: 8px;
      margin-top: 8px;
      font-size: 7.5pt;
      font-weight: 700;
      color: var(--accent);
      text-transform: uppercase;
    }

    /* Pillars 2x2 Grid */
    .section-title {
      font-size: 11pt;
      font-weight: 800;
      color: var(--primary);
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .section-desc {
      font-size: 8.2pt;
      color: var(--muted);
      margin-bottom: 12px;
    }

    .pillars-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 16px;
    }

    .pillar-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-top: 3px solid var(--accent);
      border-radius: 6px;
      padding: 10px 14px;
    }

    .pillar-card:nth-child(1), .pillar-card:nth-child(4) {
      border-top-color: var(--primary);
    }

    .pillar-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 5px;
    }

    .pillar-num {
      font-size: 9pt;
      font-weight: 800;
      color: var(--accent);
    }

    .pillar-title {
      font-size: 8.8pt;
      font-weight: 800;
      color: var(--dark);
    }

    .pillar-desc {
      font-size: 7.8pt;
      color: var(--body);
      line-height: 1.45;
    }

    /* Quick Highlight Banner */
    .banner-bar {
      background: var(--primary);
      color: white;
      border-radius: 6px;
      padding: 9px 14px;
      font-size: 7.5pt;
      line-height: 1.4;
    }

    .banner-bar strong {
      display: block;
      color: #93c5fd;
      font-size: 8pt;
      margin-bottom: 2px;
      text-transform: uppercase;
    }

    /* Service Cards (Pages 2 & 3) */
    .services-container {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 14px;
    }

    .service-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-left: 4px solid var(--primary);
      border-radius: 6px;
      padding: 12px 16px;
      page-break-inside: avoid;
    }

    .service-card-header {
      display: flex;
      align-items: baseline;
      gap: 10px;
      margin-bottom: 6px;
    }

    .service-num {
      background: var(--primary);
      color: white;
      font-size: 8pt;
      font-weight: 800;
      padding: 2px 7px;
      border-radius: 4px;
    }

    .service-name {
      font-size: 11pt;
      font-weight: 800;
      color: var(--dark);
    }

    .service-tag {
      font-size: 7.5pt;
      font-weight: 700;
      color: var(--accent);
      text-transform: uppercase;
    }

    .service-body-grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 16px;
      margin-top: 6px;
      padding-top: 6px;
      border-top: 1px solid #edf2f7;
    }

    .problem-box {
      margin-bottom: 6px;
    }

    .box-label {
      font-size: 7.8pt;
      font-weight: 800;
      color: var(--primary);
      margin-bottom: 2px;
    }

    .box-content {
      font-size: 7.6pt;
      color: var(--body);
      line-height: 1.4;
    }

    .deliverables-box ul {
      list-style: none;
      padding-left: 0;
      margin-top: 2px;
    }

    .deliverables-box li {
      font-size: 7.5pt;
      color: var(--dark);
      margin-bottom: 4px;
      display: flex;
      align-items: flex-start;
      gap: 6px;
      line-height: 1.35;
    }

    .deliverables-box li::before {
      content: "✓";
      color: var(--success);
      font-weight: 800;
      font-size: 8.5pt;
    }

    .service-footer-tech {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 8px;
      padding-top: 6px;
      border-top: 1px dashed var(--border);
      font-size: 7.2pt;
    }

    .tech-label {
      font-weight: 800;
      color: var(--muted);
      text-transform: uppercase;
    }

    .tech-items {
      font-weight: 700;
      color: var(--accent);
    }

    /* Page 4: Process Timeline */
    .process-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 8px;
      margin-bottom: 18px;
    }

    .process-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-top: 3px solid var(--accent);
      border-radius: 6px;
      padding: 8px;
      text-align: left;
    }

    .process-card:nth-child(even) {
      border-top-color: var(--primary);
    }

    .step-num {
      font-size: 7pt;
      font-weight: 800;
      color: var(--accent);
      text-transform: uppercase;
      margin-bottom: 3px;
    }

    .step-title {
      font-size: 8pt;
      font-weight: 800;
      color: var(--dark);
      margin-bottom: 4px;
      line-height: 1.25;
    }

    .step-desc {
      font-size: 6.8pt;
      color: var(--body);
      line-height: 1.35;
    }

    /* Cases Grid */
    .cases-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 18px;
    }

    .case-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-left: 3px solid var(--primary);
      border-radius: 6px;
      padding: 10px 14px;
    }

    .case-name {
      font-size: 9.5pt;
      font-weight: 800;
      color: var(--dark);
      margin-bottom: 2px;
    }

    .case-tag {
      font-size: 7pt;
      font-weight: 700;
      color: var(--accent);
      text-transform: uppercase;
      margin-bottom: 6px;
    }

    .case-desc {
      font-size: 7.4pt;
      color: var(--body);
      line-height: 1.4;
      margin-bottom: 6px;
    }

    .case-impact {
      font-size: 7.2pt;
      font-weight: 700;
      color: var(--success);
      line-height: 1.3;
    }

    /* Contact Box */
    .contact-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-left: 4px solid var(--primary);
      border-radius: 6px;
      padding: 14px 18px;
    }

    .contact-title {
      font-size: 10.5pt;
      font-weight: 800;
      color: var(--primary);
      margin-bottom: 3px;
    }

    .contact-subtitle {
      font-size: 7.8pt;
      color: var(--muted);
      margin-bottom: 12px;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .contact-col-title {
      font-size: 8pt;
      font-weight: 800;
      color: var(--primary);
      text-transform: uppercase;
      margin-bottom: 6px;
    }

    .contact-list {
      list-style: none;
      padding-left: 0;
    }

    .contact-list li {
      font-size: 7.6pt;
      margin-bottom: 4px;
      line-height: 1.4;
    }

    .contact-list li strong {
      color: var(--dark);
      font-weight: 700;
      display: inline-block;
      width: 110px;
    }

    .contact-list li a {
      color: var(--accent);
      text-decoration: none;
      font-weight: 600;
    }

    .cta-mini-card {
      background: var(--primary);
      color: white;
      border-radius: 6px;
      padding: 10px 14px;
      margin-top: 10px;
    }

    .cta-mini-card h5 {
      font-size: 8.5pt;
      font-weight: 800;
      margin-bottom: 4px;
      letter-spacing: 0.2px;
    }

    .cta-mini-card p {
      font-size: 7.2pt;
      color: #e2e8f0;
      line-height: 1.4;
    }

    /* Footer */
    .page-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 18px;
      padding-top: 10px;
      border-top: 1px solid var(--border);
      font-size: 7.5pt;
      color: var(--muted);
    }

    .footer-bar-bottom {
      height: 3px;
      background: var(--primary);
      width: 100%;
      margin-top: 6px;
    }

    @page {
      size: letter;
      margin: 12mm 14mm 14mm 14mm;
    }

    @media print {
      body {
        background: #ffffff !important;
      }
      .no-print-bar {
        display: none !important;
      }
      .document-container {
        box-shadow: none !important;
        margin: 0 !important;
        max-width: 100% !important;
        border-radius: 0 !important;
      }
      .page {
        padding: 0 !important;
        margin-bottom: 0 !important;
      }
      .page-break {
        page-break-after: always !important;
        border-bottom: none !important;
        padding-bottom: 0 !important;
      }
      .service-card, .pillar-card, .about-card, .contact-card, .case-card {
        page-break-inside: avoid !important;
        break-inside: avoid !important;
      }
    }
  </style>
</head>
<body>

  <div class="no-print-bar">
    <div class="title-bar">
      <strong>M&M TECH HOUSE S.A.S.</strong> • Dossier Corporativo de Servicios
    </div>
    <div class="actions">
      <a href="Brochure_Servicios_MM_Tech_House.pdf" download="Brochure_Servicios_MM_Tech_House.pdf" class="btn-download">
        <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Descargar PDF Corporativo
      </a>
      <button class="btn-print" onclick="window.print()">
        <svg width="15" height="15" fill="currentColor" viewBox="0 0 16 16">
          <path d="M2.5 8a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z"/>
          <path d="M5 1a2 2 0 0 0-2 2v2H2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1v1a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-1h1a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1V3a2 2 0 0 0-2-2H5zM4 3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2H4V3zm1 5a2 2 0 0 0-2 2v1H2a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v-1a2 2 0 0 0-2-2H5zm7 2v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1z"/>
        </svg>
        Imprimir / Guardar como PDF
      </button>
    </div>
  </div>

  <div class="document-container">
    
    <!-- ================= PÁGINA 1 ================= -->
    <div class="page page-break">
      <div class="header-bar-top"></div>
      <div class="header-bar-accent"></div>

      <div class="header-content">
        <div class="header-left">
          <img src="${logoBase64}" alt="M&M Tech House Logo" class="header-logo">
          <div>
            <div class="company-title">M&M TECH HOUSE S.A.S.</div>
            <div class="company-subtitle">NIT: 901363776-2 • Domicilio: Cartagena de Indias, Bolívar, Colombia</div>
            <div class="company-subtitle">Ingeniería de Software, Inteligencia Artificial & Transformación Digital</div>
          </div>
        </div>
        <div class="doc-badge">
          <div class="doc-badge-type">DOSSIER COMERCIAL</div>
          <div class="doc-badge-id">BROCHURE-CORP-2026</div>
        </div>
      </div>

      <div class="hero-eyebrow">
        <span>Soluciones Digitales de Alto Rendimiento</span>
      </div>

      <h1 class="main-title">PORTAFOLIO INTEGRAL DE SERVICIOS</h1>
      <h2 class="main-subtitle">Tecnología simple, escalable y a la medida de tu empresa</h2>

      <p class="hero-description">
        En <strong>M&M Tech House</strong> transformamos la complejidad técnica en herramientas de software transparentes, rápidas y rentables. No imponemos licencias rígidas ni plantillas genéricas: diseñamos y construimos sistemas propietarios adaptados con precisión al flujo operacional de tu organización.
      </p>

      <!-- Quiénes Somos Card -->
      <div class="about-card">
        <div class="about-title">¿QUIÉNES SOMOS & CUÁL ES NUESTRO ENFOQUE?</div>
        <p class="about-text">
          Somos una compañía colombiana de ingeniería de software con sede principal en Cartagena de Indias, especializada en desarrollo de software a medida, inteligencia artificial aplicada, aplicaciones móviles y modernización de procesos empresariales.
        </p>
        <p class="about-text">
          Nuestra filosofía es clara: <strong>"Tecnología sin dolores de cabeza"</strong>. Asumimos toda la carga de arquitectura, seguridad y despliegue para que los líderes empresariales puedan enfocarse enteramente en vender, crecer y atender a sus clientes con la tranquilidad de contar con un aliado tecnológico leal y resolutivo.
        </p>
        <div class="about-stats">
          <span>• Experiencia Técnica Senior</span>
          <span>• Entregas en Sprints Quincenales</span>
          <span>• Código 100% Propiedad del Cliente</span>
        </div>
      </div>

      <!-- 4 Pilares -->
      <div class="section-title">NUESTROS 4 PILARES DE CONFIANZA & VALOR EMPRESARIAL</div>
      <div class="section-desc">Garantías estructurales que diferencian cada uno de nuestros proyectos:</div>

      <div class="pillars-grid">
        <div class="pillar-card">
          <div class="pillar-header">
            <span class="pillar-num">01</span>
            <span class="pillar-title">Propiedad Intelectual 100% Tuya</span>
          </div>
          <div class="pillar-desc">
            El cliente es el dueño absoluto de la base de código, repositorios y accesos a servidores en la nube. Cero ataduras contractuales ni retención tecnológica.
          </div>
        </div>

        <div class="pillar-card">
          <div class="pillar-header">
            <span class="pillar-num">02</span>
            <span class="pillar-title">Presupuesto Cerrado & Transparente</span>
          </div>
          <div class="pillar-desc">
            Cotizaciones claras en pesos colombianos con alcance definido en 48 horas. Sin tarifas ocultas, sin letras pequeñas ni facturas sorpresa al final de mes.
          </div>
        </div>

        <div class="pillar-card">
          <div class="pillar-header">
            <span class="pillar-num">03</span>
            <span class="pillar-title">Ingeniería Senior sin Intermediarios</span>
          </div>
          <div class="pillar-desc">
            Trato directo con los ingenieros y arquitectos que construyen tu solución. Respuestas rápidas vía WhatsApp y canales directos sin burocracia comercial.
          </div>
        </div>

        <div class="pillar-card">
          <div class="pillar-header">
            <span class="pillar-num">04</span>
            <span class="pillar-title">Garantía Técnica & Metodología Ágil</span>
          </div>
          <div class="pillar-desc">
            Entregables funcionales cada dos semanas para que pruebes los avances reales. Garantía de estabilidad y soporte técnico continuo tras el lanzamiento.
          </div>
        </div>
      </div>

      <!-- Bottom Banner -->
      <div class="banner-bar">
        <strong>Servicios Integrales Disponibles en este Dossier:</strong>
        • Software a la Medida • Sitios Web & E-Commerce • Apps Móviles (iOS/Android) • Inteligencia Artificial • IoT & Domótica • Mentoría PoC
      </div>

      <div class="page-footer">
        <span>M&M TECH HOUSE S.A.S. • NIT: 901363776-2 • Socorro, plan 554, MZ 101 LT 3, Cartagena Bolivar • info@mmtechhouse.co</span>
        <strong>Página 1 de 4</strong>
      </div>
      <div class="footer-bar-bottom"></div>
    </div>

    <!-- ================= PÁGINA 2 ================= -->
    <div class="page page-break">
      <div class="header-bar-top"></div>
      <div class="header-bar-accent"></div>

      <div class="mini-header">
        <div><strong>M&M TECH HOUSE S.A.S.</strong> • Portafolio de Servicios Tecnológicos</div>
        <div class="section-tag">Servicios Core: Software & Apps</div>
      </div>

      <div class="section-title">SERVICIOS CORE: INGENIERÍA & DESARROLLO DIGITAL</div>
      <div class="section-desc">Soluciones diseñadas desde cero para optimizar operaciones reales, vender más y garantizar control total.</div>

      <div class="services-container">
        <!-- Servicio 01 -->
        <div class="service-card">
          <div class="service-card-header">
            <span class="service-num">01</span>
            <span class="service-name">Desarrollo de Software a la Medida</span>
            <span class="service-tag">Sistemas Únicos • Sin Licencias Rígidas • Control Total</span>
          </div>
          <div class="service-body-grid">
            <div>
              <div class="problem-box">
                <div class="box-label">¿Qué problema de negocio resuelve?</div>
                <div class="box-content">
                  Sistemas estándar inflexibles que cobran altas tarifas por usuario, procesos manuales en hojas de Excel con errores de cálculo, pérdida de trazabilidad de compras, inventarios o cobros de cartera.
                </div>
              </div>
              <div>
                <div class="box-label">Nuestra solución técnica:</div>
                <div class="box-content">
                  Construimos plataformas empresariales exclusivas diseñadas con base en el flujo real de tu equipo. Automatizamos la facturación, reportería gerencial, inventarios y cuentas por cobrar en un único panel centralizado.
                </div>
              </div>
            </div>
            <div class="deliverables-box">
              <div class="box-label">Entregables clave incluidos:</div>
              <ul>
                <li>Panel administrativo web (Backoffice) responsive y rápido.</li>
                <li>Base de datos relacional blindada (PostgreSQL) y encriptada.</li>
                <li>Módulos modulares a prueba de futuro (escalan con tu demanda).</li>
                <li>Manual de usuario y capacitación técnica a tu equipo.</li>
              </ul>
            </div>
          </div>
          <div class="service-footer-tech">
            <span class="tech-label">Tecnologías Clave:</span>
            <span class="tech-items">Node.js • TypeScript • Python • PostgreSQL • Docker • Redis • APIs REST</span>
          </div>
        </div>

        <!-- Servicio 02 -->
        <div class="service-card">
          <div class="service-card-header">
            <span class="service-num">02</span>
            <span class="service-name">Sitios Web Profesionales & E-Commerce</span>
            <span class="service-tag">Alta Conversión • Velocidad Extrema • SEO Técnico</span>
          </div>
          <div class="service-body-grid">
            <div>
              <div class="problem-box">
                <div class="box-label">¿Qué problema de negocio resuelve?</div>
                <div class="box-content">
                  Páginas web lentas que no cargan bien en celulares, carritos de compra complejos que provocan pérdidas de clientes, y baja visibilidad orgánica en los motores de búsqueda de Google.
                </div>
              </div>
              <div>
                <div class="box-label">Nuestra solución técnica:</div>
                <div class="box-content">
                  Diseñamos y desarrollamos sitios web transaccionales ultrarrápidos y tiendas en línea con pasarelas de pago colombianas e internacionales. Construidas para cautivar al usuario y maximizar la tasa de conversión comercial.
                </div>
              </div>
            </div>
            <div class="deliverables-box">
              <div class="box-label">Entregables clave incluidos:</div>
              <ul>
                <li>Tienda virtual transaccional con pasarelas (Wompi, PSE, Stripe).</li>
                <li>Diseño UI/UX de clase mundial adaptado a teléfonos móviles.</li>
                <li>Optimización técnica de velocidad (Core Web Vitals) y SEO.</li>
                <li>Integración a WhatsApp comercial y analítica de ventas.</li>
              </ul>
            </div>
          </div>
          <div class="service-footer-tech">
            <span class="tech-label">Tecnologías Clave:</span>
            <span class="tech-items">Next.js • React • Tailwind CSS • APIs de Pago • Headless CMS • Vercel/Cloud</span>
          </div>
        </div>

        <!-- Servicio 03 -->
        <div class="service-card">
          <div class="service-card-header">
            <span class="service-num">03</span>
            <span class="service-name">Aplicativos Móviles (iOS & Android)</span>
            <span class="service-tag">Experiencia Nativa • Modo Offline-First • Publicación en Stores</span>
          </div>
          <div class="service-body-grid">
            <div>
              <div class="problem-box">
                <div class="box-label">¿Qué problema de negocio resuelve?</div>
                <div class="box-content">
                  Personal en campo sin acceso a datos en tiempo real, procesos de pedidos o cobranzas en papel, y desconexión entre la fuerza de ventas externa y la sede administrativa.
                </div>
              </div>
              <div>
                <div class="box-label">Nuestra solución técnica:</div>
                <div class="box-content">
                  Creamos aplicaciones móviles robustas para Android e iOS que tus clientes y colaboradores adorarán usar. Cuentan con soporte offline para operar en zonas sin señal y sincronizar datos al recuperar internet.
                </div>
              </div>
            </div>
            <div class="deliverables-box">
              <div class="box-label">Entregables clave incluidos:</div>
              <ul>
                <li>App compilada para Google Play Store y Apple App Store.</li>
                <li>Arquitectura Offline-First con sincronización en segundo plano.</li>
                <li>Notificaciones push automáticas para ofertas o alertas.</li>
                <li>Acceso seguro con biometría (huella / FaceID).</li>
              </ul>
            </div>
          </div>
          <div class="service-footer-tech">
            <span class="tech-label">Tecnologías Clave:</span>
            <span class="tech-items">React Native • Kotlin • Swift • SQLite Local • Firebase • Cloud Functions</span>
          </div>
        </div>
      </div>

      <!-- Bottom Tech Ecosystem Box -->
      <div class="banner-bar">
        <strong>Stack Tecnológico Empresarial:</strong>
        React • Next.js • TypeScript • Node.js • Python • PostgreSQL • Docker • Redis • AWS • Linux • Google Cloud
      </div>

      <div class="page-footer">
        <span>M&M TECH HOUSE S.A.S. • NIT: 901363776-2 • Socorro, plan 554, MZ 101 LT 3, Cartagena Bolivar • info@mmtechhouse.co</span>
        <strong>Página 2 de 4</strong>
      </div>
      <div class="footer-bar-bottom"></div>
    </div>

    <!-- ================= PÁGINA 3 ================= -->
    <div class="page page-break">
      <div class="header-bar-top"></div>
      <div class="header-bar-accent"></div>

      <div class="mini-header">
        <div><strong>M&M TECH HOUSE S.A.S.</strong> • Portafolio de Servicios Tecnológicos</div>
        <div class="section-tag">Innovación, IA & Programa PoC</div>
      </div>

      <div class="section-title">INNOVACIÓN AVANZADA, AUTOMATIZACIÓN & VALIDACIÓN</div>
      <div class="section-desc">Inteligencia artificial, automatización de espacios físicos y pruebas de concepto para reducir el riesgo financiero.</div>

      <div class="services-container">
        <!-- Servicio 04 -->
        <div class="service-card">
          <div class="service-card-header">
            <span class="service-num">04</span>
            <span class="service-name">Inteligencia Artificial & Automatización</span>
            <span class="service-tag">Agentes Cognitivos • OCR Inteligente • Modelos LLM Privados</span>
          </div>
          <div class="service-body-grid">
            <div>
              <div class="problem-box">
                <div class="box-label">¿Qué problema de negocio resuelve?</div>
                <div class="box-content">
                  Horas de personal digitando facturas y documentos PDF manualmente, demoras de horas o días para responder prospectos comerciales en WhatsApp y pérdida de oportunidades de venta.
                </div>
              </div>
              <div>
                <div class="box-label">Nuestra solución técnica:</div>
                <div class="box-content">
                  Desarrollamos agentes inteligentes de IA conversacional y procesamiento de datos que atienden clientes 24/7, extraen automáticamente datos de facturas y documentos (OCR) y se integran con tu software de gestión.
                </div>
              </div>
            </div>
            <div class="deliverables-box">
              <div class="box-label">Entregables clave incluidos:</div>
              <ul>
                <li>Agentes comerciales IA para WhatsApp con memoria contextual.</li>
                <li>Lectura y extracción inteligente de datos en facturas/PDFs.</li>
                <li>Modelos de lenguaje locales o en nube con privacidad total.</li>
                <li>Tablero de control con historial de conversaciones y métricas.</li>
              </ul>
            </div>
          </div>
          <div class="service-footer-tech">
            <span class="tech-label">Tecnologías Clave:</span>
            <span class="tech-items">OpenAI • LangChain • Python • FastAPI • Modelos LLaMA / Claude • OCR Tesseract</span>
          </div>
        </div>

        <!-- Servicio 05 -->
        <div class="service-card">
          <div class="service-card-header">
            <span class="service-num">05</span>
            <span class="service-name">Domótica & Internet de las Cosas (IoT)</span>
            <span class="service-tag">Espacios Conectados • Telemetría en Tiempo Real • Sensores</span>
          </div>
          <div class="service-body-grid">
            <div>
              <div class="problem-box">
                <div class="box-label">¿Qué problema de negocio resuelve?</div>
                <div class="box-content">
                  Desconexión total entre las instalaciones físicas (bodegas, locales, oficinas) y el sistema administrativo, con consumos energéticos descontrolados o fallas mecánicas no detectadas.
                </div>
              </div>
              <div>
                <div class="box-label">Nuestra solución técnica:</div>
                <div class="box-content">
                  Automatizamos espacios físicos integrando sensores, actuadores y hardware inteligente que transmiten información en tiempo real directamente al software de gestión para encendidos automáticos, seguridad y monitoreo.
                </div>
              </div>
            </div>
            <div class="deliverables-box">
              <div class="box-label">Entregables clave incluidos:</div>
              <ul>
                <li>Control y monitoreo de accesos, iluminación y sensores.</li>
                <li>Transmisión de telemetría en tiempo real mediante MQTT.</li>
                <li>Alertas inmediatas a teléfonos móviles ante anomalías físicas.</li>
                <li>Integración nativa con el software de facturación e inventarios.</li>
              </ul>
            </div>
          </div>
          <div class="service-footer-tech">
            <span class="tech-label">Tecnologías Clave:</span>
            <span class="tech-items">Microcontroladores ESP32 • MQTT • WebSockets • Protocolos IoT • Python • AWS IoT</span>
          </div>
        </div>

        <!-- Servicio 06 -->
        <div class="service-card">
          <div class="service-card-header">
            <span class="service-num">06</span>
            <span class="service-name">Programa de Mentoría & Prueba de Concepto (PoC)</span>
            <span class="service-tag">Validación en 3 Semanas • Prototipo Funcional en Vivo • Cero Riesgo</span>
          </div>
          <div class="service-body-grid">
            <div>
              <div class="problem-box">
                <div class="box-label">¿Qué problema de negocio resuelve?</div>
                <div class="box-content">
                  El miedo legítimo de las empresas a desembolsar grandes sumas de capital en software sin saber si resolverá el problema de fondo o si el proveedor tecnológico sabrá cumplir con los plazos.
                </div>
              </div>
              <div>
                <div class="box-label">Nuestra solución técnica:</div>
                <div class="box-content">
                  Acompañamos a tu empresa durante 3 semanas para diagnosticar un cuello de botella crítico y entregamos una Prueba de Concepto (PoC) funcional y desplegada en vivo para que pruebes los resultados antes de contratar.
                </div>
              </div>
            </div>
            <div class="deliverables-box">
              <div class="box-label">Entregables clave incluidos:</div>
              <ul>
                <li>Sesión diagnóstica de arquitectura y análisis de procesos.</li>
                <li>Prototipo funcional en vivo probado con datos reales.</li>
                <li>Hoja de ruta técnica con cronograma y presupuesto cerrado.</li>
                <li>Cupo para empresas seleccionadas con garantía de satisfacción.</li>
              </ul>
            </div>
          </div>
          <div class="service-footer-tech">
            <span class="tech-label">Metodología Clave:</span>
            <span class="tech-items">Diagnóstico Ágil • Prototipado Rápido • Arquitectura Cloud • Despliegue en Vivo</span>
          </div>
        </div>
      </div>

      <!-- Security & Quality Banner -->
      <div class="about-card" style="margin-bottom: 0; padding: 10px 16px;">
        <div class="about-title" style="font-size: 8.5pt; margin-bottom: 2px;">COMPROMISO DE SEGURIDAD & ESTÁNDARES INTERNACIONALES:</div>
        <div class="about-text" style="font-size: 7.5pt; margin-bottom: 0;">
          Auditoría continua de código, encriptación de datos en reposo y en tránsito (TLS/SSL), y cumplimiento estricto de la Ley 1581 de Protección de Datos Personales.
        </div>
      </div>

      <div class="page-footer">
        <span>M&M TECH HOUSE S.A.S. • NIT: 901363776-2 • Socorro, plan 554, MZ 101 LT 3, Cartagena Bolivar • info@mmtechhouse.co</span>
        <strong>Página 3 de 4</strong>
      </div>
      <div class="footer-bar-bottom"></div>
    </div>

    <!-- ================= PÁGINA 4 ================= -->
    <div class="page">
      <div class="header-bar-top"></div>
      <div class="header-bar-accent"></div>

      <div class="mini-header">
        <div><strong>M&M TECH HOUSE S.A.S.</strong> • Portafolio de Servicios Tecnológicos</div>
        <div class="section-tag">Metodología, Casos & Contacto</div>
      </div>

      <div class="section-title">NUESTRA METODOLOGÍA DE TRABAJO EN 5 PASOS</div>
      <div class="section-desc">Un proceso probado, transparente y sin tecnicismos complejos para transformar tu idea en un producto rentable.</div>

      <!-- Process Grid -->
      <div class="process-grid">
        <div class="process-card">
          <div class="step-num">Paso 1</div>
          <div class="step-title">Café & Diagnóstico</div>
          <div class="step-desc">Charlamos de tu negocio sin tecnicismos ni palabras raras. Queremos entender tus metas.</div>
        </div>
        <div class="process-card">
          <div class="step-num">Paso 2</div>
          <div class="step-title">Hoja de Ruta 48h</div>
          <div class="step-desc">Plan visual, alcance cerrado y presupuesto transparente en 2 días hábiles sin sorpresas.</div>
        </div>
        <div class="process-card">
          <div class="step-num">Paso 3</div>
          <div class="step-title">Sprints Quincenales</div>
          <div class="step-desc">Entregamos avances funcionales cada 2 semanas para que toques y valides el software real.</div>
        </div>
        <div class="process-card">
          <div class="step-num">Paso 4</div>
          <div class="step-title">Lanzamiento & Stores</div>
          <div class="step-desc">Nos encargamos de servidores, dominios, SSL y publicación en Google Play y App Store.</div>
        </div>
        <div class="process-card">
          <div class="step-num">Paso 5</div>
          <div class="step-title">Soporte Continuo</div>
          <div class="step-desc">Estamos a un WhatsApp de distancia para acompañar el crecimiento y evolución de tu sistema.</div>
        </div>
      </div>

      <!-- Casos de Referencia -->
      <div class="section-title">CASOS DE REFERENCIA & PLATAFORMAS DESARROLLADAS</div>
      <div class="section-desc">Proyectos reales con impacto comercial directo en el mercado colombiano:</div>

      <div class="cases-grid">
        <div class="case-card">
          <div class="case-name">JotaM Autopartes</div>
          <div class="case-tag">E-Commerce & Logística Automotriz</div>
          <div class="case-desc">
            Plataforma completa de comercio electrónico especializada en repuestos con pasarela de pagos integrada, control automático de inventario multialmacén y analítica de compras.
          </div>
          <div class="case-impact">
            ✓ Resultado: Reducción del 70% en el tiempo de procesamiento manual de pedidos y aumento de ventas a nivel nacional.
          </div>
        </div>

        <div class="case-card">
          <div class="case-name">El Charco del Ingeniero & EnCaja POS</div>
          <div class="case-tag">Sistemas POS & Gestión Comercial Integral</div>
          <div class="case-desc">
            Sistema de punto de venta (POS) y control de inventarios físicos para facturación inmediata, gestión de compras a proveedores, control de caja y reportería de márgenes de utilidad en vivo.
          </div>
          <div class="case-impact">
            ✓ Resultado: Cero pérdidas por descontrol de inventario y facturación expedita en caja sin caídas de sistema.
          </div>
        </div>
      </div>

      <!-- Contact Box -->
      <div class="contact-card">
        <div class="contact-title">INFORMACIÓN CORPORATIVA & CANALES DE CONTACTO OFICIAL</div>
        <div class="contact-subtitle">Estamos listos para escuchar tu proyecto y construir la solución que impulse tu negocio.</div>

        <div class="contact-grid">
          <div>
            <div class="contact-col-title">Datos de la Compañía:</div>
            <ul class="contact-list">
              <li><strong>Razón Social:</strong> M&M TECH HOUSE S.A.S.</li>
              <li><strong>NIT:</strong> 901363776-2</li>
              <li><strong>Sede Principal:</strong> Socorro, plan 554, MZ 101 LT 3, Cartagena Bolivar</li>
              <li><strong>País de Operación:</strong> Colombia (Atención Nacional e Internacional)</li>
              <li><strong>Actividad:</strong> Ingeniería de Software & Servicios Tecnológicos</li>
            </ul>
          </div>

          <div>
            <div class="contact-col-title">Canales de Atención Directa:</div>
            <ul class="contact-list">
              <li><strong>Correo Oficial:</strong> <a href="mailto:info@mmtechhouse.co">info@mmtechhouse.co</a></li>
              <li><strong>Sitio Web:</strong> <a href="https://mmtechhouse.co" target="_blank">mmtechhouse.co</a></li>
              <li><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/company/111298213/" target="_blank">linkedin.com/company/111298213</a></li>
              <li><strong>GitHub Oficial:</strong> <a href="https://github.com/M-M-Tech-House" target="_blank">github.com/M-M-Tech-House</a></li>
            </ul>

            <div class="cta-mini-card">
              <h5>¿TIENES UN PROYECTO O UNA IDEA EN MENTE?</h5>
              <p>Agenda hoy una sesión diagnóstica gratuita de 30 minutos con nuestros arquitectos y recibe tu plan técnico y presupuesto en 48 horas.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="page-footer">
        <span>M&M TECH HOUSE S.A.S. • NIT: 901363776-2 • Socorro, plan 554, MZ 101 LT 3, Cartagena Bolivar • info@mmtechhouse.co</span>
        <strong>Página 4 de 4</strong>
      </div>
      <div class="footer-bar-bottom"></div>
    </div>

  </div>

</body>
</html>
`;

  const outRoot = path.join(__dirname, 'Brochure_Servicios_MM_Tech_House.html');
  const outPublic = path.join(__dirname, 'public/Brochure_Servicios_MM_Tech_House.html');

  fs.writeFileSync(outRoot, htmlContent, 'utf8');
  fs.writeFileSync(outPublic, htmlContent, 'utf8');

  console.log('HTML generado exitosamente en:');
  console.log(`- ${outRoot}`);
  console.log(`- ${outPublic}`);
}

generateBrochureHTML();
