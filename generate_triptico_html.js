const fs = require('fs');
const path = require('path');

/**
 * GENERADOR DE BROCHURE TRÍPTICO INTERACTIVO & IMPRIMIBLE (HTML)
 * M&M TECH HOUSE S.A.S.
 * 
 * Modelo fiel a la referencia gráfica:
 * - Diseño limpio, minimalista, espacioso y elegante
 * - Fotos 100% proporcionales (aspect ratio 1:1 estricto, sin deformación)
 * - Marco romboidal (diamante con esquinas redondeadas y borde blanco)
 * - Cortes geométricos diagonales en Azul Marino y Cyan
 * - Insignia flotante en diamante: "DIAGNÓSTICO 100% GRATIS"
 * - Slogan oficial: "Tecnología simple y a tu medida"
 */
function generateTripticoHTML() {
  const logoPath = path.join(__dirname, 'public/images/logo.png');
  const diamondPersonPath = path.join(__dirname, 'public/images/brochure-person-diamond.png');
  const diamondBadgePath = path.join(__dirname, 'public/images/brochure-diamond-badge.png');
  const insideWavePath = path.join(__dirname, 'public/images/brochure-inside-wave.png');

  let logoBase64 = '';
  if (fs.existsSync(logoPath)) {
    logoBase64 = 'data:image/png;base64,' + fs.readFileSync(logoPath).toString('base64');
  }

  let personDiamondBase64 = '';
  if (fs.existsSync(diamondPersonPath)) {
    personDiamondBase64 = 'data:image/png;base64,' + fs.readFileSync(diamondPersonPath).toString('base64');
  }

  let badgeDiamondBase64 = '';
  if (fs.existsSync(diamondBadgePath)) {
    badgeDiamondBase64 = 'data:image/png;base64,' + fs.readFileSync(diamondBadgePath).toString('base64');
  }

  let insideWaveBase64 = '';
  if (fs.existsSync(insideWavePath)) {
    insideWaveBase64 = 'data:image/png;base64,' + fs.readFileSync(insideWavePath).toString('base64');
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
      --tech-blue: #0284c7;
      --tech-royal: #2563eb;
      --lime: #9cc73d;
      --lime-bright: #a3e635;
      --text-head: #0f172a;
      --text-body: #475569;
      --border: #e2e8f0;
      --white: #ffffff;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Montserrat', sans-serif;
      background: #0b1120;
      color: var(--text-body);
      line-height: 1.4;
      padding: 24px;
      -webkit-font-smoothing: antialiased;
    }

    /* Top control bar */
    .controls {
      max-width: 1200px;
      margin: 0 auto 24px auto;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 16px 24px;
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 16px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }

    .controls-left {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .controls-left img {
      height: 40px;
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
      background: var(--tech-blue);
      color: white;
      font-size: 7.5pt;
      padding: 2px 8px;
      border-radius: 6px;
      font-weight: 900;
    }

    .controls-desc {
      color: #94a3b8;
      font-size: 8.5pt;
      margin-top: 2px;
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
      background: var(--tech-blue);
      color: white;
      border: 1px solid transparent;
      box-shadow: 0 4px 12px rgba(2, 132, 199, 0.35);
    }

    .btn-primary:hover {
      background: #0369a1;
      transform: translateY(-1px);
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
      margin: 0 auto 36px auto;
    }

    .sheet-title {
      color: #cbd5e1;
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
      background: #ffffff;
      border-radius: 12px;
      box-shadow: 0 25px 60px rgba(0,0,0,0.6);
      position: relative;
      display: grid;
      grid-template-columns: 32.66% 33.67% 33.67%; /* 97mm - 100mm - 100mm */
      overflow: hidden;
      border: 1px solid #1e293b;
    }

    /* Fold Guide Shadows */
    .panel {
      padding: 32px 28px;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      height: 100%;
      overflow: hidden;
      background: #ffffff;
    }

    .panel:not(:last-child)::after {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      right: 0;
      width: 1px;
      background: repeating-linear-gradient(to bottom, #e2e8f0, #e2e8f0 4px, transparent 4px, transparent 8px);
      z-index: 10;
    }

    /* Typography & Layout Elements (from Reference Image) */
    .section-title {
      font-size: 13pt;
      font-weight: 800;
      color: var(--navy);
      margin-bottom: 4px;
      position: relative;
    }

    .section-title::after {
      content: '';
      display: block;
      width: 22px;
      height: 2px;
      background: var(--navy);
      margin-top: 5px;
      margin-bottom: 14px;
    }

    .intro-text {
      font-size: 8pt;
      color: var(--text-body);
      line-height: 1.45;
      margin-bottom: 18px;
    }

    /* Bullet item with blue square */
    .bullet-item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin-bottom: 14px;
    }

    .bullet-box {
      width: 7px;
      height: 7px;
      background: var(--tech-blue);
      flex-shrink: 0;
      margin-top: 4px;
    }

    .bullet-body h4 {
      font-size: 8.2pt;
      font-weight: 800;
      color: var(--text-head);
      margin-bottom: 2px;
    }

    .bullet-body p {
      font-size: 7.4pt;
      color: var(--text-body);
      line-height: 1.35;
    }

    /* Contact rows */
    .contact-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 14px;
    }

    .contact-icon-box {
      width: 22px;
      height: 22px;
      background: var(--tech-blue);
      color: white;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 9pt;
      flex-shrink: 0;
    }

    .contact-info .main {
      font-size: 7.8pt;
      font-weight: 800;
      color: var(--text-head);
    }

    .contact-info .sub {
      font-size: 6.8pt;
      color: var(--text-body);
    }

    /* Angled Shapes for Panels 1 & 2 */
    .bottom-angled-shape-p1 {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 110px;
      background: var(--navy);
      clip-path: polygon(0 40%, 100% 0, 100% 100%, 0 100%);
      z-index: 1;
      pointer-events: none;
    }

    .bottom-angled-shape-p1::after {
      content: '';
      position: absolute;
      top: -12px;
      right: 25px;
      width: 24px;
      height: 24px;
      background: var(--tech-blue);
      border-radius: 50%;
    }

    .bottom-angled-shape-p2 {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 60%;
      height: 90px;
      background: var(--navy);
      clip-path: polygon(0 0, 100% 60%, 100% 100%, 0 100%);
      z-index: 1;
      pointer-events: none;
    }

    /* Front Cover (Panel 3) styling */
    .cover-top-angle {
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      height: 100px;
      background: linear-gradient(135deg, var(--tech-blue) 0%, var(--navy) 100%);
      clip-path: polygon(0 0, 100% 0, 100% 55%, 0 0);
      z-index: 2;
    }

    .cover-side-angle {
      position: absolute;
      top: 60px;
      right: 0;
      width: 50px;
      height: 130px;
      background: var(--navy);
      clip-path: polygon(100% 0, 0 50%, 100% 100%);
      z-index: 2;
    }

    .cover-logo-wrap {
      position: relative;
      z-index: 5;
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 20px;
    }

    .cover-logo-wrap img {
      height: 38px;
      object-fit: contain;
    }

    .cover-diamond-wrap {
      position: relative;
      z-index: 4;
      display: flex;
      justify-content: center;
      margin: 10px 0 16px 0;
    }

    .cover-diamond-wrap img {
      width: 175px;
      height: 175px;
      aspect-ratio: 1 / 1;
      object-fit: contain;
      filter: drop-shadow(0 12px 25px rgba(0,0,0,0.18));
      display: block;
    }

    .cover-headline {
      margin-top: 10px;
    }

    .cover-headline .script-accent {
      font-size: 13pt;
      font-weight: 500;
      color: var(--tech-blue);
      font-style: italic;
      line-height: 1.2;
    }

    .cover-headline .sub-bold {
      font-size: 11pt;
      font-weight: 800;
      color: var(--navy);
      line-height: 1.2;
    }

    .cover-headline .main-bold {
      font-size: 18pt;
      font-weight: 900;
      color: var(--text-head);
      line-height: 1.1;
      letter-spacing: -0.5px;
    }

    .cover-headline .service-bold {
      font-size: 10.5pt;
      font-weight: 800;
      color: var(--tech-blue);
      margin-top: 2px;
    }

    .cover-headline::after {
      content: '';
      display: block;
      width: 32px;
      height: 2.5px;
      background: var(--tech-blue);
      margin-top: 8px;
      margin-bottom: 12px;
    }

    .cover-desc {
      font-size: 7.8pt;
      color: var(--text-body);
      line-height: 1.45;
      margin-bottom: 14px;
    }

    .slogan-pill {
      background: var(--navy);
      color: white;
      font-size: 7.6pt;
      font-weight: 800;
      padding: 7px 12px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      gap: 8px;
      border-left: 3px solid var(--lime);
    }

    /* Inside Spread Graphics */
    .inside-top-wave {
      position: absolute;
      top: 0;
      right: 0;
      width: 67%;
      height: 48%;
      z-index: 1;
      pointer-events: none;
    }

    .inside-top-wave img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .inside-diamond-badge {
      position: absolute;
      top: 28%;
      left: 64%;
      transform: translate(-50%, -50%);
      width: 82px;
      height: 82px;
      aspect-ratio: 1 / 1;
      z-index: 10;
      filter: drop-shadow(0 10px 20px rgba(0,0,0,0.25));
    }

    .inside-diamond-badge img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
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
        <h1>M&M TECH HOUSE <span>BROCHURE OFICIAL</span></h1>
        <div class="controls-desc">Formato Tríptico Plegable (A4 Horizontal). Slogan: «Tecnología simple y a tu medida»</div>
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
      <span>CARA EXTERIOR</span> Cara externa del folleto (Solapa, Contraportada y Portada Principal)
    </div>

    <div class="sheet">
      <!-- PANEL 1: Solapa Interior (Izquierda - 97mm) -->
      <div class="panel" style="z-index: 2;">
        <h2 class="section-title">Sobre Nosotros</h2>
        <p class="intro-text">
          En M&M Tech House diseñamos y construimos software exclusivo que optimiza operaciones, automatiza tareas repetitivas y acelera el crecimiento de tu empresa.
        </p>

        <div class="bullet-item">
          <div class="bullet-box"></div>
          <div class="bullet-body">
            <h4>Software a la Medida</h4>
            <p>Sistemas y ERPs creados exactamente para tus procesos.</p>
          </div>
        </div>

        <div class="bullet-item">
          <div class="bullet-box"></div>
          <div class="bullet-body">
            <h4>Consultoría Senior</h4>
            <p>Acompañamiento cercano y práctico, sin jerga técnica.</p>
          </div>
        </div>

        <div class="bullet-item">
          <div class="bullet-box"></div>
          <div class="bullet-body">
            <h4>Soporte Continuo</h4>
            <p>Código 100% de tu propiedad y garantía de estabilidad.</p>
          </div>
        </div>

        <div class="bottom-angled-shape-p1"></div>
      </div>

      <!-- PANEL 2: Contraportada (Centro - 100mm) -->
      <div class="panel" style="z-index: 2;">
        <h2 class="section-title">Contáctanos</h2>
        <p class="intro-text">
          Estamos listos para escuchar tu idea y analizar tu operación:
        </p>

        <div class="contact-row">
          <div class="contact-icon-box">📞</div>
          <div class="contact-info">
            <div class="main">+57 (Atención Inmediata)</div>
            <div class="sub">WhatsApp y Llamadas Directas</div>
          </div>
        </div>

        <div class="contact-row">
          <div class="contact-icon-box">🌐</div>
          <div class="contact-info">
            <div class="main">mmtechhouse.co</div>
            <div class="sub">Visita Nuestro Sitio Web</div>
          </div>
        </div>

        <div class="contact-row">
          <div class="contact-icon-box">📍</div>
          <div class="contact-info">
            <div class="main">Cartagena de Indias, Col.</div>
            <div class="sub">Sede Principal de Operaciones</div>
          </div>
        </div>

        <div class="contact-row">
          <div class="contact-icon-box">✉️</div>
          <div class="contact-info">
            <div class="main">info@mmtechhouse.co</div>
            <div class="sub">Correo Oficial de Contacto</div>
          </div>
        </div>

        <div style="margin-top: 14px; font-size: 7.2pt; color: var(--text-body);">
          <div style="font-weight: 800; color: var(--navy); margin-bottom: 2px;">M&M TECH HOUSE S.A.S.</div>
          <div>NIT: 901363776-2 • Cartagena, Colombia</div>
          <div style="color: var(--tech-blue); font-weight: 700; margin-top: 6px;">«Tecnología simple y a tu medida»</div>
        </div>

        <div class="bottom-angled-shape-p2"></div>
      </div>

      <!-- PANEL 3: Portada Principal (Derecha - 100mm) -->
      <div class="panel">
        <div class="cover-top-angle"></div>
        <div class="cover-side-angle"></div>

        <!-- Logo en la cabecera -->
        <div class="cover-logo-wrap">
          ${logoBase64 ? `<img src="${logoBase64}" alt="Logo M&M Tech House">` : ''}
          <div>
            <div style="font-size: 10.5pt; font-weight: 900; color: var(--navy-dark); line-height: 1;">M&M TECH HOUSE</div>
            <div style="font-size: 7pt; font-weight: 800; color: var(--tech-blue); letter-spacing: 0.5px;">INGENIERÍA & SOFTWARE</div>
          </div>
        </div>

        <!-- Foto del profesional en diamante (1:1 estricto, sin deformación) -->
        <div class="cover-diamond-wrap">
          ${personDiamondBase64 ? `<img src="${personDiamondBase64}" alt="Profesional M&M Tech House">` : ''}
        </div>

        <!-- Titular comercial de la portada (Exacto al modelo) -->
        <div class="cover-headline">
          <div class="script-accent">Descubre</div>
          <div class="sub-bold">El Potencial de</div>
          <div class="main-bold">TU NEGOCIO</div>
          <div class="service-bold">CON SOFTWARE A MEDIDA</div>
        </div>

        <p class="cover-desc">
          Soluciones tecnológicas simples, cercanas y a tu medida para hacer crecer tu empresa sin complicaciones técnicas.
        </p>

        <!-- Slogan destacado -->
        <div class="slogan-pill">
          «Tecnología simple y a tu medida»
        </div>
      </div>
    </div>
  </div>


  <!-- ================= CARA INTERIOR ================= -->
  <div class="sheet-wrapper">
    <div class="sheet-title">
      <span>CARA INTERIOR</span> Desplegable completo panorámico (visión continua al abrir el tríptico)
    </div>

    <div class="sheet">
      <!-- Gráfico panorámico superior en paneles 5 y 6 -->
      <div class="inside-top-wave">
        ${insideWaveBase64 ? `<img src="${insideWaveBase64}" alt="Wave Skyline">` : ''}
      </div>

      <!-- Insignia en Diamante sobre el pliegue: "DIAGNÓSTICO 100% GRATIS" -->
      <div class="inside-diamond-badge">
        ${badgeDiamondBase64 ? `<img src="${badgeDiamondBase64}" alt="Diagnóstico 100% Gratis">` : ''}
      </div>

      <!-- PANEL 4: Nuestras Soluciones (Izquierda - 100mm) -->
      <div class="panel" style="z-index: 2;">
        <h2 class="section-title">Nuestras Soluciones</h2>
        <p class="intro-text">
          Herramientas digitales diseñadas para resolver cuellos de botella y potenciar tu operación diaria:
        </p>

        <div class="bullet-item">
          <div class="bullet-box"></div>
          <div class="bullet-body">
            <h4>Software a la Medida & ERPs</h4>
            <p>Control integral de inventarios, pedidos y facturación adaptado con precisión milimétrica.</p>
          </div>
        </div>

        <div class="bullet-item">
          <div class="bullet-box"></div>
          <div class="bullet-body">
            <h4>Aplicativos Móviles & Web</h4>
            <p>Plataformas intuitivas y fluidas que conectan con tus clientes y convierten visitantes en ventas.</p>
          </div>
        </div>

        <div class="bullet-item">
          <div class="bullet-box"></div>
          <div class="bullet-body">
            <h4>Automatización & WhatsApp AI</h4>
            <p>Atención 24/7 y lectura automática de órdenes para eliminar tareas manuales repetitivas.</p>
          </div>
        </div>

        <div class="bottom-angled-shape-p1"></div>
      </div>

      <!-- PANEL 5: ¿Por Qué Elegirnos? (Centro - 100mm) -->
      <div class="panel" style="z-index: 2; justify-content: flex-end;">
        <div style="margin-top: auto; padding-top: 140px;">
          <h2 class="section-title">¿Por Qué Elegirnos?</h2>

          <div class="bullet-item">
            <div class="bullet-box"></div>
            <div class="bullet-body">
              <p style="font-size: 8pt; font-weight: 600; color: var(--text-head);">
                Presupuesto 100% cerrado y sin sobrecostos ocultos.
              </p>
            </div>
          </div>

          <div class="bullet-item">
            <div class="bullet-box"></div>
            <div class="bullet-body">
              <p style="font-size: 8pt; font-weight: 600; color: var(--text-head);">
                Entregables funcionales cada 15 días con pruebas reales.
              </p>
            </div>
          </div>

          <div class="bullet-item">
            <div class="bullet-box"></div>
            <div class="bullet-body">
              <p style="font-size: 8pt; font-weight: 600; color: var(--text-head);">
                Código 100% propio y trato directo con ingenieros senior.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- PANEL 6: Hablemos Hoy (Derecha - 97mm) -->
      <div class="panel" style="z-index: 2; justify-content: flex-end;">
        <div style="margin-top: auto; padding-top: 140px;">
          <h2 class="section-title">Hablemos Hoy</h2>
          <p class="intro-text" style="margin-bottom: 14px;">
            ¿Tienes una idea o un proceso que quieres mejorar? Agenda una sesión diagnóstica de 30 minutos sin costo. Te entregamos tu hoja de ruta técnica y cotización fija en 48 horas.
          </p>

          <a href="mailto:info@mmtechhouse.co" style="display: block; background: var(--navy); color: white; text-align: center; text-decoration: none; font-size: 7.5pt; font-weight: 800; padding: 9px 12px; border-radius: 6px; margin-bottom: 12px;">
            ✉ info@mmtechhouse.co • mmtechhouse.co
          </a>

          <div style="font-size: 7.2pt; color: var(--text-body); text-align: center;">
            <strong style="color: var(--navy);">M&M TECH HOUSE S.A.S.</strong><br>
            <span style="color: var(--tech-blue); font-weight: 700;">«Tecnología simple y a tu medida»</span>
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
