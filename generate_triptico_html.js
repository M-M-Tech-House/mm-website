const fs = require('fs');
const path = require('path');

/**
 * GENERADOR DE BROCHURE TRÍPTICO INTERACTIVO & IMPRIMIBLE (HTML)
 * M&M TECH HOUSE S.A.S.
 * 
 * Slogan: "Tecnología simple y a tu medida"
 * Formato: Tríptico de 3 Paneles (A4 Horizontal - 297 mm x 210 mm)
 * 
 * Inspirado en:
 * 1. Layout con cortes diagonales, marcos romboidales y sellos de oferta
 * 2. Banner de marca M&M (Lema, bloques modulares y 5 insignias de servicio)
 * 3. Carrusel institucional (Paleta Azul Marino + Verde Lima, fotos humanas y soluciones reales)
 */
function generateTripticoHTML() {
  const logoPath = path.join(__dirname, 'public/images/logo.png');
  const personPath = path.join(__dirname, 'public/images/brochure-cover-person.jpg');
  const laptopPath = path.join(__dirname, 'public/images/brochure-laptop-dash.jpg');

  let logoBase64 = '';
  if (fs.existsSync(logoPath)) {
    logoBase64 = 'data:image/png;base64,' + fs.readFileSync(logoPath).toString('base64');
  }

  let personBase64 = '';
  if (fs.existsSync(personPath)) {
    personBase64 = 'data:image/jpeg;base64,' + fs.readFileSync(personPath).toString('base64');
  }

  let laptopBase64 = '';
  if (fs.existsSync(laptopPath)) {
    laptopBase64 = 'data:image/jpeg;base64,' + fs.readFileSync(laptopPath).toString('base64');
  }

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Brochure Tríptico Comercial Oficial • M&M Tech House</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&display=swap" rel="stylesheet">
  <style>
    :root {
      --navy: #1e3a8a;
      --navy-dark: #0f172a;
      --tech-blue: #2563eb;
      --lime: #9cc73d;
      --lime-bright: #a3e635;
      --lime-dark: #65a30d;
      --lime-soft: #f4fce3;
      --ice-bg: #f0f7ff;
      --card-border: #dbeafe;
      --dark: #0f172a;
      --body: #334155;
      --muted: #64748b;
      --white: #ffffff;
      --gold: #f59e0b;
      --red: #ef4444;
      --red-bg: #fef2f2;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Montserrat', sans-serif;
      background: #090d16;
      color: var(--body);
      line-height: 1.35;
      padding: 24px;
      -webkit-font-smoothing: antialiased;
    }

    /* Top control bar */
    .controls {
      max-width: 1240px;
      margin: 0 auto 24px auto;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 16px 24px;
      background: #111827;
      border: 1px solid #1f2937;
      border-radius: 16px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }

    .controls-left {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .controls-left img {
      height: 44px;
      object-fit: contain;
    }

    .controls h1 {
      color: white;
      font-size: 13pt;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .controls h1 span {
      background: var(--lime);
      color: var(--navy-dark);
      font-size: 7.5pt;
      padding: 2px 8px;
      border-radius: 6px;
      font-weight: 900;
    }

    .controls-desc {
      color: #9ca3af;
      font-size: 8.5pt;
      margin-top: 3px;
    }

    .btn-group {
      display: flex;
      gap: 10px;
    }

    .btn {
      padding: 9px 18px;
      border-radius: 10px;
      font-size: 8.5pt;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      text-decoration: none;
      transition: all 0.2s ease;
    }

    .btn-primary {
      background: var(--lime);
      color: var(--navy-dark);
      border: 1px solid transparent;
      box-shadow: 0 4px 12px rgba(156, 199, 61, 0.35);
    }

    .btn-primary:hover {
      background: var(--lime-bright);
      transform: translateY(-1px);
    }

    .btn-outline {
      background: transparent;
      color: white;
      border: 1px solid #374151;
    }

    .btn-outline:hover {
      background: #1f2937;
    }

    /* Trifold sheet container */
    .sheet-wrapper {
      max-width: 1240px;
      margin: 0 auto 36px auto;
    }

    .sheet-title {
      color: #e5e7eb;
      font-size: 11pt;
      font-weight: 700;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .sheet-title span {
      background: var(--navy);
      border: 1px solid var(--tech-blue);
      color: var(--lime-bright);
      font-size: 8pt;
      padding: 3px 10px;
      border-radius: 6px;
      font-weight: 800;
    }

    /* A4 Landscape Sheet (297mm x 210mm) */
    .sheet {
      width: 100%;
      aspect-ratio: 297 / 210;
      background: #fdfeff;
      border-radius: 14px;
      box-shadow: 0 25px 60px rgba(0,0,0,0.6);
      position: relative;
      display: grid;
      grid-template-columns: 32.66% 33.67% 33.67%; /* 97mm - 100mm - 100mm */
      overflow: hidden;
      border: 1px solid #1f2937;
    }

    /* Bottom accent stripes */
    .sheet::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, var(--navy) 0%, var(--lime) 100%);
      z-index: 30;
    }

    /* Fold Guide Shadows */
    .panel {
      padding: 20px 18px 24px 18px;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      height: 100%;
      overflow: hidden;
    }

    .panel:not(:last-child)::after {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      right: 0;
      width: 1px;
      background: repeating-linear-gradient(to bottom, #cbd5e1, #cbd5e1 4px, transparent 4px, transparent 8px);
      box-shadow: 2px 0 6px rgba(0,0,0,0.06);
      z-index: 10;
    }

    /* Angled Geometric Cuts (from Brochure Reference 1) */
    .cover-diagonal-bg {
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      height: 105px;
      background: linear-gradient(135deg, var(--navy) 0%, #172554 100%);
      clip-path: polygon(0 0, 100% 0, 100% 65%, 0 100%);
      z-index: 1;
    }

    .cover-diagonal-stripe {
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      height: 110px;
      background: var(--lime);
      clip-path: polygon(0 98%, 100% 63%, 100% 68%, 0 103%);
      z-index: 2;
    }

    .cover-content {
      position: relative;
      z-index: 5;
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    /* Typography */
    .panel-title {
      font-size: 13pt;
      font-weight: 900;
      color: var(--navy);
      margin-bottom: 3px;
      line-height: 1.2;
    }

    .panel-subtitle {
      font-size: 8pt;
      font-weight: 700;
      color: var(--tech-blue);
      margin-bottom: 9px;
      line-height: 1.3;
    }

    /* Badges */
    .badge {
      display: inline-block;
      padding: 3px 9px;
      border-radius: 6px;
      font-size: 6.5pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
      width: fit-content;
    }

    .badge-navy { background: var(--navy); color: white; }
    .badge-blue { background: var(--tech-blue); color: white; }
    .badge-lime { background: var(--lime); color: var(--navy-dark); }
    .badge-red { background: var(--red); color: white; }

    /* Cards */
    .card {
      background: var(--ice-bg);
      border: 1px solid var(--card-border);
      border-radius: 8px;
      padding: 9px 11px;
      margin-bottom: 7px;
      position: relative;
    }

    .card-lime-pill {
      position: absolute;
      left: 3px;
      top: 6px;
      bottom: 6px;
      width: 3.5px;
      background: var(--lime);
      border-radius: 4px;
    }

    .card-red-pill {
      position: absolute;
      left: 3px;
      top: 6px;
      bottom: 6px;
      width: 3.5px;
      background: var(--red);
      border-radius: 4px;
    }

    .card-blue-pill {
      position: absolute;
      left: 3px;
      top: 6px;
      bottom: 6px;
      width: 3.5px;
      background: var(--tech-blue);
      border-radius: 4px;
    }

    .card-content {
      padding-left: 8px;
    }

    .card-header-flex {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 2px;
    }

    .card-num {
      font-size: 7.5pt;
      font-weight: 900;
      color: var(--tech-blue);
    }

    .card-title {
      font-size: 8.5pt;
      font-weight: 800;
      color: var(--navy-dark);
    }

    .card-desc {
      font-size: 7.2pt;
      color: var(--body);
      line-height: 1.35;
    }

    /* 5 Service Badges (Image 2 style) */
    .service-card {
      background: var(--ice-bg);
      border: 1px solid var(--card-border);
      border-radius: 8px;
      padding: 7px 9px;
      margin-bottom: 6px;
      display: flex;
      align-items: flex-start;
      gap: 8px;
      transition: transform 0.2s ease;
    }

    .service-icon-badge {
      width: 26px;
      height: 26px;
      background: var(--lime);
      color: var(--navy-dark);
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 9pt;
      font-weight: 900;
      flex-shrink: 0;
      box-shadow: 0 2px 6px rgba(156, 199, 61, 0.4);
    }

    .service-body h4 {
      font-size: 8pt;
      font-weight: 800;
      color: var(--navy-dark);
      margin-bottom: 1px;
    }

    .service-body p {
      font-size: 7pt;
      color: var(--body);
      line-height: 1.3;
    }

    /* Stylized Photo Framing (from Brochure Reference 1) */
    .photo-frame-wrap {
      position: relative;
      margin: 8px 0;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 6px 18px rgba(30, 58, 138, 0.18);
      border: 2px solid white;
      height: 145px;
    }

    .photo-frame-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      display: block;
    }

    .photo-corner-badge {
      position: absolute;
      bottom: 8px;
      right: 8px;
      background: var(--navy);
      color: var(--lime-bright);
      font-size: 6.8pt;
      font-weight: 800;
      padding: 3px 8px;
      border-radius: 6px;
      border: 1px solid rgba(255,255,255,0.2);
    }

    /* Slogan Banner */
    .slogan-box {
      background: var(--navy);
      color: white;
      border-radius: 8px;
      padding: 9px 12px;
      margin: 8px 0;
      border-top: 2.5px solid var(--lime);
      box-shadow: 0 4px 15px rgba(30, 58, 138, 0.2);
    }

    .slogan-tag {
      font-size: 6.5pt;
      font-weight: 800;
      color: var(--lime-bright);
      text-transform: uppercase;
      margin-bottom: 2px;
      letter-spacing: 0.5px;
    }

    .slogan-text {
      font-size: 10pt;
      font-weight: 900;
      color: white;
      line-height: 1.25;
    }

    /* Offer Diamond Badge (from Brochure Reference 1) */
    .diamond-badge-card {
      background: var(--navy);
      border-radius: 10px;
      padding: 11px 13px;
      color: white;
      position: relative;
      overflow: hidden;
      border-top: 3px solid var(--lime);
    }

    .diamond-badge-pill {
      display: inline-block;
      background: var(--lime);
      color: var(--navy-dark);
      font-size: 6.8pt;
      font-weight: 900;
      padding: 2px 7px;
      border-radius: 4px;
      margin-bottom: 5px;
    }

    .diamond-badge-card h4 {
      font-size: 9pt;
      font-weight: 900;
      color: white;
      margin-bottom: 4px;
    }

    .diamond-badge-card p {
      font-size: 7.2pt;
      color: #e2e8f0;
      line-height: 1.35;
      margin-bottom: 6px;
    }

    .diamond-badge-card .guarantee {
      font-size: 7.2pt;
      font-weight: 800;
      color: var(--gold);
    }

    /* CTA Pill */
    .open-indicator-btn {
      background: var(--lime);
      color: var(--navy-dark);
      font-size: 7.5pt;
      font-weight: 900;
      padding: 7px 10px;
      border-radius: 6px;
      text-align: center;
      margin-top: auto;
      letter-spacing: 0.3px;
      box-shadow: 0 4px 10px rgba(156, 199, 61, 0.3);
    }

    /* Laptop photo card inside Panel 5 */
    .laptop-preview-card {
      background: white;
      border: 1px solid var(--card-border);
      border-radius: 8px;
      padding: 4px;
      margin-top: auto;
      box-shadow: 0 4px 12px rgba(0,0,0,0.06);
    }

    .laptop-preview-card img {
      width: 100%;
      height: 98px;
      object-fit: cover;
      border-radius: 6px;
      display: block;
    }

    .laptop-caption {
      text-align: center;
      font-size: 6.5pt;
      font-weight: 800;
      color: var(--tech-blue);
      margin-top: 4px;
    }

    /* Print media query */
    @media print {
      body {
        padding: 0;
        background: white;
      }
      .controls {
        display: none;
      }
      .sheet-wrapper {
        margin: 0;
        page-break-after: always;
      }
      .sheet-title {
        display: none;
      }
      .sheet {
        box-shadow: none;
        border-radius: 0;
        border: none;
        width: 100vw;
        height: 100vh;
      }
      @page {
        size: A4 landscape;
        margin: 0;
      }
    }
  </style>
</head>
<body>

  <!-- Controls Header -->
  <div class="controls">
    <div class="controls-left">
      ${logoBase64 ? `<img src="${logoBase64}" alt="M&M Tech House Logo">` : ''}
      <div>
        <h1>M&M TECH HOUSE <span>OFICIAL 2026</span></h1>
        <div class="controls-desc">Brochure Tríptico Comercial Plegable (A4 Horizontal). Slogan: «Tecnología simple y a tu medida»</div>
      </div>
    </div>
    <div class="btn-group">
      <a href="/Triptico_Brochure_MM_Tech_House.pdf" target="_blank" class="btn btn-primary">
        📥 Descargar PDF Oficial
      </a>
      <button onclick="window.print()" class="btn btn-outline">
        🖨️ Imprimir Tríptico
      </button>
    </div>
  </div>

  <!-- ================= CARA EXTERIOR ================= -->
  <div class="sheet-wrapper">
    <div class="sheet-title">
      <span>CARA EXTERIOR</span> Cuando el tríptico está plegado o recién se entrega al cliente
    </div>

    <div class="sheet">
      <!-- PANEL 1: Solapa Interior (Izquierda - 97mm) -->
      <div class="panel">
        <span class="badge badge-navy">NUESTRA PROMESA</span>
        <h2 class="panel-title">¿Por Qué M&M?</h2>
        <div class="panel-subtitle">La diferencia entre sufrir con software y ver crecer tu negocio:</div>

        <div class="card">
          <div class="card-lime-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">01</span>
              <span class="card-title">Cero Dolores de Cabeza</span>
            </div>
            <p class="card-desc">Hablamos en tu idioma de negocio. Sin jerga técnica indescifrable ni procesos burocráticos.</p>
          </div>
        </div>

        <div class="card">
          <div class="card-lime-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">02</span>
              <span class="card-title">Presupuesto 100% Cerrado</span>
            </div>
            <p class="card-desc">Lo que cotizamos es lo que pagas. Sin costos ocultos, sin sorpresas ni sobrecostos al final de mes.</p>
          </div>
        </div>

        <div class="card">
          <div class="card-lime-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">03</span>
              <span class="card-title">Código 100% Tuyo</span>
            </div>
            <p class="card-desc">Eres dueño absoluto del software, repositorios y servidores cloud. Cero licencias cautivas.</p>
          </div>
        </div>

        <div class="card">
          <div class="card-lime-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">04</span>
              <span class="card-title">Trato Directo Senior</span>
            </div>
            <p class="card-desc">Atención directa y cercana con los ingenieros que programan tu solución. Soporte vía WhatsApp.</p>
          </div>
        </div>

        <!-- Manifesto Quote Card -->
        <div style="background: var(--navy); color: white; border-radius: 8px; padding: 10px 12px; margin-top: auto; border-left: 3px solid var(--lime);">
          <div style="font-size: 7.6pt; font-weight: 800; color: var(--lime-bright);">«No vendemos horas de programación;</div>
          <div style="font-size: 7.6pt; font-weight: 800; color: white;">resolvemos cuellos de botella reales.»</div>
          <div style="font-size: 6.8pt; color: #cbd5e1; margin-top: 3px;">Equipo de Ingeniería • M&M Tech House</div>
        </div>
      </div>

      <!-- PANEL 2: Contraportada (Centro - 100mm) -->
      <div class="panel">
        <span class="badge badge-blue">CONTACTO & CONFIANZA</span>
        <h2 class="panel-title">Hablemos de tu Proyecto</h2>
        <div class="panel-subtitle">Sin trámites burocráticos. A un mensaje de distancia:</div>

        <!-- Box Diagnóstico -->
        <div class="diamond-badge-card" style="margin-bottom: 9px;">
          <span class="diamond-badge-pill">DIAGNÓSTICO 100% GRATIS</span>
          <h4>Sesión Estratégica (30 Min)</h4>
          <p>
            Agenda una videollamada de 30 min con nuestros ingenieros senior. Diagnosticamos tu proceso y en 48 horas recibes tu cotización fija y hoja de ruta técnica sin compromiso.
          </p>
          <div class="guarantee">✓ Cero riesgo • Cotización garantizada</div>
        </div>

        <!-- Canales Card -->
        <div class="card" style="margin-bottom: 8px;">
          <div class="card-blue-pill"></div>
          <div class="card-content">
            <div style="font-size: 8.2pt; font-weight: 800; color: var(--navy); margin-bottom: 5px;">CANALES DE ATENCIÓN DIRECTA</div>
            <div style="font-size: 7.2pt; display: flex; justify-content: space-between; margin-bottom: 3px;">
              <strong>WhatsApp / Móvil:</strong> <span style="color: var(--tech-blue); font-weight: 700;">+57 (Atención Inmediata)</span>
            </div>
            <div style="font-size: 7.2pt; display: flex; justify-content: space-between; margin-bottom: 3px;">
              <strong>Correo Oficial:</strong> <span style="color: var(--tech-blue); font-weight: 700;">info@mmtechhouse.co</span>
            </div>
            <div style="font-size: 7.2pt; display: flex; justify-content: space-between; margin-bottom: 3px;">
              <strong>Sitio Web:</strong> <span style="color: var(--tech-blue); font-weight: 700;">mmtechhouse.co</span>
            </div>
            <div style="font-size: 7.2pt; display: flex; justify-content: space-between; margin-bottom: 3px;">
              <strong>LinkedIn:</strong> <span style="color: var(--tech-blue); font-weight: 700;">company/111298213</span>
            </div>
            <div style="font-size: 7.2pt; display: flex; justify-content: space-between;">
              <strong>GitHub:</strong> <span style="color: var(--tech-blue); font-weight: 700;">M-M-Tech-House</span>
            </div>
          </div>
        </div>

        <!-- Legal Card -->
        <div class="card" style="margin-top: auto;">
          <div style="font-size: 8pt; font-weight: 800; color: var(--navy); margin-bottom: 3px;">DATOS DE LA COMPAÑÍA</div>
          <div style="font-size: 6.9pt; color: var(--body); line-height: 1.38;">
            <div><strong>Razón Social:</strong> M&M TECH HOUSE S.A.S.</div>
            <div><strong>NIT:</strong> 901363776-2</div>
            <div><strong>Sede Principal:</strong> Cartagena de Indias, Colombia</div>
            <div><strong>Dirección:</strong> Socorro, plan 554, MZ 101 LT 3</div>
            <div style="color: var(--lime-dark); font-weight: 700; margin-top: 2px;">✓ Cifrado TLS/SSL & Acuerdos NDA</div>
          </div>
        </div>
      </div>

      <!-- PANEL 3: Portada Principal (Derecha - 100mm) -->
      <div class="panel" style="background: white;">
        <div class="cover-diagonal-bg"></div>
        <div class="cover-diagonal-stripe"></div>

        <div class="cover-content">
          <!-- Top Header inside Diagonal Navy -->
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              ${logoBase64 ? `<img src="${logoBase64}" alt="Logo" style="height: 32px; object-fit: contain;">` : ''}
              <div>
                <div style="font-size: 9.8pt; font-weight: 900; color: white; line-height: 1;">M&M TECH HOUSE</div>
                <div style="font-size: 6.8pt; font-weight: 800; color: var(--lime-bright); letter-spacing: 0.5px;">INGENIERÍA & SOFTWARE</div>
              </div>
            </div>
            <span style="background: rgba(255,255,255,0.15); color: white; font-size: 6.2pt; padding: 2px 6px; border-radius: 4px; font-weight: 700;">2026</span>
          </div>

          <!-- Main Impact Headline (from Image 3) -->
          <div style="margin-top: 10px; margin-bottom: 4px;">
            <div style="font-size: 10.5pt; font-weight: 700; color: var(--tech-blue); font-style: italic;">Tecnología que</div>
            <div style="font-size: 15.5pt; font-weight: 900; color: var(--navy); line-height: 1.1;">RESUELVE DE VERDAD</div>
          </div>

          <p style="font-size: 7.6pt; color: var(--body); line-height: 1.35; margin-bottom: 6px;">
            Soluciones simples, cercanas y a tu medida para hacer crecer tu negocio.
          </p>

          <!-- HERO PHOTO FRAME (Engineer with glasses & laptop) -->
          <div class="photo-frame-wrap">
            ${personBase64 ? `<img src="${personBase64}" alt="Ingeniero M&M Tech House">` : ''}
            <div class="photo-corner-badge">✓ Soluciones Reales</div>
          </div>

          <!-- SLOGAN DESTACADO OFICIAL -->
          <div class="slogan-box">
            <div class="slogan-tag">NUESTRO LEMA & COMPROMISO</div>
            <div class="slogan-text">«Tecnología simple y a tu medida»</div>
          </div>

          <!-- 3 Service Badges from Image 3 -->
          <div style="display: flex; flex-direction: column; gap: 4px; margin-bottom: 8px;">
            <div style="background: var(--ice-bg); border: 1px solid var(--card-border); border-radius: 6px; padding: 4px 8px; font-size: 7pt; font-weight: 700; color: var(--navy-dark); display: flex; align-items: center; gap: 6px;">
              <span style="color: var(--lime-dark); font-weight: 900;">&lt;/&gt;</span> Desarrollo de Software a la Medida
            </div>
            <div style="background: var(--ice-bg); border: 1px solid var(--card-border); border-radius: 6px; padding: 4px 8px; font-size: 7pt; font-weight: 700; color: var(--navy-dark); display: flex; align-items: center; gap: 6px;">
              <span style="color: var(--tech-blue); font-weight: 900;">💬</span> Consultoría Tecnológica Senior
            </div>
            <div style="background: var(--ice-bg); border: 1px solid var(--card-border); border-radius: 6px; padding: 4px 8px; font-size: 7pt; font-weight: 700; color: var(--navy-dark); display: flex; align-items: center; gap: 6px;">
              <span style="color: var(--gold); font-weight: 900;">⚙️</span> Mantenimiento y Soporte IT Continuo
            </div>
          </div>

          <!-- Bottom Fold Indicator -->
          <div class="open-indicator-btn">
            DESPLIEGA PARA DESCUBRIR TU SOLUCIÓN ➔
          </div>
        </div>
      </div>
    </div>
  </div>


  <!-- ================= CARA INTERIOR ================= -->
  <div class="sheet-wrapper">
    <div class="sheet-title">
      <span>CARA INTERIOR</span> Desplegable completo continuo (visión panorámica de la propuesta de valor)
    </div>

    <div class="sheet">
      <!-- Top continuous accent line -->
      <div style="position: absolute; top: 0; left: 0; right: 0; height: 4px; background: var(--navy); z-index: 25;"></div>
      <div style="position: absolute; top: 4px; left: 0; right: 0; height: 1.5px; background: var(--lime); z-index: 25;"></div>

      <!-- PANEL 4: El Problema Común (Izquierda - 100mm) -->
      <div class="panel">
        <span class="badge badge-red">EL DOLOR COMÚN</span>
        <h2 class="panel-title">¿Te Suena Familiar?</h2>
        <div class="panel-subtitle">Problemas típicos que frenan a negocios rentables cada semana:</div>

        <div class="card" style="background: var(--red-bg); border-color: #fecaca;">
          <div class="card-red-pill"></div>
          <div class="card-content">
            <div style="font-size: 6.5pt; font-weight: 800; color: var(--red); text-transform: uppercase;">EL INFIERNO DE EXCEL</div>
            <div style="font-size: 8.2pt; font-weight: 800; color: var(--navy-dark); margin-bottom: 2px;">Hojas de Cálculo Infinitas</div>
            <p class="card-desc">Procesos críticos atados a archivos que se dañan, desincronizan y dependen de que una persona no falte.</p>
          </div>
        </div>

        <div class="card" style="background: var(--red-bg); border-color: #fecaca;">
          <div class="card-red-pill"></div>
          <div class="card-content">
            <div style="font-size: 6.5pt; font-weight: 800; color: var(--red); text-transform: uppercase;">PÉRDIDA DE CLIENTES 24/7</div>
            <div style="font-size: 8.2pt; font-weight: 800; color: var(--navy-dark); margin-bottom: 2px;">Atención Lenta en WhatsApp</div>
            <p class="card-desc">Prospectos que escriben fuera de horario y se van a la competencia por no recibir respuesta inmediata.</p>
          </div>
        </div>

        <div class="card" style="background: var(--red-bg); border-color: #fecaca;">
          <div class="card-red-pill"></div>
          <div class="card-content">
            <div style="font-size: 6.5pt; font-weight: 800; color: var(--red); text-transform: uppercase;">HERRAMIENTAS GENÉRICAS</div>
            <div style="font-size: 8.2pt; font-weight: 800; color: var(--navy-dark); margin-bottom: 2px;">Software Rígido en Dólares</div>
            <p class="card-desc">Pagas mensualidades por plataformas complejas de las que solo usas el 10% y no se adaptan a tu operación.</p>
          </div>
        </div>

        <div class="card" style="background: var(--red-bg); border-color: #fecaca;">
          <div class="card-red-pill"></div>
          <div class="card-content">
            <div style="font-size: 6.5pt; font-weight: 800; color: var(--red); text-transform: uppercase;">FALTA DE CONTROL</div>
            <div style="font-size: 8.2pt; font-weight: 800; color: var(--navy-dark); margin-bottom: 2px;">Ceguera de Operación Real</div>
            <p class="card-desc">No saber con certeza cuánto inventario queda, qué pedidos salieron o cuánto dinero ganaste en el día.</p>
          </div>
        </div>

        <!-- Reassurance card -->
        <div style="background: var(--navy); color: white; border-radius: 8px; padding: 10px 12px; margin-top: auto; border-left: 3px solid var(--lime);">
          <div style="font-size: 7.8pt; font-weight: 800; color: var(--lime-bright); margin-bottom: 2px;">¿La buena noticia?</div>
          <p style="font-size: 7.2pt; color: #e2e8f0; line-height: 1.35;">
            Cualquiera de estos problemas se puede solucionar en semanas con software a tu medida. Sin enredos.
          </p>
        </div>
      </div>

      <!-- PANEL 5: La Solución / 5 Líneas de Servicio Oficiales (Image 2 Banner) -->
      <div class="panel">
        <span class="badge badge-lime">TECNOLOGÍA A TU MEDIDA</span>
        <h2 class="panel-title">Lo Que Hacemos Por Ti</h2>
        <div class="panel-subtitle">5 líneas de solución oficiales (Banner M&M):</div>

        <!-- Service 1 -->
        <div class="service-card">
          <div class="service-icon-badge">&lt;/&gt;</div>
          <div class="service-body">
            <h4>Software a la Medida & ERPs</h4>
            <p>Sistemas que controlan inventarios, órdenes y facturación adaptados con precisión a tu operación.</p>
          </div>
        </div>

        <!-- Service 2 -->
        <div class="service-card">
          <div class="service-icon-badge">📱</div>
          <div class="service-body">
            <h4>Aplicativos Móviles (iOS & Android)</h4>
            <p>Apps nativas y fluidas para que tus clientes compren o tu equipo de campo opere desde cualquier lugar.</p>
          </div>
        </div>

        <!-- Service 3 -->
        <div class="service-card">
          <div class="service-icon-badge">🛡️</div>
          <div class="service-body">
            <h4>Sitios Web Profesionales & E-Comm</h4>
            <p>Plataformas ultrarrápidas con pasarelas de pago que convierten visitantes en clientes recurrentes.</p>
          </div>
        </div>

        <!-- Service 4 -->
        <div class="service-card">
          <div class="service-icon-badge">🧠</div>
          <div class="service-body">
            <h4>Inteligencia Artificial & WhatsApp</h4>
            <p>Agentes 24/7 que cierran ventas, atienden consultas y automatizan cotizaciones sin descanso.</p>
          </div>
        </div>

        <!-- Service 5 -->
        <div class="service-card">
          <div class="service-icon-badge">🏠</div>
          <div class="service-body">
            <h4>Domótica & Internet de las Cosas</h4>
            <p>Telemetría y control remoto de sensores y maquinaria física conectados directamente a tu software.</p>
          </div>
        </div>

        <!-- Laptop Dashboard Preview -->
        <div class="laptop-preview-card">
          ${laptopBase64 ? `<img src="${laptopBase64}" alt="Dashboard Analytics M&M">` : ''}
          <div class="laptop-caption">Dashboards intuitivos diseñados para tomar decisiones en tiempo real</div>
        </div>
      </div>

      <!-- PANEL 6: El Siguiente Paso / Gran Llamado a la Acción (Derecha - 97mm) -->
      <div class="panel">
        <span class="badge badge-blue">EL SIGUIENTE PASO</span>
        <h2 class="panel-title">¿Y Si Empezamos Hoy?</h2>
        <div class="panel-subtitle">Un proceso transparente en 3 pasos sencillos:</div>

        <!-- Step 1 -->
        <div class="card">
          <div class="card-lime-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">PASO 1</span>
              <span class="card-title">Café Diagnóstico (30 Min)</span>
            </div>
            <p class="card-desc">Nos cuentas tu problema o idea sin palabras raras. Queremos entender tu negocio.</p>
          </div>
        </div>

        <!-- Step 2 -->
        <div class="card">
          <div class="card-lime-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">PASO 2</span>
              <span class="card-title">Hoja de Ruta en 48 Horas</span>
            </div>
            <p class="card-desc">Recibes el plan exacto de cómo construirlo y una cotización cerrada en pesos colombianos.</p>
          </div>
        </div>

        <!-- Step 3 -->
        <div class="card">
          <div class="card-lime-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">PASO 3</span>
              <span class="card-title">Entregas Cada 15 Días</span>
            </div>
            <p class="card-desc">Ves y pruebas avances funcionales cada dos semanas con visibilidad y control total.</p>
          </div>
        </div>

        <!-- Gran CTA Box (from Brochure Reference 1) -->
        <div style="background: var(--navy); border-radius: 10px; padding: 12px; color: white; margin-top: auto; border-top: 3px solid var(--lime); text-align: center;">
          <span class="diamond-badge-pill" style="margin-bottom: 6px;">DIAGNÓSTICO 100% GRATIS</span>
          <h4 style="font-size: 10pt; font-weight: 900; color: white; margin-bottom: 4px;">¿HABLAMOS HOY?</h4>
          <p style="font-size: 7.2pt; color: #e2e8f0; line-height: 1.35; margin-bottom: 8px;">
            No te quedes con la duda de si tu problema tiene solución. Escríbenos directamente por WhatsApp o correo. Te asesoramos con total cercanía.
          </p>
          <a href="mailto:info@mmtechhouse.co" style="display: block; background: var(--lime); color: var(--navy-dark); font-size: 7.4pt; font-weight: 900; padding: 7px 10px; border-radius: 6px; text-decoration: none; margin-bottom: 6px;">
            ✉ info@mmtechhouse.co • mmtechhouse.co
          </a>
          <div style="font-size: 6.8pt; color: #94a3b8; font-weight: 700;">
            M&M TECH HOUSE S.A.S. • «Tecnología simple y a tu medida»
          </div>
        </div>
      </div>
    </div>
  </div>

</body>
</html>`;

  const outPathRoot = path.join(__dirname, 'Triptico_Brochure_MM_Tech_House.html');
  const outPathPublic = path.join(__dirname, 'public/Triptico_Brochure_MM_Tech_House.html');

  fs.writeFileSync(outPathRoot, html, 'utf8');
  fs.writeFileSync(outPathPublic, html, 'utf8');

  console.log('Tríptico Brochure HTML generado exitosamente:');
  console.log(`- ${outPathRoot}`);
  console.log(`- ${outPathPublic}`);
}

generateTripticoHTML();
