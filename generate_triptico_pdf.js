const fs = require('fs');
const path = require('path');
const { jsPDF } = require('jspdf');

/**
 * GENERADOR DE BROCHURE TRÍPTICO COMERCIAL OFICIAL (3 PANELES)
 * M&M TECH HOUSE S.A.S.
 * 
 * Formato: A4 Horizontal (297 mm x 210 mm)
 * 2 Páginas (Cara Exterior y Cara Interior)
 * Tipografía oficial: Montserrat (Regular & Bold)
 * Slogan oficial: "Tecnología simple y a tu medida"
 * 
 * Inspirado en:
 * 1. Layout tríptico con cortes diagonales, marcos romboidales y sellos de oferta
 * 2. Banner de marca M&M (Lema, bloques modulares y 5 insignias de servicio)
 * 3. Carrusel institucional (Paleta Azul Marino + Verde Lima, fotos humanas y soluciones reales)
 */
function generateTripticoPDF() {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4', // 297 x 210 mm
  });

  // Load and register official Montserrat fonts
  const fontRegPath = path.join(__dirname, 'fonts/Montserrat-Regular.ttf');
  const fontBoldPath = path.join(__dirname, 'fonts/Montserrat-Bold.ttf');

  let hasMontserrat = false;
  if (fs.existsSync(fontRegPath) && fs.existsSync(fontBoldPath)) {
    const regBase64 = fs.readFileSync(fontRegPath).toString('base64');
    const boldBase64 = fs.readFileSync(fontBoldPath).toString('base64');

    doc.addFileToVFS('Montserrat-Regular.ttf', regBase64);
    doc.addFont('Montserrat-Regular.ttf', 'Montserrat', 'normal');

    doc.addFileToVFS('Montserrat-Bold.ttf', boldBase64);
    doc.addFont('Montserrat-Bold.ttf', 'Montserrat', 'bold');

    doc.setFont('Montserrat', 'normal');
    hasMontserrat = true;
  } else {
    doc.setFont('helvetica', 'normal');
  }

  const FONT_NAME = hasMontserrat ? 'Montserrat' : 'helvetica';
  doc.setLineHeightFactor(1.30);

  const pageWidth = 297;
  const pageHeight = 210;

  // Official Brand Palette (Navy + Tech Blue + Signature Citron / Lime Green from Roof)
  const COLOR_NAVY = [30, 58, 138];          // #1e3a8a Deep Corporate Navy
  const COLOR_NAVY_DARK = [15, 23, 42];      // #0f172a Dark Slate Headings
  const COLOR_TECH_BLUE = [37, 99, 235];     // #2563eb Vibrant Tech Blue
  const COLOR_LIME = [156, 199, 61];         // #9cc73d Official Circuit Roof Lime Green
  const COLOR_LIME_BRIGHT = [163, 230, 53];  // #a3e635 Bright Lime Accent
  const COLOR_LIME_DARK = [101, 163, 13];    // #65a30d Lime text/accent
  const COLOR_ICE_BG = [240, 247, 255];      // #f0f7ff Soft Ice Blue Card Background
  const COLOR_CARD_BORDER = [219, 234, 254]; // #dbeafe Subtle Blue Border
  const COLOR_BODY = [51, 65, 85];           // #334155 Text Slate
  const COLOR_MUTED = [100, 116, 139];       // #64748b Muted Slate
  const COLOR_WHITE = [255, 255, 255];
  const COLOR_GOLD = [245, 158, 11];         // Warm Accent
  const COLOR_RED_WARN = [220, 38, 38];      // Red warning accent
  const COLOR_RED_BG = [254, 242, 242];      // Soft red card

  // Load Images (Base64)
  const logoPath = path.join(__dirname, 'public/images/logo.png');
  const personPath = path.join(__dirname, 'public/images/brochure-cover-person.jpg');
  const laptopPath = path.join(__dirname, 'public/images/brochure-laptop-dash.jpg');

  let logoBase64 = null;
  if (fs.existsSync(logoPath)) {
    logoBase64 = 'data:image/png;base64,' + fs.readFileSync(logoPath).toString('base64');
  }

  let personBase64 = null;
  if (fs.existsSync(personPath)) {
    personBase64 = 'data:image/jpeg;base64,' + fs.readFileSync(personPath).toString('base64');
  }

  let laptopBase64 = null;
  if (fs.existsSync(laptopPath)) {
    laptopBase64 = 'data:image/jpeg;base64,' + fs.readFileSync(laptopPath).toString('base64');
  }

  // Draw subtle fold guide marks (top and bottom)
  function drawFoldGuides(x1, x2) {
    doc.setDrawColor(200, 215, 235);
    doc.setLineWidth(0.35);
    doc.setLineDashPattern([1.5, 2.5], 0);

    // Top marks
    doc.line(x1, 0, x1, 5.0);
    doc.line(x2, 0, x2, 5.0);

    // Bottom marks
    doc.line(x1, pageHeight - 5.0, x1, pageHeight);
    doc.line(x2, pageHeight - 5.0, x2, pageHeight);

    doc.setLineDashPattern([], 0); // Reset dash
  }

  // =========================================================================
  // PAGE 1: CARA EXTERIOR (Flap Izquierdo, Contraportada Central, Portada Derecha)
  // Panel 1 (X: 0..97 mm): Solapa Interior (¿Por Qué Nosotros?)
  // Panel 2 (X: 97..197 mm): Contraportada (Contacto, Legal & Diagnóstico)
  // Panel 3 (X: 197..297 mm): Portada Principal (Gancho, Foto & Slogan)
  // =========================================================================
  function renderExterior() {
    // Page canvas background
    doc.setFillColor(253, 254, 255);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    // Diagonal geometry accent on Cover panel (Panel 3: 197-297 mm)
    // Top-right dark navy angle
    doc.setFillColor(...COLOR_NAVY);
    doc.triangle(197, 0, 297, 0, 297, 34, 'F');
    // Lime green diagonal stripe
    doc.setFillColor(...COLOR_LIME);
    doc.triangle(197, 0, 297, 34, 297, 37.5, 'F');
    // Fill upper triangle for solid navy corner
    doc.setFillColor(...COLOR_NAVY);
    doc.triangle(197, 0, 297, 0, 197, 26, 'F');

    // Bottom brand accent bar across the page
    doc.setFillColor(...COLOR_NAVY);
    doc.rect(0, pageHeight - 3.2, pageWidth, 3.2, 'F');
    doc.setFillColor(...COLOR_LIME);
    doc.rect(0, pageHeight - 4.5, pageWidth, 1.3, 'F');

    drawFoldGuides(97, 197);

    // -----------------------------------------------------------------------
    // PANEL 1 (IZQUIERDA - 97 mm): SOLAPA INTERIOR (¿Por Qué M&M Tech House?)
    // -----------------------------------------------------------------------
    const p1X = 8.0;
    const p1W = 81.0;
    let y1 = 11.0;

    // Mini pill header
    doc.setFillColor(...COLOR_NAVY);
    doc.roundedRect(p1X, y1, 38.0, 5.5, 1.2, 1.2, 'F');
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.0);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('NUESTRA PROMESA', p1X + 19.0, y1 + 3.9, { align: 'center' });

    y1 += 9.2;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('¿Por Qué M&M?', p1X, y1);

    y1 += 5.2;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_TECH_BLUE);
    const p1Sub = 'La diferencia entre sufrir con software y ver crecer tu empresa:';
    const p1SubLines = doc.splitTextToSize(p1Sub, p1W);
    doc.text(p1SubLines, p1X, y1);

    y1 += (p1SubLines.length * 4.0) + 4.0;

    // 4 Key Differentiators Cards (Spacious 28mm each)
    const diffs = [
      {
        num: '01',
        title: 'Cero Dolores de Cabeza',
        desc: 'Hablamos en tu idioma de negocio. Sin jerga técnica indescifrable ni procesos burocráticos.',
      },
      {
        num: '02',
        title: 'Presupuesto 100% Cerrado',
        desc: 'Lo que cotizamos es lo que pagas. Sin costos ocultos, sin sorpresas ni sobrecostos al final del mes.',
      },
      {
        num: '03',
        title: 'Código 100% Tuyo',
        desc: 'Eres el dueño absoluto del software, repositorios y servidores cloud. Cero licencias cautivas.',
      },
      {
        num: '04',
        title: 'Trato Directo Senior',
        desc: 'Atención personalizada y directa con los arquitectos que programan tu solución. Soporte vía WhatsApp.',
      },
    ];

    const dCardH = 28.0;
    diffs.forEach((d) => {
      doc.setFillColor(...COLOR_ICE_BG);
      doc.setDrawColor(...COLOR_CARD_BORDER);
      doc.setLineWidth(0.35);
      doc.roundedRect(p1X, y1, p1W, dCardH, 2.2, 2.2, 'FD');

      // Left Accent Pill in Lime Green
      doc.setFillColor(...COLOR_LIME);
      doc.roundedRect(p1X + 1.2, y1 + 2.5, 2.5, dCardH - 5.0, 1.2, 1.2, 'F');

      // Number badge
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLOR_TECH_BLUE);
      doc.text(d.num, p1X + 6.5, y1 + 6.2);

      // Title
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8.8);
      doc.setTextColor(...COLOR_NAVY_DARK);
      doc.text(d.title, p1X + 14.0, y1 + 6.2);

      // Desc
      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(...COLOR_BODY);
      const descLines = doc.splitTextToSize(d.desc, p1W - 10);
      doc.text(descLines, p1X + 6.5, y1 + 12.2);

      y1 += dCardH + 3.8;
    });

    // Bottom Quote Card in Panel 1
    doc.setFillColor(...COLOR_NAVY);
    doc.roundedRect(p1X, y1 + 1.0, p1W, 23.0, 2.5, 2.5, 'F');
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_LIME_BRIGHT);
    doc.text('«No vendemos horas de programación;', p1X + 6.0, y1 + 8.5);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('resolvemos cuellos de botella reales.»', p1X + 6.0, y1 + 13.5);
    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.0);
    doc.setTextColor(205, 225, 250);
    doc.text('Equipo de Ingeniería • M&M Tech House S.A.S.', p1X + 6.0, y1 + 18.5);

    // -----------------------------------------------------------------------
    // PANEL 2 (CENTRO - 100 mm): CONTRAPORTADA (Contacto, Confianza & Ficha)
    // -----------------------------------------------------------------------
    const p2X = 105.0;
    const p2W = 84.0;
    let y2 = 11.0;

    // Header badge
    doc.setFillColor(...COLOR_TECH_BLUE);
    doc.roundedRect(p2X, y2, 45.0, 5.5, 1.2, 1.2, 'F');
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.0);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('CONTACTO & CONFIANZA', p2X + 22.5, y2 + 3.9, { align: 'center' });

    y2 += 9.2;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('Hablemos de tu Proyecto', p2X, y2);

    y2 += 5.2;

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_MUTED);
    const p2Intro = 'Sin trámites burocráticos. Estamos a un mensaje de distancia:';
    const p2IntroLines = doc.splitTextToSize(p2Intro, p2W);
    doc.text(p2IntroLines, p2X, y2);

    y2 += (p2IntroLines.length * 4.0) + 4.0;

    // High Impact Offer Card with Lime Accent (Sesión Diagnóstica Gratuita)
    const diagH = 41.0;
    doc.setFillColor(...COLOR_NAVY);
    doc.roundedRect(p2X, y2, p2W, diagH, 3, 3, 'F');

    // Lime Accent Top Stripe
    doc.setFillColor(...COLOR_LIME);
    doc.roundedRect(p2X, y2, p2W, 2.0, 1.0, 1.0, 'F');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...COLOR_LIME_BRIGHT);
    doc.text('DIAGNÓSTICO 100% GRATUITO (30 MIN)', p2X + 6.5, y2 + 8.5);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLOR_WHITE);
    const diagDesc = 'Agenda una videollamada de 30 min con nuestros ingenieros senior. Diagnosticamos tu proceso y en 48 horas recibes tu cotización cerrada y hoja de ruta técnica.';
    const diagLines = doc.splitTextToSize(diagDesc, p2W - 12);
    doc.text(diagLines, p2X + 6.5, y2 + 15.5);

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_GOLD);
    doc.text('✓ Cero riesgo • Cotización fija garantizada', p2X + 6.5, y2 + 35.5);

    y2 += diagH + 6.0;

    // Canales Oficiales de Contacto Card
    const conCardH = 50.0;
    doc.setFillColor(...COLOR_ICE_BG);
    doc.setDrawColor(...COLOR_CARD_BORDER);
    doc.setLineWidth(0.35);
    doc.roundedRect(p2X, y2, p2W, conCardH, 2.5, 2.5, 'FD');

    // Left accent pill
    doc.setFillColor(...COLOR_NAVY);
    doc.roundedRect(p2X + 1.2, y2 + 2.5, 2.5, conCardH - 5.0, 1.2, 1.2, 'F');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('CANALES DE ATENCIÓN DIRECTA', p2X + 7.0, y2 + 7.0);

    const contactRows = [
      ['WhatsApp / Móvil:', '+57 (Atención Inmediata)'],
      ['Correo Oficial:', 'info@mmtechhouse.co'],
      ['Sitio Web:', 'mmtechhouse.co'],
      ['LinkedIn:', 'company/111298213'],
      ['GitHub:', 'M-M-Tech-House'],
    ];

    let rowY = y2 + 14.0;
    contactRows.forEach(([label, val]) => {
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLOR_NAVY_DARK);
      doc.text(label, p2X + 7.0, rowY);

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(7.6);
      doc.setTextColor(...COLOR_TECH_BLUE);
      const vLines = doc.splitTextToSize(val, p2W - 40);
      doc.text(vLines, p2X + 38.0, rowY);
      rowY += 6.6;
    });

    y2 += conCardH + 5.5;

    // Legal Information Card (Bottom Center)
    const legH = 41.0;
    doc.setFillColor(...COLOR_ICE_BG);
    doc.setDrawColor(...COLOR_NAVY);
    doc.setLineWidth(0.4);
    doc.roundedRect(p2X, y2, p2W, legH, 2.5, 2.5, 'FD');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('DATOS DE LA COMPAÑÍA', p2X + 6.5, y2 + 7.0);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_BODY);

    const legText = [
      'Razón Social: M&M TECH HOUSE S.A.S.',
      'NIT: 901363776-2',
      'Sede Principal: Cartagena de Indias, Bolívar, Colombia',
      'Dirección: Socorro, plan 554, MZ 101 LT 3',
      'Seguridad: Cifrado TLS/SSL & Ley 1581 de Protección de Datos',
    ];

    let legY = y2 + 13.5;
    legText.forEach((t) => {
      doc.text(t, p2X + 6.5, legY);
      legY += 5.0;
    });

    // -----------------------------------------------------------------------
    // PANEL 3 (DERECHA - 100 mm): PORTADA PRINCIPAL (Front Cover)
    // -----------------------------------------------------------------------
    const p3X = 205.0;
    const p3W = 84.0;
    let y3 = 9.0;

    // Header Logo & Branding inside the diagonal area
    if (logoBase64) {
      const logoW = 20.0;
      const logoH = 20.0 / 1.37; // ~14.6 mm
      doc.addImage(logoBase64, 'PNG', p3X, y3, logoW, logoH);

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(...COLOR_WHITE);
      doc.text('M&M TECH HOUSE', p3X + logoW + 3.0, y3 + 6.0);

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLOR_LIME_BRIGHT);
      doc.text('INGENIERÍA & SOFTWARE', p3X + logoW + 3.0, y3 + 10.8);

      y3 += Math.max(logoH, 15.0) + 7.0;
    } else {
      y3 += 16.0;
    }

    // Category Tag
    doc.setFillColor(...COLOR_ICE_BG);
    doc.setDrawColor(...COLOR_TECH_BLUE);
    doc.setLineWidth(0.3);
    doc.roundedRect(p3X, y3, 48.0, 5.0, 1.2, 1.2, 'FD');
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_TECH_BLUE);
    doc.text('BROCHURE DE SERVICIOS 2026', p3X + 24.0, y3 + 3.5, { align: 'center' });

    y3 += 8.5;

    // Gran Gancho / Headline (from Reference Image 3: "Tecnología que resuelve de verdad")
    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(11.0);
    doc.setTextColor(...COLOR_TECH_BLUE);
    doc.text('Tecnología que', p3X, y3);

    y3 += 6.0;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(15.5);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('RESUELVE DE VERDAD', p3X, y3);

    y3 += 5.2;

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLOR_BODY);
    const heroDesc = 'Soluciones simples, cercanas y a tu medida para hacer crecer tu negocio.';
    const heroDescLines = doc.splitTextToSize(heroDesc, p3W);
    doc.text(heroDescLines, p3X, y3);

    y3 += (heroDescLines.length * 4.0) + 4.0;

    // HERO PHOTO (Smiling Engineer with Laptop - Framed with Lime Accent)
    const photoW = p3W;
    const photoH = 46.0;
    if (personBase64) {
      // Photo shadow / backing frame
      doc.setFillColor(...COLOR_LIME);
      doc.roundedRect(p3X + 1.2, y3 + 1.2, photoW, photoH, 2.5, 2.5, 'F');

      // White photo container border
      doc.setFillColor(...COLOR_WHITE);
      doc.roundedRect(p3X, y3, photoW, photoH, 2.5, 2.5, 'F');

      // Actual Image
      doc.addImage(personBase64, 'JPEG', p3X + 1.0, y3 + 1.0, photoW - 2.0, photoH - 2.0);

      // Floating Badge on photo corner (like in the brochure reference)
      doc.setFillColor(...COLOR_NAVY);
      doc.roundedRect(p3X + photoW - 32.0, y3 + photoH - 7.5, 30.0, 6.0, 1.2, 1.2, 'F');
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(6.5);
      doc.setTextColor(...COLOR_LIME_BRIGHT);
      doc.text('✓ Soluciones Reales', p3X + photoW - 17.0, y3 + photoH - 3.5, { align: 'center' });

      y3 += photoH + 5.5;
    } else {
      y3 += 6.0;
    }

    // SLOGAN DESTACADO OFICIAL (Subrayado y enmarcado con presencia visual)
    const sloganH = 19.0;
    doc.setFillColor(...COLOR_NAVY);
    doc.roundedRect(p3X, y3, p3W, sloganH, 2.2, 2.2, 'F');

    // Inner top accent line in Lime Green
    doc.setFillColor(...COLOR_LIME);
    doc.rect(p3X + 2.0, y3, p3W - 4.0, 1.4, 'F');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_LIME_BRIGHT);
    doc.text('NUESTRO LEMA & COMPROMISO:', p3X + 5.0, y3 + 6.0);

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('«Tecnología simple y a tu medida»', p3X + 5.0, y3 + 14.0);

    y3 += sloganH + 5.5;

    // 3 Service Badges from Image 3 (Bottom of Cover)
    const coverPills = [
      '</>  Desarrollo de Software a la Medida',
      '🗨️  Consultoría Tecnológica Senior',
      '⚙️  Mantenimiento y Soporte IT Continuo',
    ];

    coverPills.forEach((cp) => {
      doc.setFillColor(...COLOR_ICE_BG);
      doc.setDrawColor(...COLOR_CARD_BORDER);
      doc.setLineWidth(0.3);
      doc.roundedRect(p3X, y3, p3W, 7.2, 1.4, 1.4, 'FD');

      doc.setFillColor(...COLOR_LIME);
      doc.circle(p3X + 3.8, y3 + 3.6, 1.1, 'F');

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLOR_NAVY_DARK);
      doc.text(cp, p3X + 7.5, y3 + 4.8);

      y3 += 9.0;
    });

    y3 += 2.0;

    // Bottom Open Indicator (Lime Green Button)
    doc.setFillColor(...COLOR_LIME);
    doc.roundedRect(p3X, y3, p3W, 9.5, 1.8, 1.8, 'F');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('DESPLIEGA PARA DESCUBRIR TU SOLUCIÓN ➔', p3X + (p3W / 2), y3 + 6.2, { align: 'center' });
  }

  // =========================================================================
  // PAGE 2: CARA INTERIOR (Desplegable completo de 3 paneles continuos)
  // Panel 4 (X: 0..100 mm): El Dolor Común (¿Te suena familiar?)
  // Panel 5 (X: 100..200 mm): Las 5 Soluciones Oficiales (Banner M&M + Laptop)
  // Panel 6 (X: 200..297 mm): El Siguiente Paso (3 Pasos + Gran CTA & Oferta)
  // =========================================================================
  function renderInterior() {
    doc.addPage('a4', 'landscape');

    // Page canvas background
    doc.setFillColor(253, 254, 255);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    // Continuous Top Diagonal Tech Banner across the entire interior spread!
    doc.setFillColor(...COLOR_NAVY);
    doc.rect(0, 0, pageWidth, 4.0, 'F');
    doc.setFillColor(...COLOR_LIME);
    doc.rect(0, 4.0, pageWidth, 1.2, 'F');

    // Bottom brand accent bar
    doc.setFillColor(...COLOR_NAVY);
    doc.rect(0, pageHeight - 3.2, pageWidth, 3.2, 'F');
    doc.setFillColor(...COLOR_LIME);
    doc.rect(0, pageHeight - 4.5, pageWidth, 1.3, 'F');

    drawFoldGuides(100, 200);

    // -----------------------------------------------------------------------
    // PANEL 4 (IZQUIERDA - 100 mm): EL DOLOR COMÚN
    // -----------------------------------------------------------------------
    const p4X = 8.0;
    const p4W = 84.0;
    let y4 = 11.5;

    // Mini pill header
    doc.setFillColor(...COLOR_RED_WARN);
    doc.roundedRect(p4X, y4, 40.0, 5.5, 1.2, 1.2, 'F');
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.0);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('EL DOLOR COMÚN', p4X + 20.0, y4 + 3.9, { align: 'center' });

    y4 += 9.5;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('¿Te Suena Familiar?', p4X, y4);

    y4 += 5.2;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_TECH_BLUE);
    const p4Sub = 'Problemas típicos que frenan a negocios rentables cada semana:';
    const p4SubLines = doc.splitTextToSize(p4Sub, p4W);
    doc.text(p4SubLines, p4X, y4);

    y4 += (p4SubLines.length * 4.0) + 4.0;

    // 4 Pain Points Cards (Spacious 28mm height each!)
    const pains = [
      {
        tag: 'EL INFIERNO DE EXCEL',
        title: 'Hojas de Cálculo Infinitas',
        desc: 'Procesos críticos atados a archivos que se dañan, desincronizan y dependen de que una sola persona no falte.',
      },
      {
        tag: 'PÉRDIDA DE CLIENTES 24/7',
        title: 'Atención Lenta en WhatsApp',
        desc: 'Prospectos que escriben fuera de horario o fines de semana y se van a la competencia por no recibir respuesta.',
      },
      {
        tag: 'HERRAMIENTAS GENÉRICAS',
        title: 'Software Rígido en Dólares',
        desc: 'Pagas mensualidades caras por plataformas complejas de las que solo usas el 10% y no se adaptan a tu operación.',
      },
      {
        tag: 'FALTA DE CONTROL',
        title: 'Ceguera de Operación Real',
        desc: 'No saber con certeza cuánto inventario queda, qué pedidos salieron o cuánto dinero ganaste en el día.',
      },
    ];

    const painCardH = 28.0;
    pains.forEach((p) => {
      doc.setFillColor(...COLOR_RED_BG);
      doc.setDrawColor(254, 202, 202); // Soft red border
      doc.setLineWidth(0.35);
      doc.roundedRect(p4X, y4, p4W, painCardH, 2.2, 2.2, 'FD');

      // Left Accent Pill in warning red
      doc.setFillColor(...COLOR_RED_WARN);
      doc.roundedRect(p4X + 1.2, y4 + 2.5, 2.4, painCardH - 5.0, 1.2, 1.2, 'F');

      // Tag
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.0);
      doc.setTextColor(220, 38, 38);
      doc.text(p.tag, p4X + 6.5, y4 + 5.8);

      // Title
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8.8);
      doc.setTextColor(...COLOR_NAVY_DARK);
      doc.text(p.title, p4X + 6.5, y4 + 10.8);

      // Desc
      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(...COLOR_BODY);
      const descLines = doc.splitTextToSize(p.desc, p4W - 10);
      doc.text(descLines, p4X + 6.5, y4 + 16.2);

      y4 += painCardH + 3.8;
    });

    // Bottom Reassurance Card
    doc.setFillColor(...COLOR_NAVY);
    doc.roundedRect(p4X, y4 + 1.0, p4W, 23.0, 2.5, 2.5, 'F');
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_LIME_BRIGHT);
    doc.text('¿La buena noticia?', p4X + 6.0, y4 + 8.5);
    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_WHITE);
    const reaText = 'Cualquiera de estos problemas se puede solucionar en semanas con software a tu medida. Sin enredos.';
    const reaLines = doc.splitTextToSize(reaText, p4W - 10);
    doc.text(reaLines, p4X + 6.0, y4 + 13.5);

    // -----------------------------------------------------------------------
    // PANEL 5 (CENTRO - 100 mm): LA SOLUCIÓN / 5 LÍNEAS DE SERVICIO (Image 2)
    // -----------------------------------------------------------------------
    const p5X = 108.0;
    const p5W = 84.0;
    let y5 = 11.5;

    // Header badge (Lime Green)
    doc.setFillColor(...COLOR_LIME);
    doc.roundedRect(p5X, y5, 48.0, 5.5, 1.2, 1.2, 'F');
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.0);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('LO QUE HACEMOS POR TI', p5X + 24.0, y5 + 3.9, { align: 'center' });

    y5 += 9.5;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('Tecnología a tu Medida', p5X, y5);

    y5 += 5.2;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_TECH_BLUE);
    const p5Sub = '5 líneas de solución oficiales (Banner M&M):';
    const p5SubLines = doc.splitTextToSize(p5Sub, p5W);
    doc.text(p5SubLines, p5X, y5);

    y5 += (p5SubLines.length * 4.0) + 4.0;

    // 5 Official Service Cards with Lime Icon Badges (from Facebook Banner Reference!)
    const caps = [
      {
        badge: '</>',
        title: 'Software a la Medida & ERPs',
        desc: 'Sistemas que controlan inventarios, órdenes y facturación adaptados con precisión milimétrica a tu operación.',
      },
      {
        badge: '📱',
        title: 'Aplicativos Móviles (iOS & Android)',
        desc: 'Apps nativas y fluidas para que tus clientes compren o tu equipo de campo opere desde cualquier lugar.',
      },
      {
        badge: '🛡️',
        title: 'Sitios Web Profesionales & E-Comm',
        desc: 'Plataformas ultrarrápidas y tiendas virtuales con pasarelas de pago que convierten visitas en ventas reales.',
      },
      {
        badge: '🧠',
        title: 'Inteligencia Artificial & WhatsApp',
        desc: 'Agentes conversacionales 24/7 que cierran ventas, atienden consultas y leen facturas con OCR automatizado.',
      },
      {
        badge: '🏠',
        title: 'Domótica & Internet de las Cosas',
        desc: 'Telemetría y control remoto de sensores, accesos y maquinaria física conectados directamente a tu software.',
      },
    ];

    const capCardH = 22.0;
    caps.forEach((c) => {
      doc.setFillColor(...COLOR_ICE_BG);
      doc.setDrawColor(...COLOR_CARD_BORDER);
      doc.setLineWidth(0.35);
      doc.roundedRect(p5X, y5, p5W, capCardH, 2.0, 2.0, 'FD');

      // Left Accent Pill in Lime Green
      doc.setFillColor(...COLOR_LIME);
      doc.roundedRect(p5X + 1.2, y5 + 2.0, 2.4, capCardH - 4.0, 1.2, 1.2, 'F');

      // Icon / Badge Pill
      doc.setFillColor(...COLOR_NAVY);
      doc.roundedRect(p5X + 5.5, y5 + 3.0, 6.0, 5.0, 1.0, 1.0, 'F');
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(6.5);
      doc.setTextColor(...COLOR_LIME_BRIGHT);
      doc.text(c.badge, p5X + 8.5, y5 + 6.6, { align: 'center' });

      // Title
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(...COLOR_NAVY_DARK);
      doc.text(c.title, p5X + 13.5, y5 + 6.6);

      // Desc
      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLOR_BODY);
      const descLines = doc.splitTextToSize(c.desc, p5W - 10);
      doc.text(descLines, p5X + 5.5, y5 + 11.5);

      y5 += capCardH + 2.8;
    });

    // LAPTOP DASHBOARD PREVIEW PHOTO (Embedded inside Panel 5 bottom)
    const lapW = p5W;
    const lapH = 34.0;
    if (laptopBase64) {
      // Container card with border
      doc.setFillColor(...COLOR_WHITE);
      doc.setDrawColor(...COLOR_CARD_BORDER);
      doc.setLineWidth(0.35);
      doc.roundedRect(p5X, y5 + 1.0, lapW, lapH, 2.0, 2.0, 'FD');

      // Laptop Image
      doc.addImage(laptopBase64, 'JPEG', p5X + 1.0, y5 + 2.0, lapW - 2.0, lapH - 7.5);

      // Bottom caption pill
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(6.6);
      doc.setTextColor(...COLOR_TECH_BLUE);
      doc.text('Plataformas intuitivas diseñadas para operar sin fricción', p5X + (lapW / 2), y5 + lapH - 1.5, { align: 'center' });
    }

    // -----------------------------------------------------------------------
    // PANEL 6 (DERECHA - 97 mm): EL SIGUIENTE PASO / GRAN LLAMADO A LA ACCIÓN
    // -----------------------------------------------------------------------
    const p6X = 208.0;
    const p6W = 81.0;
    let y6 = 11.5;

    // Header badge
    doc.setFillColor(...COLOR_TECH_BLUE);
    doc.roundedRect(p6X, y6, 46.0, 5.5, 1.2, 1.2, 'F');
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.0);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('EL SIGUIENTE PASO', p6X + 23.0, y6 + 3.9, { align: 'center' });

    y6 += 9.5;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('¿Y Si Empezamos Hoy?', p6X, y6);

    y6 += 5.2;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_TECH_BLUE);
    const p6Sub = 'Un proceso transparente en 3 pasos sencillos:';
    const p6SubLines = doc.splitTextToSize(p6Sub, p6W);
    doc.text(p6SubLines, p6X, y6);

    y6 += (p6SubLines.length * 4.0) + 4.0;

    // 3 Step Process Cards (27.0mm height each!)
    const steps = [
      {
        step: 'PASO 1',
        title: 'Café Diagnóstico (30 Min)',
        desc: 'Nos cuentas tu problema o idea sin palabras raras. Queremos entender tu negocio, no impresionarte con jerga.',
      },
      {
        step: 'PASO 2',
        title: 'Hoja de Ruta en 48 Horas',
        desc: 'Recibes el plan exacto de cómo construirlo y una cotización cerrada en pesos colombianos. Cero sorpresas.',
      },
      {
        step: 'PASO 3',
        title: 'Entregas Cada 15 Días',
        desc: 'Ves y pruebas avances funcionales cada dos semanas. Tienes control y visibilidad total desde el primer sprint.',
      },
    ];

    const stepCardH = 26.5;
    steps.forEach((s) => {
      doc.setFillColor(...COLOR_ICE_BG);
      doc.setDrawColor(...COLOR_CARD_BORDER);
      doc.setLineWidth(0.35);
      doc.roundedRect(p6X, y6, p6W, stepCardH, 2.2, 2.2, 'FD');

      // Left Accent Pill
      doc.setFillColor(...COLOR_LIME);
      doc.roundedRect(p6X + 1.2, y6 + 2.5, 2.4, stepCardH - 5.0, 1.2, 1.2, 'F');

      // Step Tag
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.0);
      doc.setTextColor(...COLOR_TECH_BLUE);
      doc.text(s.step, p6X + 6.0, y6 + 5.8);

      // Title
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8.6);
      doc.setTextColor(...COLOR_NAVY_DARK);
      doc.text(s.title, p6X + 19.0, y6 + 5.8);

      // Desc
      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(7.4);
      doc.setTextColor(...COLOR_BODY);
      const descLines = doc.splitTextToSize(s.desc, p6W - 9);
      doc.text(descLines, p6X + 6.0, y6 + 11.5);

      y6 += stepCardH + 3.5;
    });

    // GRAN LLAMADO A LA ACCIÓN (Empático y con Sello de Oferta)
    const ctaBoxH = 49.0;
    doc.setFillColor(...COLOR_NAVY);
    doc.roundedRect(p6X, y6 + 1.0, p6W, ctaBoxH, 3, 3, 'F');

    // Floating Offer Badge inside CTA Box (inspired by Reference 1 diamond badge)
    doc.setFillColor(...COLOR_LIME);
    doc.roundedRect(p6X + 6.0, y6 + 4.5, 42.0, 5.0, 1.0, 1.0, 'F');
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('DIAGNÓSTICO 100% GRATIS', p6X + 27.0, y6 + 8.0, { align: 'center' });

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('¿HABLAMOS HOY?', p6X + (p6W / 2), y6 + 15.5, { align: 'center' });

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(225, 238, 252);
    const ctaInvitation = 'No te quedes con la duda de si tu problema tiene solución. Escríbenos directamente por WhatsApp o correo. Te asesoramos con total cercanía.';
    const ctaInvLines = doc.splitTextToSize(ctaInvitation, p6W - 10);
    doc.text(ctaInvLines, p6X + 5.0, y6 + 21.0);

    // Lime Green Action Button inside CTA box
    const btnY = y6 + 35.5;
    doc.setFillColor(...COLOR_LIME);
    doc.roundedRect(p6X + 6.0, btnY, p6W - 12.0, 9.0, 2.0, 2.0, 'F');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('✉ info@mmtechhouse.co  •  mmtechhouse.co', p6X + (p6W / 2), btnY + 5.8, { align: 'center' });

    // Slogan de Cierre al pie
    y6 += ctaBoxH + 4.5;
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('M&M TECH HOUSE S.A.S.', p6X + (p6W / 2), y6 + 4.0, { align: 'center' });
    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('«Tecnología simple y a tu medida»', p6X + (p6W / 2), y6 + 8.2, { align: 'center' });
  }

  // BUILD 2 PAGES OF THE TRIFOLD
  renderExterior();
  renderInterior();

  // Save to root and public/ directories
  const outPathRoot = path.join(__dirname, 'Triptico_Brochure_MM_Tech_House.pdf');
  const outPathPublic = path.join(__dirname, 'public/Triptico_Brochure_MM_Tech_House.pdf');

  const buffer = Buffer.from(doc.output('arraybuffer'));
  fs.writeFileSync(outPathRoot, buffer);
  fs.writeFileSync(outPathPublic, buffer);

  console.log('Tríptico Brochure PDF generado exitosamente:');
  console.log(`- ${outPathRoot} (${(buffer.length / 1024).toFixed(1)} KB)`);
  console.log(`- ${outPathPublic} (${(buffer.length / 1024).toFixed(1)} KB)`);
}

generateTripticoPDF();
