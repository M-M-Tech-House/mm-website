const fs = require('fs');
const path = require('path');
const { jsPDF } = require('jspdf');

/**
 * GENERADOR DE BROCHURE TRÍPTICO COMERCIAL OFICIAL
 * M&M TECH HOUSE S.A.S.
 * 
 * Formato: A4 Horizontal (297 mm x 210 mm)
 * Modelo fiel a la referencia gráfica:
 * - Diseño limpio, minimalista, espacioso y elegante (sin sobrecarga de texto)
 * - Fotos 100% proporcionales (aspect ratio 1:1 estricto, sin deformación)
 * - Marco romboidal (diamante con esquinas redondeadas y borde blanco)
 * - Cortes geométricos diagonales en Azul Marino y Cyan
 * - Insignia flotante en diamante: "DIAGNÓSTICO 100% GRATIS"
 * - Slogan oficial: "Tecnología simple y a tu medida"
 */
function generateTripticoPDF() {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4', // 297 x 210 mm
  });

  // Tipografía Montserrat oficial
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
  doc.setLineHeightFactor(1.35);

  const pageWidth = 297;
  const pageHeight = 210;

  // Paleta de Color Corporativa (Basada fielmente en la referencia)
  const COLOR_NAVY = [30, 58, 138];          // #1e3a8a Deep Navy
  const COLOR_NAVY_DARK = [15, 23, 42];      // #0f172a Dark Slate
  const COLOR_TECH_BLUE = [2, 132, 199];     // #0284c7 Vibrant Cyan / Tech Blue
  const COLOR_TECH_ROYAL = [37, 99, 235];    // #2563eb Royal Blue
  const COLOR_LIME = [156, 199, 61];         // #9cc73d Circuit Roof Lime Green
  const COLOR_LIME_BRIGHT = [163, 230, 53];  // #a3e635 Bright Lime
  const COLOR_TEXT_HEAD = [15, 23, 42];      // #0f172a
  const COLOR_TEXT_BODY = [71, 85, 105];     // #475569 Slate Muted Text
  const COLOR_WHITE = [255, 255, 255];
  const COLOR_BORDER = [226, 232, 240];

  // Carga de imágenes en Base64
  const logoPath = path.join(__dirname, 'public/images/logo.png');
  const diamondPersonPath = path.join(__dirname, 'public/images/brochure-person-diamond.png');
  const diamondBadgePath = path.join(__dirname, 'public/images/brochure-diamond-badge.png');
  const insideWavePath = path.join(__dirname, 'public/images/brochure-inside-wave.png');

  let logoBase64 = null;
  if (fs.existsSync(logoPath)) {
    logoBase64 = 'data:image/png;base64,' + fs.readFileSync(logoPath).toString('base64');
  }

  let personDiamondBase64 = null;
  if (fs.existsSync(diamondPersonPath)) {
    personDiamondBase64 = 'data:image/png;base64,' + fs.readFileSync(diamondPersonPath).toString('base64');
  }

  let badgeDiamondBase64 = null;
  if (fs.existsSync(diamondBadgePath)) {
    badgeDiamondBase64 = 'data:image/png;base64,' + fs.readFileSync(diamondBadgePath).toString('base64');
  }

  let insideWaveBase64 = null;
  if (fs.existsSync(insideWavePath)) {
    insideWaveBase64 = 'data:image/png;base64,' + fs.readFileSync(insideWavePath).toString('base64');
  }

  // Guías de doblado discretas (arriba y abajo)
  function drawFoldGuides(x1, x2) {
    doc.setDrawColor(215, 225, 238);
    doc.setLineWidth(0.35);
    doc.setLineDashPattern([1.5, 2.5], 0);

    doc.line(x1, 0, x1, 5.0);
    doc.line(x2, 0, x2, 5.0);
    doc.line(x1, pageHeight - 5.0, x1, pageHeight);
    doc.line(x2, pageHeight - 5.0, x2, pageHeight);

    doc.setLineDashPattern([], 0);
  }

  // =========================================================================
  // HOJA 1: CARA EXTERIOR (Flap Izquierdo, Contraportada Central, Portada Derecha)
  // Panel 1 (0..97 mm): Sobre Nosotros (Regarding Our Business)
  // Panel 2 (97..197 mm): Contáctanos (Contiguity Us)
  // Panel 3 (197..297 mm): Portada Principal (Explore Your Business Potential)
  // =========================================================================
  function renderExterior() {
    // Fondo blanco puro impecable
    doc.setFillColor(...COLOR_WHITE);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    // -----------------------------------------------------------------------
    // ELEMENTOS GEOMÉTRICOS DIAGONALES (Basados en el modelo de referencia)
    // -----------------------------------------------------------------------
    // Portada (Panel 3: 197-297 mm):
    // 1. Corte superior azul rey / azul marino
    doc.setFillColor(...COLOR_TECH_BLUE);
    doc.triangle(197, 0, 297, 0, 297, 36, 'F');
    doc.setFillColor(...COLOR_NAVY);
    doc.triangle(197, 0, 297, 0, 197, 24, 'F');

    // 2. Acento diagonal azul oscuro en el borde derecho junto al diamante
    doc.setFillColor(...COLOR_NAVY);
    doc.triangle(275, 42, 297, 28, 297, 72, 'F');

    // Panel 1 y 2 (Solapa y Contraportada):
    // Franja diagonal inferior azul marino que sube desde el panel 1 hacia el panel 2
    // Polígono inferior Panel 1 & 2
    doc.setFillColor(...COLOR_NAVY);
    doc.triangle(0, 172, 78, 126, 78, 168, 'F');
    doc.rect(0, 168, 78, 42, 'F');
    doc.triangle(78, 126, 128, 98, 78, 168, 'F');
    doc.triangle(128, 98, 128, 168, 78, 168, 'F');
    doc.rect(78, 168, 50, 42, 'F');

    // Acento redondeado cian/celeste en la punta (como en la referencia)
    doc.setFillColor(...COLOR_TECH_BLUE);
    doc.circle(76, 132, 9, 'F');

    // Guías de doblado (X: 97 mm y 197 mm)
    drawFoldGuides(97, 197);

    // -----------------------------------------------------------------------
    // PANEL 1: SOLAPA INTERIOR (Izquierda - 97 mm de ancho)
    // Modelo: "Regarding Our Business" (Limpio y Espacioso)
    // -----------------------------------------------------------------------
    const p1X = 14.0;
    const p1W = 70.0;
    let y1 = 28.0;

    // Título con línea de subrayado corta
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13.0);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('Sobre Nosotros', p1X, y1);

    // Línea de subrayado corta
    doc.setFillColor(...COLOR_NAVY);
    doc.rect(p1X, y1 + 2.5, 16.0, 1.0, 'F');

    y1 += 12.0;

    // Párrafo introductorio conciso
    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_TEXT_BODY);
    const p1Intro = 'En M&M Tech House diseñamos y construimos software exclusivo que optimiza operaciones, automatiza tareas repetitivas y acelera el crecimiento de tu empresa.';
    const p1IntroLines = doc.splitTextToSize(p1Intro, p1W);
    doc.text(p1IntroLines, p1X, y1);

    y1 += (p1IntroLines.length * 4.6) + 10.0;

    // 3 Viñetas limpias con cuadrados azules
    const p1Bullets = [
      {
        title: 'Software a la Medida',
        desc: 'Sistemas y ERPs creados exactamente para tus procesos.',
      },
      {
        title: 'Consultoría Senior',
        desc: 'Acompañamiento cercano y práctico, sin jerga técnica.',
      },
      {
        title: 'Soporte Continuo',
        desc: 'Código 100% de tu propiedad y garantía de estabilidad.',
      },
    ];

    p1Bullets.forEach((b) => {
      // Cuadrado viñeta azul
      doc.setFillColor(...COLOR_TECH_BLUE);
      doc.rect(p1X, y1 - 2.8, 2.4, 2.4, 'F');

      // Título
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(...COLOR_TEXT_HEAD);
      doc.text(b.title, p1X + 5.5, y1);

      // Descripción
      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(7.4);
      doc.setTextColor(...COLOR_TEXT_BODY);
      const bDescLines = doc.splitTextToSize(b.desc, p1W - 6);
      doc.text(bDescLines, p1X + 5.5, y1 + 4.2);

      y1 += 14.5;
    });

    // -----------------------------------------------------------------------
    // PANEL 2: CONTRAPORTADA (Centro - 100 mm de ancho)
    // Modelo: "Contiguity Us" (Limpio y Espacioso)
    // -----------------------------------------------------------------------
    const p2X = 112.0;
    const p2W = 72.0;
    let y2 = 28.0;

    // Título con línea de subrayado corta
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13.0);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('Contáctanos', p2X, y2);

    doc.setFillColor(...COLOR_NAVY);
    doc.rect(p2X, y2 + 2.5, 16.0, 1.0, 'F');

    y2 += 11.0;

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_TEXT_BODY);
    const p2Intro = 'Estamos listos para escuchar tu idea y analizar tu operación:';
    const p2IntroLines = doc.splitTextToSize(p2Intro, p2W);
    doc.text(p2IntroLines, p2X, y2);

    y2 += 12.0;

    // 4 Canales limpios con iconos
    const contacts = [
      { icon: '📞', label: '+57 (Atención Inmediata)', sub: 'WhatsApp y Llamadas' },
      { icon: '🌐', label: 'mmtechhouse.co', sub: 'Visita Nuestro Sitio Web' },
      { icon: '📍', label: 'Cartagena de Indias, Col.', sub: 'Sede Principal' },
      { icon: '✉️', label: 'info@mmtechhouse.co', sub: 'Correo Oficial' },
    ];

    contacts.forEach((c) => {
      // Icono cuadrado azul
      doc.setFillColor(...COLOR_TECH_BLUE);
      doc.roundedRect(p2X, y2 - 3.2, 5.5, 5.5, 1.0, 1.0, 'F');

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLOR_TEXT_HEAD);
      doc.text(c.label, p2X + 8.5, y2);

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(...COLOR_TEXT_BODY);
      doc.text(c.sub, p2X + 8.5, y2 + 4.0);

      y2 += 12.5;
    });

    // Ficha Legal / Confianza
    y2 += 8.0;
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('M&M TECH HOUSE S.A.S.', p2X, y2);
    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_TEXT_BODY);
    doc.text('NIT: 901363776-2 • Cartagena, Colombia', p2X, y2 + 4.2);
    doc.text('Seguridad SSL • Acuerdos de Confidencialidad NDA', p2X, y2 + 8.2);

    // Slogan de marca al pie
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_TECH_BLUE);
    doc.text('«Tecnología simple y a tu medida»', p2X, y2 + 15.0);

    // -----------------------------------------------------------------------
    // PANEL 3: PORTADA PRINCIPAL (Derecha - 100 mm de ancho)
    // Modelo: Fiel a la portada de la imagen de referencia
    // -----------------------------------------------------------------------
    const p3X = 208.0;
    const p3W = 78.0;

    // LOGO en la esquina superior izquierda de la portada (en el área azul)
    if (logoBase64) {
      const logoW = 22.0;
      const logoH = 22.0 / 1.37; // ~16 mm
      doc.addImage(logoBase64, 'PNG', p3X - 2.0, 7.0, logoW, logoH);

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(10.0);
      doc.setTextColor(...COLOR_WHITE);
      doc.text('M&M TECH HOUSE', p3X + logoW + 2.0, 13.5);

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(6.8);
      doc.setTextColor(...COLOR_LIME_BRIGHT);
      doc.text('INGENIERÍA & SOFTWARE', p3X + logoW + 2.0, 18.0);
    }

    // FOTO DEL PROFESIONAL EN MARCO DE DIAMANTE (1:1 ESTRICTO SIN DEFORMACIÓN)
    // 600x600 PNG con transparencia y borde blanco integrado
    const diamondSize = 62.0; // 62 x 62 mm (Cuadrado perfecto, aspecto 1:1)
    const diamondX = p3X + 7.0;
    const diamondY = 40.0;

    if (personDiamondBase64) {
      doc.addImage(personDiamondBase64, 'PNG', diamondX, diamondY, diamondSize, diamondSize);
    }

    // TIPOGRAFÍA COMERCIAL DE LA PORTADA (Copia fiel del modelo de referencia)
    // "Explore" (cursiva/acento celeste)
    // "Your Hidden" (negrita azul oscuro)
    // "BUSINESS Potential" (negrita grande azul oscuro)
    let y3Text = 114.0;

    // Línea 1: Acento azul celeste
    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(14.0);
    doc.setTextColor(...COLOR_TECH_BLUE);
    doc.text('Descubre', p3X, y3Text);

    y3Text += 6.5;

    // Línea 2: El Potencial de
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(12.5);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('El Potencial de', p3X, y3Text);

    y3Text += 7.5;

    // Línea 3: TU NEGOCIO (Gran Titular Impactante)
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(19.0);
    doc.setTextColor(...COLOR_NAVY_DARK);
    doc.text('TU NEGOCIO', p3X, y3Text);

    y3Text += 6.5;

    // Línea 4: CON SOFTWARE A MEDIDA
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(11.0);
    doc.setTextColor(...COLOR_TECH_BLUE);
    doc.text('CON SOFTWARE A MEDIDA', p3X, y3Text);

    y3Text += 4.5;

    // Línea de subrayado horizontal de acento (como en la referencia)
    doc.setFillColor(...COLOR_TECH_BLUE);
    doc.rect(p3X, y3Text, 28.0, 1.2, 'F');

    y3Text += 7.0;

    // Párrafo conciso de invitación
    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_TEXT_BODY);
    const p3Desc = 'Soluciones tecnológicas simples, cercanas y a tu medida para hacer crecer tu empresa sin complicaciones técnicas.';
    const p3DescLines = doc.splitTextToSize(p3Desc, p3W);
    doc.text(p3DescLines, p3X, y3Text);

    y3Text += (p3DescLines.length * 4.3) + 7.0;

    // Sello Oficial de Lema
    doc.setFillColor(...COLOR_NAVY);
    doc.roundedRect(p3X, y3Text, p3W, 10.0, 2.0, 2.0, 'F');

    // Acento verde lima
    doc.setFillColor(...COLOR_LIME);
    doc.roundedRect(p3X + 1.2, y3Text + 1.2, 2.4, 7.6, 1.0, 1.0, 'F');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('«Tecnología simple y a tu medida»', p3X + 6.0, y3Text + 6.6);
  }

  // =========================================================================
  // HOJA 2: CARA INTERIOR (Desplegable Panorámico de 3 Paneles)
  // Panel 4 (0..100 mm): Nuestras Soluciones (Our Utility)
  // Panel 5 (100..200 mm): ¿Por Qué Elegirnos? (Why Choose Us?)
  // Panel 6 (200..297 mm): Hablemos Hoy (Thank You / Gran Invitación)
  // =========================================================================
  function renderInterior() {
    doc.addPage('a4', 'landscape');

    // Fondo blanco puro
    doc.setFillColor(...COLOR_WHITE);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    // Gráfico de onda / horizonte tech superior (desde el centro hacia la derecha)
    // Cubre Paneles 5 y 6 en la mitad superior, tal como en la referencia
    if (insideWaveBase64) {
      // 180 mm ancho x 85 mm alto
      doc.addImage(insideWaveBase64, 'PNG', 110, 0, 187, 86);
    }

    // Acento angular azul inferior en Panel 4 (izquierdo)
    doc.setFillColor(...COLOR_NAVY);
    doc.triangle(0, 172, 78, 126, 78, 168, 'F');
    doc.rect(0, 168, 78, 42, 'F');
    doc.triangle(78, 126, 110, 106, 78, 168, 'F');
    doc.triangle(110, 106, 110, 168, 78, 168, 'F');
    doc.rect(78, 168, 32, 42, 'F');

    // Acento redondeado cian/celeste
    doc.setFillColor(...COLOR_TECH_BLUE);
    doc.circle(76, 132, 9, 'F');

    // INSIGNIA FLOTANTE EN DIAMANTE: "DIAGNÓSTICO 100% GRATIS"
    // Ubicada exactamente en el pliegue entre el Panel 5 y Panel 6 (X: 182, Y: 56)
    // Tamaño 1:1 estricto (38 mm x 38 mm)
    if (badgeDiamondBase64) {
      doc.addImage(badgeDiamondBase64, 'PNG', 182, 56, 38, 38);
    }

    // Guías de doblado (X: 100 mm y 200 mm)
    drawFoldGuides(100, 200);

    // -----------------------------------------------------------------------
    // PANEL 4: NUESTRAS SOLUCIONES (Izquierda - 100 mm de ancho)
    // Modelo: "Our Utility"
    // -----------------------------------------------------------------------
    const p4X = 14.0;
    const p4W = 76.0;
    let y4 = 28.0;

    // Título con subrayado
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13.0);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('Nuestras Soluciones', p4X, y4);

    doc.setFillColor(...COLOR_NAVY);
    doc.rect(p4X, y4 + 2.5, 16.0, 1.0, 'F');

    y4 += 11.0;

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_TEXT_BODY);
    const p4Intro = 'Herramientas digitales diseñadas para resolver cuellos de botella y potenciar tu operación diaria:';
    const p4IntroLines = doc.splitTextToSize(p4Intro, p4W);
    doc.text(p4IntroLines, p4X, y4);

    y4 += (p4IntroLines.length * 4.4) + 8.0;

    // 3 Soluciones destacadas
    const solutions = [
      {
        title: 'Software a la Medida & ERPs',
        desc: 'Control integral de inventarios, pedidos y facturación adaptado con precisión milimétrica.',
      },
      {
        title: 'Aplicativos Móviles & Web',
        desc: 'Plataformas intuitivas y fluidas que conectan con tus clientes y convierten visitantes en ventas.',
      },
      {
        title: 'Automatización & WhatsApp AI',
        desc: 'Atención 24/7 y lectura automática de órdenes para eliminar tareas manuales repetitivas.',
      },
    ];

    solutions.forEach((s) => {
      // Cuadrado viñeta azul
      doc.setFillColor(...COLOR_TECH_BLUE);
      doc.rect(p4X, y4 - 2.8, 2.4, 2.4, 'F');

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(...COLOR_TEXT_HEAD);
      doc.text(s.title, p4X + 5.5, y4);

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(7.4);
      doc.setTextColor(...COLOR_TEXT_BODY);
      const sDescLines = doc.splitTextToSize(s.desc, p4W - 6);
      doc.text(sDescLines, p4X + 5.5, y4 + 4.2);

      y4 += 16.0;
    });

    // -----------------------------------------------------------------------
    // PANEL 5: ¿POR QUÉ ELEGIRNOS? (Centro - 100 mm de ancho)
    // Modelo: "Why Choose Us?" (Parte inferior del panel central)
    // -----------------------------------------------------------------------
    const p5X = 114.0;
    const p5W = 72.0;
    let y5 = 118.0;

    // Título con subrayado
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13.0);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('¿Por Qué Elegirnos?', p5X, y5);

    doc.setFillColor(...COLOR_NAVY);
    doc.rect(p5X, y5 + 2.5, 16.0, 1.0, 'F');

    y5 += 11.0;

    // 3 Razones contundentes con viñetas azules
    const reasons = [
      'Presupuesto 100% cerrado y sin sobrecostos ocultos.',
      'Entregables funcionales cada 15 días con pruebas reales.',
      'Código 100% propio y trato directo con ingenieros senior.',
    ];

    reasons.forEach((r) => {
      doc.setFillColor(...COLOR_TECH_BLUE);
      doc.rect(p5X, y5 - 2.8, 2.4, 2.4, 'F');

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLOR_TEXT_BODY);
      const rLines = doc.splitTextToSize(r, p5W - 6);
      doc.text(rLines, p5X + 5.5, y5);

      y5 += (rLines.length * 4.4) + 4.0;
    });

    // -----------------------------------------------------------------------
    // PANEL 6: HABLEMOS HOY (Derecha - 97 mm de ancho)
    // Modelo: "Thank You" / Gran Llamado a la Acción
    // -----------------------------------------------------------------------
    const p6X = 214.0;
    const p6W = 70.0;
    let y6 = 118.0;

    // Título con subrayado
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13.0);
    doc.setTextColor(...COLOR_NAVY);
    doc.text('Hablemos Hoy', p6X, y6);

    doc.setFillColor(...COLOR_NAVY);
    doc.rect(p6X, y6 + 2.5, 16.0, 1.0, 'F');

    y6 += 11.0;

    // Mensaje cálido de invitación
    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_TEXT_BODY);
    const p6Msg = '¿Tienes una idea o un proceso que quieres mejorar? Agenda una sesión diagnóstica de 30 minutos sin costo. Te entregamos tu hoja de ruta técnica y cotización fija en 48 horas.';
    const p6MsgLines = doc.splitTextToSize(p6Msg, p6W);
    doc.text(p6MsgLines, p6X, y6);

    y6 += (p6MsgLines.length * 4.4) + 8.0;

    // Botón / Píldora de contacto
    doc.setFillColor(...COLOR_NAVY);
    doc.roundedRect(p6X, y6, p6W, 10.0, 2.0, 2.0, 'F');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('✉ info@mmtechhouse.co  •  mmtechhouse.co', p6X + (p6W / 2), y6 + 6.6, { align: 'center' });

    y6 += 15.0;
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_TECH_BLUE);
    doc.text('M&M TECH HOUSE S.A.S.', p6X + (p6W / 2), y6, { align: 'center' });
    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_TEXT_BODY);
    doc.text('«Tecnología simple y a tu medida»', p6X + (p6W / 2), y6 + 4.2, { align: 'center' });
  }

  // GENERAR AMBAS PÁGINAS DEL TRÍPTICO
  renderExterior();
  renderInterior();

  // Guardar en la raíz y en public/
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
