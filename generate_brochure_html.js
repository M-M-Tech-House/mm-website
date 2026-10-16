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
      line-height: 1.6;
      font-size: 10pt;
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
      padding: 8px 18px;
      border-radius: 8px;
      font-weight: 600;
      font-size: 13px;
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
      padding: 42px 50px;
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
      margin-bottom: 20px;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .header-logo {
      height: 52px;
      width: auto;
      object-fit: contain;
    }

    .company-title {
      font-size: 17px;
      font-weight: 800;
      color: var(--primary);
      letter-spacing: -0.2px;
    }

    .company-subtitle {
      font-size: 9.5px;
      color: var(--muted);
      font-weight: 500;
      margin-top: 2px;
    }

    .doc-badge {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 7px 16px;
      text-align: right;
    }

    .doc-badge-type {
      font-size: 8px;
      font-weight: 800;
      color: var(--accent);
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }

    .doc-badge-id {
      font-size: 10.5px;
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
      margin-bottom: 18px;
      font-size: 9pt;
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
      padding: 3px 12px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 8pt;
      text-transform: uppercase;
    }

    /* Hero / Cover Typography */
    .hero-eyebrow {
      text-align: center;
      margin-bottom: 10px;
    }

    .hero-eyebrow span {
      background: var(--primary);
      color: white;
      font-size: 8pt;
      font-weight: 700;
      letter-spacing: 0.8px;
      padding: 4px 14px;
      border-radius: 4px;
      text-transform: uppercase;
    }

    .main-title {
      font-size: 21pt;
      font-weight: 900;
      color: var(--primary);
      text-align: center;
      letter-spacing: -0.5px;
      line-height: 1.15;
      margin-bottom: 8px;
    }

    .main-subtitle {
      font-size: 12pt;
      font-weight: 700;
      color: var(--accent);
      text-align: center;
      margin-bottom: 14px;
    }

    .hero-description {
      font-size: 9.5pt;
      color: var(--body);
      text-align: center;
      max-width: 95%;
      margin: 0 auto 20px auto;
      line-height: 1.6;
    }

    /* Quiénes Somos Card */
    .about-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-left: 4px solid var(--primary);
      border-radius: 6px;
      padding: 16px 20px;
      margin-bottom: 20px;
    }

    .about-title {
      font-size: 11pt;
      font-weight: 800;
      color: var(--primary);
      margin-bottom: 8px;
    }

    .about-text {
      font-size: 9.2pt;
      color: var(--body);
      line-height: 1.6;
      margin-bottom: 10px;
    }

    .about-stats {
      display: flex;
      justify-content: space-between;
      border-top: 1px solid var(--border);
      padding-top: 10px;
      margin-top: 10px;
      font-size: 8.2pt;
      font-weight: 700;
      color: var(--accent);
      text-transform: uppercase;
    }

    /* Pillars 2x2 Grid */
    .section-title {
      font-size: 12pt;
      font-weight: 800;
      color: var(--primary);
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .section-desc {
      font-size: 9pt;
      color: var(--muted);
      margin-bottom: 14px;
    }

    .pillars-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      margin-bottom: 18px;
    }

    .pillar-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-top: 3px solid var(--accent);
      border-radius: 6px;
      padding: 12px 16px;
    }

    .pillar-card:nth-child(1), .pillar-card:nth-child(4) {
      border-top-color: var(--primary);
    }

    .pillar-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 6px;
    }

    .pillar-num {
      font-size: 10pt;
      font-weight: 800;
      color: var(--accent);
    }

    .pillar-title {
      font-size: 9.5pt;
      font-weight: 800;
      color: var(--dark);
    }

    .pillar-desc {
      font-size: 8.8pt;
      color: var(--body);
      line-height: 1.5;
    }

    /* Quick Highlight Banner */
    .banner-bar {
      background: var(--primary);
      color: white;
      border-radius: 6px;
      padding: 11px 16px;
      font-size: 8.5pt;
      line-height: 1.5;
    }

    .banner-bar strong {
      display: block;
      color: #93c5fd;
      font-size: 9pt;
      margin-bottom: 3px;
      text-transform: uppercase;
    }

    /* Service Cards (Pages 2 & 3) */
    .services-container {
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin-bottom: 16px;
    }

    .service-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-left: 4px solid var(--primary);
      border-radius: 6px;
      padding: 14px 18px;
      page-break-inside: avoid;
    }

    .service-card-header {
      display: flex;
      align-items: baseline;
      gap: 10px;
      margin-bottom: 8px;
      flex-wrap: wrap;
    }

    .service-num {
      background: var(--primary);
      color: white;
      font-size: 8.5pt;
      font-weight: 800;
      padding: 3px 8px;
      border-radius: 4px;
    }

    .service-name {
      font-size: 12pt;
      font-weight: 800;
      color: var(--dark);
    }

    .service-tag {
      font-size: 8pt;
      font-weight: 700;
      color: var(--accent);
      text-transform: uppercase;
    }

    .service-body-grid {
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: 18px;
      margin-top: 8px;
      padding-top: 8px;
      border-top: 1px solid #edf2f7;
    }

    .box-label {
      font-size: 8.8pt;
      font-weight: 800;
      color: var(--primary);
      margin-bottom: 4px;
    }

    .box-content {
      font-size: 8.8pt;
      color: var(--body);
      line-height: 1.55;
    }

    .deliverables-box ul {
      list-style: none;
      padding-left: 0;
      margin-top: 4px;
    }

    .deliverables-box li {
      font-size: 8.6pt;
      color: var(--dark);
      margin-bottom: 6px;
      display: flex;
      align-items: flex-start;
      gap: 6px;
      line-height: 1.45;
    }

    .deliverables-box li::before {
      content: "✓";
      color: var(--success);
      font-weight: 800;
      font-size: 9pt;
    }

    .service-footer-tech {
      display: flex;
      align-items: baseline;
      gap: 8px;
      margin-top: 10px;
      padding-top: 8px;
      border-top: 1px dashed var(--border);
      font-size: 8.2pt;
      flex-wrap: wrap;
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

    /* Page 4: Process Grid (Spacious 2-row layout) */
    .process-row-1 {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin-bottom: 10px;
    }

    .process-row-2 {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      margin-bottom: 18px;
    }

    .process-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-top: 3px solid var(--accent);
      border-radius: 6px;
      padding: 10px 12px;
      text-align: left;
    }

    .process-card:nth-child(even) {
      border-top-color: var(--primary);
    }

    .step-num {
      font-size: 7.8pt;
      font-weight: 800;
      color: var(--accent);
      text-transform: uppercase;
      margin-bottom: 3px;
    }

    .step-title {
      font-size: 9pt;
      font-weight: 800;
      color: var(--dark);
      margin-bottom: 5px;
      line-height: 1.3;
    }

    .step-desc {
      font-size: 8.2pt;
      color: var(--body);
      line-height: 1.45;
    }

    /* Cases Grid */
    .cases-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-bottom: 16px;
    }

    .case-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-left: 3.5px solid var(--primary);
      border-radius: 6px;
      padding: 12px 16px;
    }

    .case-name {
      font-size: 10.5pt;
      font-weight: 800;
      color: var(--dark);
      margin-bottom: 2px;
    }

    .case-tag {
      font-size: 7.8pt;
      font-weight: 700;
      color: var(--accent);
      text-transform: uppercase;
      margin-bottom: 6px;
    }

    .case-desc {
      font-size: 8.4pt;
      color: var(--body);
      line-height: 1.5;
      margin-bottom: 8px;
    }

    .case-impact {
      font-size: 8.2pt;
      font-weight: 700;
      color: var(--success);
      line-height: 1.4;
    }

    /* Contact Box */
    .contact-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-left: 4px solid var(--primary);
      border-radius: 6px;
      padding: 16px 20px;
    }

    .contact-title {
      font-size: 11.5pt;
      font-weight: 800;
      color: var(--primary);
      margin-bottom: 4px;
    }

    .contact-subtitle {
      font-size: 8.5pt;
      color: var(--muted);
      margin-bottom: 14px;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1.05fr 1fr;
      gap: 18px;
    }

    .contact-col-title {
      font-size: 8.8pt;
      font-weight: 800;
      color: var(--primary);
      text-transform: uppercase;
      margin-bottom: 8px;
    }

    .contact-list {
      list-style: none;
      padding-left: 0;
    }

    .contact-list li {
      font-size: 8.4pt;
      margin-bottom: 5px;
      line-height: 1.45;
    }

    .contact-list li strong {
      color: var(--dark);
      font-weight: 700;
      display: inline-block;
      width: 115px;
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
      padding: 14px 18px;
      margin-top: 12px;
    }

    .cta-mini-card h5 {
      font-size: 9pt;
      font-weight: 800;
      margin-bottom: 6px;
      letter-spacing: 0.2px;
    }

    .cta-mini-card p {
      font-size: 8.2pt;
      color: #e2e8f0;
      line-height: 1.45;
    }

    /* Footer */
    .page-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 20px;
      padding-top: 10px;
      border-top: 1px solid var(--border);
      font-size: 8pt;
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
        En <strong>M&M Tech House</strong> transformamos la complejidad técnica en herramientas de software transparentes, rápidas y rentables. Diseñamos y construimos sistemas propietarios adaptados con precisión al flujo operacional de tu organización, sin licencias rígidas ni ataduras tecnológicas.
      </p>

      <!-- Quiénes Somos Card -->
      <div class="about-card">
        <div class="about-title">¿QUIÉNES SOMOS & CUÁL ES NUESTRO ENFOQUE?</div>
        <p class="about-text">
          Somos una compañía colombiana de ingeniería de software con sede principal en Cartagena de Indias, especializada en desarrollo de software a medida, inteligencia artificial aplicada, aplicaciones móviles y modernización de procesos empresariales.
        </p>
        <p class="about-text">
          Nuestra filosofía es <strong>"Tecnología sin dolores de cabeza"</strong>. Asumimos toda la carga de arquitectura, seguridad y despliegue para que los líderes empresariales puedan enfocarse enteramente en vender, crecer y atender a sus clientes con la tranquilidad de contar con un aliado tecnológico senior y resolutivo.
        </p>
        <div class="about-stats">
          <span>• Código 100% Propiedad del Cliente</span>
          <span>• Sprints Quincenales Funcionales</span>
          <span>• Soporte Técnico Directo</span>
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
            El cliente es el propietario absoluto del código fuente, repositorios y accesos a servidores cloud. Cero ataduras contractuales ni retención tecnológica.
          </div>
        </div>

        <div class="pillar-card">
          <div class="pillar-header">
            <span class="pillar-num">02</span>
            <span class="pillar-title">Presupuesto Cerrado & Transparente</span>
          </div>
          <div class="pillar-desc">
            Cotizaciones claras en pesos colombianos con alcance definido en 48 horas. Sin tarifas ocultas, sin letras pequeñas ni sorpresas al final del mes.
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
            Entregables funcionales cada dos semanas para validar avances reales. Garantía de estabilidad operativa y soporte continuo tras el lanzamiento.
          </div>
        </div>
      </div>

      <!-- Bottom Banner -->
      <div class="banner-bar">
        <strong>Servicios Integrales Disponibles en este Dossier:</strong>
        • Software a la Medida • Web & E-Commerce • Apps Móviles • Inteligencia Artificial • IoT & Domótica • Mentoría PoC
      </div>

      <div class="page-footer">
        <span>M&M TECH HOUSE S.A.S. • NIT: 901363776-2 • Cartagena, Colombia • info@mmtechhouse.co</span>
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
              <div class="box-label">Propuesta de Valor & Solución:</div>
              <div class="box-content">
                Construimos plataformas empresariales exclusivas (ERP, CRM, sistemas de gestión comercial) adaptadas al flujo exacto de tu equipo. Automatizamos facturación, inventarios Kardex y cartera en un único panel centralizado, eliminando las hojas de cálculo y los sistemas rígidos.
              </div>
            </div>
            <div class="deliverables-box">
              <div class="box-label">Entregables Clave Incluidos:</div>
              <ul>
                <li>Panel administrativo web responsive.</li>
                <li>Base de datos PostgreSQL encriptada.</li>
                <li>Módulos escalables a prueba de futuro.</li>
                <li>Capacitación técnica y manual de uso.</li>
              </ul>
            </div>
          </div>
          <div class="service-footer-tech">
            <span class="tech-label">Tecnologías:</span>
            <span class="tech-items">TypeScript • Node.js • Python • PostgreSQL • Docker • Redis • APIs REST</span>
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
              <div class="box-label">Propuesta de Valor & Solución:</div>
              <div class="box-content">
                Diseñamos y desarrollamos tiendas en línea transaccionales ultrarrápidas y portales web de estándar internacional. Integramos pasarelas de pago colombianas e internacionales, optimización para motores de búsqueda (SEO) y diseño responsive para cautivar y convertir visitas en clientes.
              </div>
            </div>
            <div class="deliverables-box">
              <div class="box-label">Entregables Clave Incluidos:</div>
              <ul>
                <li>Tienda virtual con pasarelas (Wompi/PSE).</li>
                <li>Diseño UI/UX optimizado para móviles.</li>
                <li>Velocidad extrema y SEO técnico en Google.</li>
                <li>Enlace a WhatsApp comercial y analítica.</li>
              </ul>
            </div>
          </div>
          <div class="service-footer-tech">
            <span class="tech-label">Tecnologías:</span>
            <span class="tech-items">Next.js • React • Tailwind CSS • APIs de Pago • Headless CMS • Cloud</span>
          </div>
        </div>

        <!-- Servicio 03 -->
        <div class="service-card">
          <div class="service-card-header">
            <span class="service-num">03</span>
            <span class="service-name">Aplicativos Móviles (iOS & Android)</span>
            <span class="service-tag">Experiencia Nativa • Modo Offline-First • Stores</span>
          </div>
          <div class="service-body-grid">
            <div>
              <div class="box-label">Propuesta de Valor & Solución:</div>
              <div class="box-content">
                Creamos aplicaciones móviles fluidas para clientes finales y herramientas operativas para personal en campo. Cuentan con soporte Offline-First para registrar ventas o datos sin señal y sincronizar automáticamente con el servidor central al recuperar conexión a internet.
              </div>
            </div>
            <div class="deliverables-box">
              <div class="box-label">Entregables Clave Incluidos:</div>
              <ul>
                <li>App compilada para Google Play y App Store.</li>
                <li>Modo Offline-First con sincronización.</li>
                <li>Notificaciones push automáticas de ventas.</li>
                <li>Autenticación biométrica segura (FaceID).</li>
              </ul>
            </div>
          </div>
          <div class="service-footer-tech">
            <span class="tech-label">Tecnologías:</span>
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
        <span>M&M TECH HOUSE S.A.S. • NIT: 901363776-2 • Cartagena, Colombia • info@mmtechhouse.co</span>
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
      <div class="section-desc">Inteligencia artificial, espacios conectados y pruebas de concepto para reducir el riesgo financiero.</div>

      <div class="services-container">
        <!-- Servicio 04 -->
        <div class="service-card">
          <div class="service-card-header">
            <span class="service-num">04</span>
            <span class="service-name">Inteligencia Artificial & Automatización</span>
            <span class="service-tag">Agentes Cognitivos • OCR Inteligente • LLMs Privados</span>
          </div>
          <div class="service-body-grid">
            <div>
              <div class="box-label">Propuesta de Valor & Solución:</div>
              <div class="box-content">
                Desarrollamos agentes inteligentes de IA conversacional para WhatsApp que atienden consultas comerciales y pedidos 24/7 con memoria contextual. Implementamos lectura automatizada de facturas y documentos (OCR inteligente) para alimentar tu software sin digitación manual.
              </div>
            </div>
            <div class="deliverables-box">
              <div class="box-label">Entregables Clave Incluidos:</div>
              <ul>
                <li>Agentes comerciales IA para WhatsApp 24/7.</li>
                <li>Extracción inteligente de facturas (OCR).</li>
                <li>Modelos LLM con total privacidad de datos.</li>
                <li>Panel gerencial de historial y métricas.</li>
              </ul>
            </div>
          </div>
          <div class="service-footer-tech">
            <span class="tech-label">Tecnologías:</span>
            <span class="tech-items">OpenAI API • LangChain • Python • FastAPI • Modelos LLaMA / Claude • OCR</span>
          </div>
        </div>

        <!-- Servicio 05 -->
        <div class="service-card">
          <div class="service-card-header">
            <span class="service-num">05</span>
            <span class="service-name">Domótica & Internet de las Cosas (IoT)</span>
            <span class="service-tag">Espacios Conectados • Telemetría en Tiempo Real</span>
          </div>
          <div class="service-body-grid">
            <div>
              <div class="box-label">Propuesta de Valor & Solución:</div>
              <div class="box-content">
                Automatizamos instalaciones físicas (bodegas, plantas, oficinas) conectando sensores, actuadores y hardware inteligente que transmiten telemetría en tiempo real a tu software de gestión para encendidos inteligentes, monitoreo de maquinaria y alertas de seguridad.
              </div>
            </div>
            <div class="deliverables-box">
              <div class="box-label">Entregables Clave Incluidos:</div>
              <ul>
                <li>Monitoreo de accesos, luces y sensores.</li>
                <li>Telemetría en tiempo real mediante MQTT.</li>
                <li>Alertas inmediatas al celular ante fallas.</li>
                <li>Conexión nativa con inventarios y ERP.</li>
              </ul>
            </div>
          </div>
          <div class="service-footer-tech">
            <span class="tech-label">Tecnologías:</span>
            <span class="tech-items">Microcontroladores ESP32 • MQTT • WebSockets • Protocolos IoT • Python • AWS IoT</span>
          </div>
        </div>

        <!-- Servicio 06 -->
        <div class="service-card">
          <div class="service-card-header">
            <span class="service-num">06</span>
            <span class="service-name">Programa de Mentoría & Prueba de Concepto (PoC)</span>
            <span class="service-tag">Validación en 3 Semanas • Prototipo en Vivo • Cero Riesgo</span>
          </div>
          <div class="service-body-grid">
            <div>
              <div class="box-label">Propuesta de Valor & Solución:</div>
              <div class="box-content">
                Acompañamos a tu empresa durante 3 semanas para diagnosticar un cuello de botella crítico y entregamos una Prueba de Concepto (PoC) funcional y desplegada en vivo. De esta forma pruebas la solución con datos reales antes de comprometer grandes inversiones en desarrollo.
              </div>
            </div>
            <div class="deliverables-box">
              <div class="box-label">Entregables Clave Incluidos:</div>
              <ul>
                <li>Diagnóstico ágil de arquitectura y procesos.</li>
                <li>Prototipo funcional probado con datos reales.</li>
                <li>Hoja de ruta con cotización cerrada.</li>
                <li>Cupos seleccionados con garantía total.</li>
              </ul>
            </div>
          </div>
          <div class="service-footer-tech">
            <span class="tech-label">Metodología:</span>
            <span class="tech-items">Diagnóstico Ágil • Prototipado Rápido • Arquitectura Cloud • Despliegue en Vivo</span>
          </div>
        </div>
      </div>

      <!-- Security & Quality Banner -->
      <div class="about-card" style="margin-bottom: 0; padding: 14px 20px;">
        <div class="about-title" style="font-size: 9.5pt; margin-bottom: 4px;">COMPROMISO DE SEGURIDAD & ESTÁNDARES INTERNACIONALES:</div>
        <div class="about-text" style="font-size: 8.5pt; margin-bottom: 0;">
          Auditoría continua de código, cifrado TLS/SSL en tránsito y reposo, y cumplimiento de la Ley 1581 de Protección de Datos.
        </div>
      </div>

      <div class="page-footer">
        <span>M&M TECH HOUSE S.A.S. • NIT: 901363776-2 • Cartagena, Colombia • info@mmtechhouse.co</span>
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
      <div class="section-desc">Un proceso probado, transparente y sin tecnicismos complejos para transformar tu idea en software rentable.</div>

      <!-- Process Rows (Spacious) -->
      <div class="process-row-1">
        <div class="process-card">
          <div class="step-num">Paso 01</div>
          <div class="step-title">Café & Diagnóstico</div>
          <div class="step-desc">Charlamos de tu negocio sin tecnicismos ni palabras raras. Queremos entender tus metas.</div>
        </div>
        <div class="process-card">
          <div class="step-num">Paso 02</div>
          <div class="step-title">Hoja de Ruta 48h</div>
          <div class="step-desc">Plan visual, alcance cerrado y presupuesto transparente en 2 días hábiles sin sorpresas.</div>
        </div>
        <div class="process-card">
          <div class="step-num">Paso 03</div>
          <div class="step-title">Sprints Quincenales</div>
          <div class="step-desc">Entregamos avances funcionales cada 2 semanas para que toques y valides software real.</div>
        </div>
      </div>

      <div class="process-row-2">
        <div class="process-card">
          <div class="step-num">Paso 04</div>
          <div class="step-title">Despliegue con un Clic & Publicación en Stores</div>
          <div class="step-desc">Nos encargamos de toda la infraestructura técnica: servidores en la nube, dominios, certificados SSL y publicación en Google Play y Apple App Store.</div>
        </div>
        <div class="process-card">
          <div class="step-num">Paso 05</div>
          <div class="step-title">Soporte Continuo & Evolución Tecnológica</div>
          <div class="step-desc">No desaparecemos tras la entrega. Estamos a la distancia de un mensaje de WhatsApp para resolver cualquier duda, ajuste o mejora que requieras.</div>
        </div>
      </div>

      <!-- Casos de Referencia -->
      <div class="section-title">CASOS DE REFERENCIA & PLATAFORMAS EN PRODUCCIÓN</div>
      <div class="section-desc">Proyectos reales con impacto comercial directo en el mercado colombiano:</div>

      <div class="cases-grid">
        <div class="case-card">
          <div class="case-name">Merkhanto</div>
          <div class="case-tag">Marketplace & Apps Móviles</div>
          <div class="case-desc">
            Ecosistema multivendedor con apps nativas Android e iOS, panel administrativo en tiempo real, pagos Wompi y sistema de cobertura por zonas postales.
          </div>
          <div class="case-impact">
            ✓ Resultado: Cobertura nacional y cobro 100% automático.
          </div>
        </div>

        <div class="case-card">
          <div class="case-name">JotaM Autopartes</div>
          <div class="case-tag">E-Commerce & Logística</div>
          <div class="case-desc">
            Plataforma de comercio electrónico para repuestos con pasarela de pagos integrada, control automático de inventario multialmacén y analítica de compras.
          </div>
          <div class="case-impact">
            ✓ Resultado: -70% en tiempo de despacho y ventas 24/7.
          </div>
        </div>

        <div class="case-card">
          <div class="case-name">El Charco & EnCaja</div>
          <div class="case-tag">Sistemas POS & Gestión Comercial</div>
          <div class="case-desc">
            Sistema de punto de venta y control de inventarios físicos para facturación inmediata, compras a proveedores y reportería de márgenes en vivo.
          </div>
          <div class="case-impact">
            ✓ Resultado: Cero pérdidas de stock y caja continua.
          </div>
        </div>
      </div>

      <!-- Contact Box -->
      <div class="contact-card">
        <div class="contact-title">INFORMACIÓN CORPORATIVA & CONTACTO OFICIAL</div>
        <div class="contact-subtitle">Estamos listos para escuchar tu proyecto y construir la solución que impulse tu negocio.</div>

        <div class="contact-grid">
          <div>
            <div class="contact-col-title">Datos de la Compañía:</div>
            <ul class="contact-list">
              <li><strong>Razón Social:</strong> M&M TECH HOUSE S.A.S.</li>
              <li><strong>NIT:</strong> 901363776-2</li>
              <li><strong>Sede Principal:</strong> Socorro, plan 554, MZ 101 LT 3</li>
              <li><strong>Ciudad:</strong> Cartagena de Indias, Bolívar</li>
              <li><strong>Cobertura:</strong> Nacional e Internacional</li>
              <li><strong>Actividad:</strong> Ingeniería de Software & TI</li>
            </ul>
          </div>

          <div>
            <div class="contact-col-title">Canales de Atención Directa:</div>
            <ul class="contact-list">
              <li><strong>Correo:</strong> <a href="mailto:info@mmtechhouse.co">info@mmtechhouse.co</a></li>
              <li><strong>Sitio Web:</strong> <a href="https://mmtechhouse.co" target="_blank">mmtechhouse.co</a></li>
              <li><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/company/111298213/" target="_blank">linkedin.com/company/111298213</a></li>
              <li><strong>GitHub:</strong> <a href="https://github.com/M-M-Tech-House" target="_blank">github.com/M-M-Tech-House</a></li>
            </ul>

            <div class="cta-mini-card">
              <h5>¿TIENES UN PROYECTO O UNA IDEA EN MENTE?</h5>
              <p>Agenda tu sesión diagnóstica gratuita de 30 min con nuestros ingenieros y recibe tu cotización cerrada en 48 horas.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="page-footer">
        <span>M&M TECH HOUSE S.A.S. • NIT: 901363776-2 • Cartagena, Colombia • info@mmtechhouse.co</span>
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

  console.log('Brochure HTML generado sin solapamientos en:');
  console.log(`- ${outRoot}`);
  console.log(`- ${outPublic}`);
}

generateBrochureHTML();
