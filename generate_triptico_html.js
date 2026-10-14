const fs = require('fs');
const path = require('path');

/**
 * GENERADOR DE BROCHURE TRÍPTICO INTERACTIVO & IMPRIMIBLE (HTML)
 * M&M TECH HOUSE S.A.S.
 * 
 * Slogan: "Tecnología simple y a tu medida"
 * Formato: Tríptico de 3 Paneles (A4 Horizontal)
 */
function generateTripticoHTML() {
  const logoPath = path.join(__dirname, 'public/images/logo.png');
  let logoBase64 = '';
  if (fs.existsSync(logoPath)) {
    logoBase64 = 'data:image/png;base64,' + fs.readFileSync(logoPath).toString('base64');
  }

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Brochure Tríptico Comercial • M&M Tech House</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: #264164;
      --primary-dark: #192b43;
      --accent: #457bb3;
      --cyan: #68c6d7;
      --dark: #0f172a;
      --body: #334155;
      --muted: #64748b;
      --border: #e2e8f0;
      --card-bg: #f8fafc;
      --success: #10b981;
      --gold: #f59e0b;
      --red: #ef4444;
      --white: #ffffff;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Montserrat', sans-serif;
      background: #0f172a;
      color: var(--body);
      line-height: 1.4;
      padding: 24px;
      -webkit-font-smoothing: antialiased;
    }

    /* Top control bar */
    .controls {
      max-width: 1200px;
      margin: 0 auto 20px auto;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 14px 20px;
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 16px;
    }

    .controls-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .controls h1 {
      color: white;
      font-size: 14pt;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .controls-desc {
      color: #94a3b8;
      font-size: 8.5pt;
    }

    .btn-group {
      display: flex;
      gap: 8px;
    }

    .btn {
      padding: 8px 16px;
      border-radius: 10px;
      font-size: 8.5pt;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      text-decoration: none;
      transition: all 0.2s;
    }

    .btn-primary {
      background: var(--accent);
      color: white;
      border: 1px solid transparent;
    }

    .btn-primary:hover {
      background: #366799;
    }

    .btn-outline {
      background: transparent;
      color: white;
      border: 1px solid #475569;
    }

    .btn-outline:hover {
      background: #334155;
    }

    /* Trifold sheet container */
    .sheet-wrapper {
      max-width: 1200px;
      margin: 0 auto 30px auto;
    }

    .sheet-title {
      color: #cbd5e1;
      font-size: 11pt;
      font-weight: 700;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .sheet-title span {
      background: var(--accent);
      color: white;
      font-size: 8pt;
      padding: 2px 8px;
      border-radius: 6px;
      font-weight: 800;
    }

    /* A4 Landscape Sheet (297mm x 210mm) */
    .sheet {
      width: 100%;
      aspect-ratio: 297 / 210;
      background: #fcfdff;
      border-radius: 16px;
      box-shadow: 0 25px 60px rgba(0,0,0,0.45);
      position: relative;
      display: grid;
      grid-template-columns: 32.66% 33.67% 33.67%; /* 97mm - 100mm - 100mm */
      overflow: hidden;
      border: 1px solid #334155;
    }

    /* Top and bottom accent stripes */
    .sheet::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: var(--primary);
      z-index: 20;
    }

    .sheet::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: var(--primary);
      z-index: 20;
    }

    /* Fold Guide Shadows */
    .panel {
      padding: 22px 18px;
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

    /* UI Badges */
    .badge {
      display: inline-block;
      padding: 3px 10px;
      border-radius: 6px;
      font-size: 6.8pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
      width: fit-content;
    }

    .badge-primary { background: var(--primary); color: white; }
    .badge-accent { background: var(--accent); color: white; }
    .badge-success { background: var(--success); color: white; }
    .badge-gold { background: var(--gold); color: var(--dark); }
    .badge-red { background: var(--red); color: white; }

    /* Typography */
    .panel-title {
      font-size: 13pt;
      font-weight: 800;
      color: var(--primary);
      margin-bottom: 4px;
      line-height: 1.2;
    }

    .panel-subtitle {
      font-size: 8.2pt;
      font-weight: 700;
      color: var(--accent);
      margin-bottom: 10px;
      line-height: 1.3;
    }

    /* Cards inside panels */
    .card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px 12px;
      margin-bottom: 8px;
      position: relative;
    }

    .card-accent-pill {
      position: absolute;
      left: 3px;
      top: 6px;
      bottom: 6px;
      width: 4px;
      background: var(--accent);
      border-radius: 4px;
    }

    .card-red-pill {
      position: absolute;
      left: 3px;
      top: 6px;
      bottom: 6px;
      width: 4px;
      background: var(--red);
      border-radius: 4px;
    }

    .card-primary-pill {
      position: absolute;
      left: 3px;
      top: 6px;
      bottom: 6px;
      width: 4px;
      background: var(--primary);
      border-radius: 4px;
    }

    .card-content {
      padding-left: 8px;
    }

    .card-header-flex {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 3px;
    }

    .card-num {
      font-size: 7.8pt;
      font-weight: 800;
      color: var(--accent);
    }

    .card-title {
      font-size: 8.8pt;
      font-weight: 800;
      color: var(--dark);
    }

    .card-desc {
      font-size: 7.5pt;
      color: var(--body);
      line-height: 1.35;
    }

    /* Slogan Banner */
    .slogan-box {
      background: var(--primary);
      color: white;
      border-radius: 10px;
      padding: 12px 14px;
      margin: 10px 0;
      border-top: 3px solid var(--cyan);
      box-shadow: 0 4px 15px rgba(38,65,100,0.15);
    }

    .slogan-tag {
      font-size: 6.8pt;
      font-weight: 800;
      color: var(--cyan);
      text-transform: uppercase;
      margin-bottom: 4px;
    }

    .slogan-text {
      font-size: 11pt;
      font-weight: 800;
      color: white;
      line-height: 1.25;
    }

    /* Trust Pills */
    .pill-item {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 6px 10px;
      font-size: 7.6pt;
      font-weight: 700;
      color: var(--dark);
      margin-bottom: 6px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .pill-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--success);
      flex-shrink: 0;
    }

    /* CTA Box */
    .cta-box {
      background: var(--primary);
      color: white;
      border-radius: 10px;
      padding: 14px;
      margin-top: auto;
      text-align: center;
      box-shadow: 0 6px 18px rgba(38,65,100,0.2);
    }

    .cta-box h4 {
      font-size: 9.5pt;
      font-weight: 800;
      color: white;
      margin-bottom: 6px;
    }

    .cta-box p {
      font-size: 7.5pt;
      color: #e2e8f0;
      margin-bottom: 10px;
      line-height: 1.35;
    }

    .cta-btn {
      background: var(--cyan);
      color: var(--primary);
      font-weight: 800;
      font-size: 7.6pt;
      padding: 7px 12px;
      border-radius: 6px;
      display: inline-block;
      text-decoration: none;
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
      <div>
        <h1>M&M TECH HOUSE • Brochure Tríptico Comercial</h1>
        <div class="controls-desc">Formato oficial plegable en 3 partes (A4 Horizontal). Slogan: «Tecnología simple y a tu medida»</div>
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
      <span>CARA EXTERIOR</span> Cuando el tríptico está plegado o recién se toma en las manos
    </div>

    <div class="sheet">
      <!-- PANEL 1: Solapa Interior (Izquierda - 97mm) -->
      <div class="panel">
        <span class="badge badge-primary">NUESTRA PROMESA</span>
        <h2 class="panel-title">¿Por Qué M&M?</h2>
        <div class="panel-subtitle">La diferencia entre sufrir con software y ver crecer tu negocio:</div>

        <div class="card">
          <div class="card-accent-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">01</span>
              <span class="card-title">Cero Dolores de Cabeza</span>
            </div>
            <p class="card-desc">Hablamos en tu idioma de negocio. Sin jerga técnica indescifrable ni procesos burocráticos.</p>
          </div>
        </div>

        <div class="card">
          <div class="card-accent-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">02</span>
              <span class="card-title">Presupuesto 100% Cerrado</span>
            </div>
            <p class="card-desc">Lo que cotizamos es lo que pagas. Sin costos ocultos, sin sorpresas ni sobrecostos.</p>
          </div>
        </div>

        <div class="card">
          <div class="card-accent-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">03</span>
              <span class="card-title">Código 100% Tuyo</span>
            </div>
            <p class="card-desc">Eres dueño absoluto del software, repositorios y servidores cloud. Cero licencias cautivas.</p>
          </div>
        </div>

        <div class="card">
          <div class="card-accent-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">04</span>
              <span class="card-title">Trato Directo Senior</span>
            </div>
            <p class="card-desc">Atención directa con los ingenieros que programan tu solución. Respuestas rápidas vía WhatsApp.</p>
          </div>
        </div>

        <div style="background: var(--primary); color: white; border-radius: 10px; padding: 12px; margin-top: auto;">
          <div style="font-size: 7.8pt; font-weight: 800; color: var(--cyan);">«No vendemos horas de programación;</div>
          <div style="font-size: 7.8pt; font-weight: 800; color: white;">resolvemos cuellos de botella reales.»</div>
          <div style="font-size: 6.8pt; color: #cbd5e1; margin-top: 4px;">Equipo de Ingeniería • M&M Tech House</div>
        </div>
      </div>

      <!-- PANEL 2: Contraportada (Centro - 100mm) -->
      <div class="panel">
        <span class="badge badge-accent">CONTACTO & CONFIANZA</span>
        <h2 class="panel-title">Hablemos de tu Proyecto</h2>
        <div class="panel-subtitle">Sin trámites burocráticos. Estamos a un mensaje de distancia:</div>

        <!-- Box Diagnóstico -->
        <div style="background: var(--primary); color: white; border-radius: 10px; padding: 12px; margin-bottom: 10px;">
          <div style="font-size: 8.6pt; font-weight: 800; color: var(--cyan); margin-bottom: 4px;">DIAGNÓSTICO GRATUITO (30 MIN)</div>
          <p style="font-size: 7.6pt; color: white; line-height: 1.35; margin-bottom: 6px;">
            Agenda una videollamada de 30 min con nuestros ingenieros senior. Diagnosticamos tu proceso y en 48 horas recibes tu cotización cerrada y hoja de ruta técnica.
          </p>
          <div style="font-size: 7.8pt; font-weight: 800; color: var(--gold);">✓ Cero riesgo • Cotización fija garantizada</div>
        </div>

        <!-- Canales Card -->
        <div class="card" style="margin-bottom: 10px;">
          <div class="card-primary-pill"></div>
          <div class="card-content">
            <div style="font-size: 8.5pt; font-weight: 800; color: var(--primary); margin-bottom: 6px;">CANALES DE ATENCIÓN DIRECTA</div>
            <div style="font-size: 7.6pt; display: flex; justify-content: space-between; margin-bottom: 4px;">
              <strong>WhatsApp / Móvil:</strong> <span style="color: var(--accent);">+57 (Atención Inmediata)</span>
            </div>
            <div style="font-size: 7.6pt; display: flex; justify-content: space-between; margin-bottom: 4px;">
              <strong>Correo Oficial:</strong> <span style="color: var(--accent);">info@mmtechhouse.co</span>
            </div>
            <div style="font-size: 7.6pt; display: flex; justify-content: space-between; margin-bottom: 4px;">
              <strong>Sitio Web:</strong> <span style="color: var(--accent);">mmtechhouse.co</span>
            </div>
            <div style="font-size: 7.6pt; display: flex; justify-content: space-between; margin-bottom: 4px;">
              <strong>LinkedIn:</strong> <span style="color: var(--accent);">company/111298213</span>
            </div>
            <div style="font-size: 7.6pt; display: flex; justify-content: space-between;">
              <strong>GitHub:</strong> <span style="color: var(--accent);">M-M-Tech-House</span>
            </div>
          </div>
        </div>

        <!-- Legal Card -->
        <div class="card" style="margin-top: auto;">
          <div style="font-size: 8.2pt; font-weight: 800; color: var(--primary); margin-bottom: 4px;">DATOS DE LA COMPAÑÍA</div>
          <div style="font-size: 7.2pt; color: var(--body); line-height: 1.4;">
            <div><strong>Razón Social:</strong> M&M TECH HOUSE S.A.S.</div>
            <div><strong>NIT:</strong> 901363776-2</div>
            <div><strong>Sede Principal:</strong> Cartagena de Indias, Bolívar, Colombia</div>
            <div><strong>Dirección:</strong> Socorro, plan 554, MZ 101 LT 3</div>
            <div style="color: var(--success); font-weight: 700;">✓ Cifrado TLS/SSL & Ley 1581 (Habeas Data)</div>
          </div>
        </div>
      </div>

      <!-- PANEL 3: Portada Principal (Derecha - 100mm) -->
      <div class="panel">
        <span class="badge badge-primary">BROCHURE DE SERVICIOS 2026</span>

        <!-- Logo & Branding -->
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
          ${logoBase64 ? `<img src="${logoBase64}" alt="M&M Tech House Logo" style="height: 42px; object-fit: contain;">` : ''}
          <div>
            <div style="font-size: 11pt; font-weight: 900; color: var(--primary); line-height: 1;">M&M TECH HOUSE</div>
            <div style="font-size: 7.2pt; font-weight: 800; color: var(--accent); letter-spacing: 0.5px;">INGENIERÍA & SOFTWARE</div>
            <div style="font-size: 6.8pt; color: var(--muted);">Cartagena de Indias, Colombia</div>
          </div>
        </div>

        <hr style="border: none; border-top: 1px solid var(--border); margin-bottom: 10px;">

        <h2 style="font-size: 14pt; font-weight: 900; color: var(--primary); line-height: 1.25; margin-bottom: 8px;">
          ¿Tienes una idea o un proceso que te quita el sueño?
        </h2>

        <!-- SLOGAN DESTACADO OFICIAL -->
        <div class="slogan-box">
          <div class="slogan-tag">NUESTRO SLOGAN & FILOSOFÍA:</div>
          <div class="slogan-text">«Tecnología simple y a tu medida»</div>
        </div>

        <p style="font-size: 8.2pt; color: var(--body); line-height: 1.4; margin-bottom: 12px;">
          Creamos software exclusivo que elimina tareas manuales, aumenta tus ventas y te devuelve el control de tu empresa, sin tecnicismos complejos ni ataduras.
        </p>

        <!-- Trust Pills -->
        <div class="pill-item">
          <div class="pill-dot"></div>
          <span>Presupuesto 100% cerrado en 48 horas</span>
        </div>
        <div class="pill-item">
          <div class="pill-dot"></div>
          <span>Entregables funcionales cada 15 días</span>
        </div>
        <div class="pill-item">
          <div class="pill-dot"></div>
          <span>Código propio con garantía total</span>
        </div>

        <!-- Open button -->
        <div style="background: var(--primary); color: white; border-radius: 8px; padding: 10px; text-align: center; font-size: 8pt; font-weight: 800; margin-top: auto;">
          DESPLIEGA PARA DESCUBRIR LA SOLUCIÓN ➔
        </div>
      </div>
    </div>
  </div>

  <!-- ================= CARA INTERIOR ================= -->
  <div class="sheet-wrapper">
    <div class="sheet-title">
      <span>CARA INTERIOR</span> Vista panorámica completa al abrir el tríptico (El Viaje del Cliente)
    </div>

    <div class="sheet">
      <!-- PANEL 4: El Problema (Izquierda - 100mm) -->
      <div class="panel">
        <span class="badge badge-red">EL DOLOR COMÚN</span>
        <h2 class="panel-title">¿Te Suena Familiar?</h2>
        <div class="panel-subtitle">Problemas típicos que frenan a negocios rentables cada semana:</div>

        <div class="card" style="border-color: #fecaca;">
          <div class="card-red-pill"></div>
          <div class="card-content">
            <div style="font-size: 6.8pt; font-weight: 800; color: #dc2626; margin-bottom: 2px;">EL INFIERNO DE EXCEL</div>
            <div class="card-title">Hojas de Cálculo Infinitas</div>
            <p class="card-desc">Procesos críticos atados a archivos que se dañan, desincronizan y dependen de que nadie falte.</p>
          </div>
        </div>

        <div class="card" style="border-color: #fecaca;">
          <div class="card-red-pill"></div>
          <div class="card-content">
            <div style="font-size: 6.8pt; font-weight: 800; color: #dc2626; margin-bottom: 2px;">PÉRDIDA DE CLIENTES 24/7</div>
            <div class="card-title">Atención Lenta en WhatsApp</div>
            <p class="card-desc">Prospectos que escriben fuera de horario o fines de semana y se van a la competencia por no recibir respuesta.</p>
          </div>
        </div>

        <div class="card" style="border-color: #fecaca;">
          <div class="card-red-pill"></div>
          <div class="card-content">
            <div style="font-size: 6.8pt; font-weight: 800; color: #dc2626; margin-bottom: 2px;">HERRAMIENTAS GENÉRICAS</div>
            <div class="card-title">Software Rígido en Dólares</div>
            <p class="card-desc">Pagas mensualidades caras por plataformas complejas de las que solo usas el 10% y no se adaptan a tu operación.</p>
          </div>
        </div>

        <div class="card" style="border-color: #fecaca;">
          <div class="card-red-pill"></div>
          <div class="card-content">
            <div style="font-size: 6.8pt; font-weight: 800; color: #dc2626; margin-bottom: 2px;">FALTA DE CONTROL</div>
            <div class="card-title">Ceguera de Operación Real</div>
            <p class="card-desc">No saber con certeza cuánto inventario queda, qué pedidos salieron o cuánto dinero ganaste en el día.</p>
          </div>
        </div>

        <div style="background: var(--primary); color: white; border-radius: 10px; padding: 12px; margin-top: auto;">
          <div style="font-size: 8pt; font-weight: 800; color: var(--cyan);">¿La buena noticia?</div>
          <div style="font-size: 7.4pt; color: white; margin-top: 2px;">Cualquiera de estos problemas se puede solucionar en semanas con software a tu medida. Sin enredos.</div>
        </div>
      </div>

      <!-- PANEL 5: La Solución (Centro - 100mm) -->
      <div class="panel">
        <span class="badge badge-success">LO QUE HACEMOS POR TI</span>
        <h2 class="panel-title">Tecnología a tu Medida</h2>
        <div class="panel-subtitle">Construimos exactamente lo que tu empresa necesita:</div>

        <div class="card">
          <div class="card-primary-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">A</span>
              <span class="card-title">Software a la Medida & ERPs</span>
            </div>
            <p class="card-desc">Sistemas que controlan inventarios, facturación, órdenes y logística adaptados con precisión a tu operación.</p>
          </div>
        </div>

        <div class="card">
          <div class="card-primary-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">B</span>
              <span class="card-title">Sitios Web & E-Commerce</span>
            </div>
            <p class="card-desc">Plataformas ultrarrápidas y tiendas virtuales con pasarelas de pago que convierten visitantes en clientes recurrentes.</p>
          </div>
        </div>

        <div class="card">
          <div class="card-primary-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">C</span>
              <span class="card-title">Aplicativos Móviles (iOS/Android)</span>
            </div>
            <p class="card-desc">Apps nativas y fluidas para que tus clientes compren o tu equipo de campo opere desde cualquier lugar.</p>
          </div>
        </div>

        <div class="card">
          <div class="card-primary-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">D</span>
              <span class="card-title">Inteligencia Artificial & WhatsApp</span>
            </div>
            <p class="card-desc">Agentes conversacionales 24/7 que cierran ventas, atienden consultas y leen facturas con OCR automatizado.</p>
          </div>
        </div>

        <div class="card">
          <div class="card-primary-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num">E</span>
              <span class="card-title">Domótica & Internet de las Cosas</span>
            </div>
            <p class="card-desc">Telemetría y control remoto de sensores, accesos y maquinaria física conectados directamente a tu software.</p>
          </div>
        </div>

        <!-- Tech Stack Bar -->
        <div class="card" style="margin-top: auto; padding: 8px 10px;">
          <div style="font-size: 7.2pt; font-weight: 800; color: var(--primary);">HERRAMIENTAS LÍDERES QUE USAMOS:</div>
          <div style="font-size: 7.0pt; color: var(--accent); margin-top: 2px;">React • Next.js • Python • Node.js • PostgreSQL • Cloud AWS</div>
        </div>
      </div>

      <!-- PANEL 6: El Siguiente Paso (Derecha - 97mm) -->
      <div class="panel">
        <span class="badge badge-gold">EL SIGUIENTE PASO</span>
        <h2 class="panel-title">¿Y Si Te Escribes Hoy?</h2>
        <div class="panel-subtitle">Un proceso transparente en 3 pasos sencillos:</div>

        <div class="card">
          <div class="card-accent-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num" style="color: var(--accent);">PASO 1</span>
              <span class="card-title">Café Diagnóstico (30 Min)</span>
            </div>
            <p class="card-desc">Nos cuentas tu problema o idea sin palabras raras. Queremos entender tu negocio, no impresionarte con jerga.</p>
          </div>
        </div>

        <div class="card">
          <div class="card-accent-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num" style="color: var(--accent);">PASO 2</span>
              <span class="card-title">Hoja de Ruta en 48 Horas</span>
            </div>
            <p class="card-desc">Recibes el plan exacto de cómo construirlo y una cotización cerrada en pesos colombianos. Cero sorpresas.</p>
          </div>
        </div>

        <div class="card">
          <div class="card-accent-pill"></div>
          <div class="card-content">
            <div class="card-header-flex">
              <span class="card-num" style="color: var(--accent);">PASO 3</span>
              <span class="card-title">Entregas Cada 15 Días</span>
            </div>
            <p class="card-desc">Ves y pruebas avances funcionales cada dos semanas. Tienes control y visibilidad total desde el primer sprint.</p>
          </div>
        </div>

        <!-- Gran Llamado a la Acción -->
        <div class="cta-box">
          <h4>¿HABLAMOS HOY?</h4>
          <p>
            No te quedes con la duda de si tu problema tiene solución. Escríbenos directamente por WhatsApp o correo. Te asesoramos con total transparencia.
          </p>
          <a href="mailto:info@mmtechhouse.co" class="cta-btn">
            ✉ info@mmtechhouse.co • mmtechhouse.co
          </a>
        </div>

        <!-- Slogan de Cierre al pie -->
        <div style="text-align: center; margin-top: 8px;">
          <div style="font-size: 7.8pt; font-weight: 800; color: var(--primary);">M&M TECH HOUSE S.A.S.</div>
          <div style="font-size: 7.2pt; color: var(--muted);">«Tecnología simple y a tu medida»</div>
        </div>
      </div>
    </div>
  </div>

</body>
</html>
`;

  const outPathRoot = path.join(__dirname, 'Triptico_Brochure_MM_Tech_House.html');
  const outPathPublic = path.join(__dirname, 'public/Triptico_Brochure_MM_Tech_House.html');

  fs.writeFileSync(outPathRoot, html);
  fs.writeFileSync(outPathPublic, html);

  console.log('Tríptico Brochure HTML generado exitosamente:');
  console.log(`- ${outPathRoot}`);
  console.log(`- ${outPathPublic}`);
}

generateTripticoHTML();
