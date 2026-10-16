const fs = require('fs');
const path = require('path');
const { jsPDF } = require('jspdf');

function generateCorporateBrochurePDF() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'letter', // 215.9 x 279.4 mm
  });

  // Load and register official Montserrat fonts in jsPDF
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
  doc.setLineHeightFactor(1.36);

  const pageWidth = 215.9;
  const pageHeight = 279.4;
  const marginX = 18;
  const contentWidth = pageWidth - (marginX * 2); // 179.9 mm

  // Corporate Brand Colors (M&M TECH HOUSE)
  const COLOR_PRIMARY = [38, 65, 100];       // #264164 Deep Navy
  const COLOR_ACCENT = [69, 123, 179];       // #457bb3 Tech Blue
  const COLOR_DARK = [15, 23, 42];           // #0f172a Headings
  const COLOR_BODY = [51, 65, 85];           // #334155 Text
  const COLOR_MUTED = [100, 116, 139];       // #64748b Muted
  const COLOR_BORDER = [226, 232, 240];      // #e2e8f0 Border
  const COLOR_CARD_BG = [248, 250, 252];     // #f8fafc Light Card
  const COLOR_SUCCESS = [16, 185, 129];      // #10b981 Emerald
  const COLOR_WHITE = [255, 255, 255];

  // Read Logo
  const logoPath = path.join(__dirname, 'public/images/logo.png');
  let logoBase64 = null;
  if (fs.existsSync(logoPath)) {
    logoBase64 = 'data:image/png;base64,' + fs.readFileSync(logoPath).toString('base64');
  }

  // Running Header on Pages 2, 3 and 4
  function drawRunningHeader(sectionTitle) {
    // Top colored brand bars
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(0, 0, pageWidth, 4.5, 'F');
    doc.setFillColor(...COLOR_ACCENT);
    doc.rect(0, 4.5, pageWidth, 1.2, 'F');

    const hY = 9.0;
    if (logoBase64) {
      const imgW = 14;
      const imgH = 14 / 1.37; // ~10.2 mm
      doc.addImage(logoBase64, 'PNG', marginX, hY, imgW, imgH, undefined, 'FAST');
    }

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('M&M TECH HOUSE S.A.S.', marginX + 17, hY + 4.8);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('NIT: 901363776-2 • Portafolio Corporativo de Servicios', marginX + 17, hY + 9.0);

    // Section Pill on right
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.35);
    const pillText = sectionTitle.toUpperCase();
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.2);
    const pillW = doc.getTextWidth(pillText) + 9;
    const pillX = pageWidth - marginX - pillW;
    doc.roundedRect(pillX, hY + 1.2, pillW, 6.8, 1.5, 1.5, 'FD');

    doc.setTextColor(...COLOR_ACCENT);
    doc.text(pillText, pillX + 4.5, hY + 5.8);

    // Separator line
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.35);
    doc.line(marginX, hY + 12.5, pageWidth - marginX, hY + 12.5);
  }

  // Running Footer on all pages (Compact text to guarantee ZERO collision with page number)
  function drawRunningFooter(pageIndex, totalPages) {
    const footerY = pageHeight - 11;

    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.35);
    doc.line(marginX, footerY - 3, pageWidth - marginX, footerY - 3);

    // Bottom brand bar
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(0, pageHeight - 2.5, pageWidth, 2.5, 'F');

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(
      'M&M TECH HOUSE S.A.S. • NIT: 901363776-2 • Cartagena, Colombia • info@mmtechhouse.co',
      marginX,
      footerY + 1.5
    );

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(`Página ${pageIndex} de ${totalPages}`, pageWidth - marginX, footerY + 1.5, { align: 'right' });
  }

  // ==========================================
  // PAGE 1: PORTADA CORPORATIVA & IDENTIDAD
  // ==========================================
  function renderPage1() {
    let y = 0;

    // Top Brand Accent Bars
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(0, 0, pageWidth, 5.5, 'F');
    doc.setFillColor(...COLOR_ACCENT);
    doc.rect(0, 5.5, pageWidth, 1.5, 'F');

    // Header
    const headY = 11;
    if (logoBase64) {
      const imgW = 20;
      const imgH = 20 / 1.37; // ~14.6 mm
      doc.addImage(logoBase64, 'PNG', marginX, headY, imgW, imgH, undefined, 'FAST');
    }

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('M&M TECH HOUSE S.A.S.', marginX + 24, headY + 5.5);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('NIT: 901363776-2 • Sede Principal: Cartagena de Indias, Bolívar, Colombia', marginX + 24, headY + 10.5);
    doc.text('Ingeniería de Software, Inteligencia Artificial & Transformación Digital', marginX + 24, headY + 14.8);

    // Reference Code Badge on the right
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.35);
    doc.roundedRect(pageWidth - marginX - 52, headY + 1.5, 52, 14, 2, 2, 'FD');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('DOSSIER COMERCIAL', pageWidth - marginX - 48, headY + 6.5);
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...COLOR_DARK);
    doc.text('BROCHURE-CORP-2026', pageWidth - marginX - 48, headY + 12.0);

    // Separator line
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.4);
    doc.line(marginX, headY + 18.5, pageWidth - marginX, headY + 18.5);

    y = headY + 25.0;

    // Eyebrow Tag Pill
    const tagText = 'SOLUCIONES DIGITALES DE ALTO IMPACTO';
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.8);
    const tagW = doc.getTextWidth(tagText) + 12;
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect((pageWidth - tagW) / 2, y, tagW, 6.0, 1.5, 1.5, 'F');
    doc.setTextColor(...COLOR_WHITE);
    doc.text(tagText, pageWidth / 2, y + 4.2, { align: 'center' });

    y += 11.0;

    // Big Main Title
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(19.0);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('PORTAFOLIO INTEGRAL DE SERVICIOS', pageWidth / 2, y, { align: 'center' });

    y += 6.5;
    doc.setFontSize(11.5);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('Tecnología simple, escalable y a la medida de tu empresa', pageWidth / 2, y, { align: 'center' });

    y += 6.5;

    // Hero Mission Statement Paragraph (8.8pt)
    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...COLOR_BODY);
    const heroDesc = 'En M&M Tech House transformamos la complejidad técnica en herramientas de software transparentes, rápidas y rentables. Diseñamos y construimos sistemas propietarios adaptados con precisión al flujo operacional de tu organización, sin licencias rígidas ni ataduras tecnológicas.';
    const heroLines = doc.splitTextToSize(heroDesc, contentWidth - 8);
    doc.text(heroLines, pageWidth / 2, y, { align: 'center' });

    y += (heroLines.length * 4.4) + 6.0;

    // Quiénes Somos Card
    const qsH = 46;
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.45);
    doc.roundedRect(marginX, y, contentWidth, qsH, 2.5, 2.5, 'FD');

    // Left Accent Pill (Round corners inside card to prevent square protrusion!)
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(marginX + 1.2, y + 2.5, 2.8, qsH - 5.0, 1.4, 1.4, 'F');

    // Inside Quiénes Somos
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('¿QUIÉNES SOMOS & CUÁL ES NUESTRO ENFOQUE?', marginX + 8, y + 7.5);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLOR_BODY);
    const qsText1 = 'Somos una compañía colombiana de ingeniería de software con sede principal en Cartagena de Indias, especializada en el desarrollo de software a medida, inteligencia artificial aplicada, aplicaciones móviles y modernización de procesos empresariales.';
    const qsLines1 = doc.splitTextToSize(qsText1, contentWidth - 14);
    doc.text(qsLines1, marginX + 8, y + 13.5);

    const qsText2 = 'Nuestra filosofía es "Tecnología sin dolores de cabeza". Asumimos toda la carga de arquitectura, seguridad y despliegue para que los líderes empresariales puedan enfocarse enteramente en vender, crecer y atender a sus clientes con la tranquilidad de contar con un aliado tecnológico senior y resolutivo.';
    const qsLines2 = doc.splitTextToSize(qsText2, contentWidth - 14);
    doc.text(qsLines2, marginX + 8, y + 27.0);

    // Fast Stats inside card bottom
    const statBoxY = y + qsH - 5.5;
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('• CÓDIGO 100% PROPIEDAD DEL CLIENTE', marginX + 8, statBoxY);
    doc.text('• SPRINTS QUINCENALES FUNCIONALES', marginX + 73, statBoxY);
    doc.text('• SOPORTE TÉCNICO DIRECTO', marginX + 133, statBoxY);

    y += qsH + 8.5;

    // Section Headline: 4 Pilares de Valor
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(11.0);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('NUESTROS 4 PILARES DE CONFIANZA & VALOR EMPRESARIAL', marginX, y);

    doc.setDrawColor(...COLOR_ACCENT);
    doc.setLineWidth(0.8);
    doc.line(marginX, y + 2.2, marginX + 42, y + 2.2);

    y += 7.5;

    // 4 Value Pillars in a 2x2 Grid (8.4pt text, clean padding)
    const cardW = (contentWidth - 6) / 2; // ~86.9 mm
    const cardH = 37;

    const pillars = [
      {
        num: '01',
        title: 'Propiedad Intelectual 100% Tuya',
        desc: 'El cliente es el propietario absoluto del código fuente, repositorios y accesos a servidores cloud. Cero ataduras contractuales ni retención tecnológica.',
      },
      {
        num: '02',
        title: 'Presupuesto Cerrado & Transparente',
        desc: 'Cotizaciones claras en pesos colombianos con alcance definido en 48 horas. Sin tarifas ocultas, sin letras pequeñas ni sorpresas al final del mes.',
      },
      {
        num: '03',
        title: 'Ingeniería Senior sin Intermediarios',
        desc: 'Trato directo con los ingenieros y arquitectos que construyen tu solución. Respuestas rápidas vía WhatsApp y canales directos sin burocracia.',
      },
      {
        num: '04',
        title: 'Garantía Técnica & Metodología Ágil',
        desc: 'Entregables funcionales cada dos semanas para validar avances reales. Garantía de estabilidad operativa y soporte continuo tras el lanzamiento.',
      },
    ];

    pillars.forEach((p, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const px = marginX + (col * (cardW + 6));
      const py = y + (row * (cardH + 5.5));

      doc.setFillColor(...COLOR_CARD_BG);
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.35);
      doc.roundedRect(px, py, cardW, cardH, 2, 2, 'FD');

      // Top colored highlight
      doc.setFillColor(...(idx === 0 || idx === 3 ? COLOR_PRIMARY : COLOR_ACCENT));
      doc.rect(px, py, cardW, 2.0, 'F');

      // Number badge
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(9.0);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(p.num, px + 5, py + 8.5);

      // Title
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8.8);
      doc.setTextColor(...COLOR_DARK);
      doc.text(p.title, px + 15, py + 8.5);

      // Desc (8.4pt, clean line height)
      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(8.4);
      doc.setTextColor(...COLOR_BODY);
      const pLines = doc.splitTextToSize(p.desc, cardW - 10);
      doc.text(pLines, px + 5, py + 14.5);
    });

    y += (cardH * 2) + 12.0;

    // Bottom Quick Banner (Width-bounded text, guaranteed ZERO overflow and >22mm right padding!)
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(marginX, y, contentWidth, 12.5, 2, 2, 'F');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('SERVICIOS INTEGRALES DISPONIBLES EN ESTE DOSSIER:', marginX + 6, y + 4.8);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(220, 235, 250);
    const servText = '• Software a la Medida  • Web & E-Commerce  • Apps Móviles  • Inteligencia Artificial  • IoT & Domótica  • Mentoría PoC';
    const servLines = doc.splitTextToSize(servText, contentWidth - 12);
    doc.text(servLines, marginX + 6, y + 9.3);
  }

  // ==========================================
  // SHARED SERVICE CARD DRAWER (PAGES 2 & 3)
  // Perfectly rounded left pill, zero text collisions!
  // ==========================================
  const scH = 65;
  function drawSpaciousServiceCard(startY, num, title, subtitle, problemSolution, deliverables, techList) {
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.4);
    doc.roundedRect(marginX, startY, contentWidth, scH, 2.5, 2.5, 'FD');

    // Left Accent Pill (Round corners inside card to prevent square protrusion!)
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(marginX + 1.2, startY + 2.5, 2.8, scH - 5.0, 1.4, 1.4, 'F');

    // Number badge & Title
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(marginX + 7, startY + 5.5, 13, 6.8, 1, 1, 'F');
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLOR_WHITE);
    doc.text(num, marginX + 13.5, startY + 10.3, { align: 'center' });

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...COLOR_DARK);
    doc.text(title, marginX + 23, startY + 10.5);

    // Subtitle Tag
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text(subtitle.toUpperCase(), marginX + 23, startY + 15.2);

    // Left Column: Description & Tech Stack (Width: 98 mm - stays strictly on left!)
    const col1W = 98;
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('Propuesta de Valor & Solución:', marginX + 7, startY + 21.5);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(...COLOR_BODY);
    const probLines = doc.splitTextToSize(problemSolution, col1W);
    doc.text(probLines, marginX + 7, startY + 26.2);

    // Tech Stack strictly inside left column below the description!
    const techStartY = startY + 49.0;
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('TECNOLOGÍAS:', marginX + 7, techStartY);

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLOR_ACCENT);
    const techLines = doc.splitTextToSize(techList, col1W - 25);
    doc.text(techLines, marginX + 31, techStartY);

    // Vertical divider line between left and right column
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.35);
    doc.line(marginX + col1W + 7, startY + 17, marginX + col1W + 7, startY + scH - 6);

    // Right Column: Entregables Clave Incluidos (Starts at marginX + col1W + 12)
    const col2X = marginX + col1W + 12;
    const col2W = contentWidth - col1W - 17; // ~65 mm

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('Entregables Clave Incluidos:', col2X, startY + 21.5);

    let entY = startY + 26.5;
    deliverables.forEach((item) => {
      doc.setFillColor(...COLOR_SUCCESS);
      doc.circle(col2X + 1.8, entY - 1.0, 1.0, 'F');
      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(...COLOR_DARK);
      const itemLines = doc.splitTextToSize(item, col2W - 6);
      doc.text(itemLines, col2X + 5.5, entY);
      entY += (itemLines.length * 3.8) + 1.8;
    });
  }

  // ==========================================
  // PAGE 2: SERVICIOS CORE (SOFTWARE, WEB, APPS)
  // ==========================================
  function renderPage2() {
    let y = 24;

    // Section Headline
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13.0);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('SERVICIOS CORE: INGENIERÍA & DESARROLLO DIGITAL', marginX, y);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('Soluciones diseñadas desde cero para optimizar operaciones reales, vender más y garantizar control total.', marginX, y + 5.0);

    y += 10.0;

    // SERVICE 01
    drawSpaciousServiceCard(
      y,
      '01',
      'Desarrollo de Software a la Medida',
      'Sistemas Únicos • Sin Licencias Rígidas • Control Total',
      'Construimos plataformas empresariales exclusivas (ERP, CRM, sistemas de gestión comercial) adaptadas al flujo exacto de tu equipo. Automatizamos facturación, inventarios Kardex y cartera en un único panel centralizado, eliminando las hojas de cálculo y los sistemas rígidos.',
      [
        'Panel administrativo web responsive.',
        'Base de datos PostgreSQL encriptada.',
        'Módulos escalables a prueba de futuro.',
        'Capacitación técnica y manual de uso.',
      ],
      'TypeScript • Node.js • Python • PostgreSQL • Docker • Redis • APIs REST'
    );

    y += scH + 5.5;

    // SERVICE 02
    drawSpaciousServiceCard(
      y,
      '02',
      'Sitios Web Profesionales & E-Commerce',
      'Alta Conversión • Velocidad Extrema • SEO Técnico',
      'Diseñamos y desarrollamos tiendas en línea transaccionales ultrarrápidas y portales web de estándar internacional. Integramos pasarelas de pago colombianas e internacionales, optimización para motores de búsqueda (SEO) y diseño responsive para cautivar y convertir visitas en clientes.',
      [
        'Tienda virtual con pasarelas (Wompi/PSE).',
        'Diseño UI/UX optimizado para móviles.',
        'Velocidad extrema y SEO técnico en Google.',
        'Enlace a WhatsApp comercial y analítica.',
      ],
      'Next.js • React • Tailwind CSS • APIs de Pago • Headless CMS • Cloud'
    );

    y += scH + 5.5;

    // SERVICE 03
    drawSpaciousServiceCard(
      y,
      '03',
      'Aplicativos Móviles (iOS & Android)',
      'Experiencia Nativa • Modo Offline-First • Stores',
      'Creamos aplicaciones móviles fluidas para clientes finales y herramientas operativas para personal en campo. Cuentan con soporte Offline-First para registrar ventas o datos sin señal y sincronizar automáticamente con el servidor central al recuperar conexión a internet.',
      [
        'App compilada para Google Play y App Store.',
        'Modo Offline-First con sincronización.',
        'Notificaciones push automáticas de ventas.',
        'Autenticación biométrica segura (FaceID).',
      ],
      'React Native • Kotlin • Swift • SQLite Local • Firebase • Cloud Functions'
    );

    y += scH + 5.5;

    // Bottom Tech Ecosystem Box (y = 244 to 255.5)
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(marginX, y, contentWidth, 11.5, 2, 2, 'F');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('STACK TECNOLÓGICO EMPRESARIAL:', marginX + 6, y + 4.8);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(215, 235, 255);
    doc.text('React • Next.js • TypeScript • Node.js • Python • PostgreSQL • Docker • Redis • AWS • Linux • Google Cloud', marginX + 6, y + 9.0);
  }

  // ==========================================
  // PAGE 3: INNOVACIÓN, IA & PROGRAMA POC
  // Harmonious, well-padded security banner with zero crowding
  // ==========================================
  function renderPage3() {
    let y = 24;

    // Section Headline
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13.0);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('INNOVACIÓN AVANZADA, AUTOMATIZACIÓN & VALIDACIÓN', marginX, y);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('Inteligencia artificial, espacios conectados y pruebas de concepto para reducir el riesgo financiero.', marginX, y + 5.0);

    y += 10.0;

    // SERVICE 04: Inteligencia Artificial
    drawSpaciousServiceCard(
      y,
      '04',
      'Inteligencia Artificial & Automatización',
      'Agentes Cognitivos • OCR Inteligente • LLMs Privados',
      'Desarrollamos agentes inteligentes de IA conversacional para WhatsApp que atienden consultas comerciales y pedidos 24/7 con memoria contextual. Implementamos lectura automatizada de facturas y documentos (OCR inteligente) para alimentar tu software sin digitación manual.',
      [
        'Agentes comerciales IA para WhatsApp 24/7.',
        'Extracción inteligente de facturas (OCR).',
        'Modelos LLM con total privacidad de datos.',
        'Panel gerencial de historial y métricas.',
      ],
      'OpenAI API • LangChain • Python • FastAPI • Modelos LLaMA / Claude • OCR'
    );

    y += scH + 5.5;

    // SERVICE 05: Domótica & IoT
    drawSpaciousServiceCard(
      y,
      '05',
      'Domótica & Internet de las Cosas (IoT)',
      'Espacios Conectados • Telemetría en Tiempo Real',
      'Automatizamos instalaciones físicas (bodegas, plantas, oficinas) conectando sensores, actuadores y hardware inteligente que transmiten telemetría en tiempo real a tu software de gestión para encendidos inteligentes, monitoreo de maquinaria y alertas de seguridad.',
      [
        'Monitoreo de accesos, luces y sensores.',
        'Telemetría en tiempo real mediante MQTT.',
        'Alertas inmediatas al celular ante fallas.',
        'Conexión nativa con inventarios y ERP.',
      ],
      'Microcontroladores ESP32 • MQTT • WebSockets • Protocolos IoT • Python • AWS IoT'
    );

    y += scH + 5.5;

    // SERVICE 06: Mentoría & PoC Sin Riesgo
    drawSpaciousServiceCard(
      y,
      '06',
      'Programa de Mentoría & Prueba de Concepto (PoC)',
      'Validación en 3 Semanas • Prototipo en Vivo • Cero Riesgo',
      'Acompañamos a tu empresa durante 3 semanas para diagnosticar un cuello de botella crítico y entregamos una Prueba de Concepto (PoC) funcional y desplegada en vivo. De esta forma pruebas la solución con datos reales antes de comprometer grandes inversiones en desarrollo.',
      [
        'Diagnóstico ágil de arquitectura y procesos.',
        'Prototipo funcional probado con datos reales.',
        'Hoja de ruta con cotización cerrada.',
        'Cupos seleccionados con garantía total.',
      ],
      'Diagnóstico Ágil • Prototipado Rápido • Arquitectura Cloud • Despliegue en Vivo'
    );

    y += scH + 6.0;

    // Security & Quality Banner (Generous height 14.5mm, perfectly padded and bounded!)
    const secH = 14.5;
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.45);
    doc.roundedRect(marginX, y, contentWidth, secH, 2.5, 2.5, 'FD');

    // Inner left accent pill
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(marginX + 1.2, y + 2.2, 2.6, secH - 4.4, 1.3, 1.3, 'F');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.3);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('COMPROMISO DE SEGURIDAD & ESTÁNDARES INTERNACIONALES:', marginX + 7.5, y + 5.3);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.7);
    doc.setTextColor(...COLOR_BODY);
    const secText = 'Auditoría continua de código, cifrado TLS/SSL en tránsito y reposo, y cumplimiento de la Ley 1581 de Protección de Datos.';
    const secLines = doc.splitTextToSize(secText, contentWidth - 15);
    doc.text(secLines, marginX + 7.5, y + 10.1);
  }

  // ==========================================
  // PAGE 4: METODOLOGÍA, CASOS & CONTACTO
  // Clean padding, zero text cutting, generous CTA box!
  // ==========================================
  function renderPage4() {
    let y = 24;

    // Header Section
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13.0);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('NUESTRA METODOLOGÍA DE TRABAJO EN 5 PASOS', marginX, y);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('Un proceso probado, transparente y sin tecnicismos complejos para transformar tu idea en software rentable.', marginX, y + 5.0);

    y += 10.0;

    // 5 Steps: 2 Spacious Rows
    // Row 1 (Steps 1, 2, 3)
    const r1W = (contentWidth - 6) / 3; // ~57.3 mm
    const r1H = 25;

    const stepsRow1 = [
      {
        num: 'Paso 01',
        title: 'Café & Diagnóstico',
        desc: 'Charlamos de tu negocio sin tecnicismos ni palabras raras. Queremos entender tus metas.',
      },
      {
        num: 'Paso 02',
        title: 'Hoja de Ruta 48h',
        desc: 'Plan visual, alcance cerrado y presupuesto transparente en 2 días hábiles sin sorpresas.',
      },
      {
        num: 'Paso 03',
        title: 'Sprints Quincenales',
        desc: 'Entregamos avances funcionales cada 2 semanas para que toques y valides software real.',
      },
    ];

    stepsRow1.forEach((s, idx) => {
      const sx = marginX + (idx * (r1W + 3));
      doc.setFillColor(...COLOR_CARD_BG);
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.35);
      doc.roundedRect(sx, y, r1W, r1H, 2, 2, 'FD');

      // Top pill
      doc.setFillColor(...(idx % 2 === 0 ? COLOR_PRIMARY : COLOR_ACCENT));
      doc.rect(sx, y, r1W, 1.8, 'F');

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(s.num.toUpperCase(), sx + 4, y + 6.2);

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...COLOR_DARK);
      doc.text(s.title, sx + 4, y + 10.6);

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(8.0);
      doc.setTextColor(...COLOR_BODY);
      const descLines = doc.splitTextToSize(s.desc, r1W - 8);
      doc.text(descLines, sx + 4, y + 15.8);
    });

    y += r1H + 4.0;

    // Row 2 (Steps 4 and 5)
    const r2W = (contentWidth - 4) / 2; // ~87.9 mm
    const r2H = 23;

    const stepsRow2 = [
      {
        num: 'Paso 04',
        title: 'Despliegue con un Clic & Publicación en Stores',
        desc: 'Nos encargamos de toda la infraestructura técnica: servidores en la nube, dominios, certificados SSL y publicación en Google Play y Apple App Store.',
      },
      {
        num: 'Paso 05',
        title: 'Soporte Continuo & Evolución Tecnológica',
        desc: 'No desaparecemos tras la entrega. Estamos a la distancia de un mensaje de WhatsApp para resolver cualquier duda, ajuste o mejora que requieras.',
      },
    ];

    stepsRow2.forEach((s, idx) => {
      const sx = marginX + (idx * (r2W + 4));
      doc.setFillColor(...COLOR_CARD_BG);
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.35);
      doc.roundedRect(sx, y, r2W, r2H, 2, 2, 'FD');

      // Top pill
      doc.setFillColor(...(idx === 0 ? COLOR_PRIMARY : COLOR_ACCENT));
      doc.rect(sx, y, r2W, 1.8, 'F');

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(s.num.toUpperCase(), sx + 4.5, y + 6.2);

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...COLOR_DARK);
      doc.text(s.title, sx + 4.5, y + 10.6);

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(8.0);
      doc.setTextColor(...COLOR_BODY);
      const descLines = doc.splitTextToSize(s.desc, r2W - 9);
      doc.text(descLines, sx + 4.5, y + 15.6);
    });

    y += r2H + 7.5;

    // Casos de Éxito & Soluciones Probadas
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(11.0);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('CASOS DE REFERENCIA & PLATAFORMAS EN PRODUCCIÓN', marginX, y);

    doc.setDrawColor(...COLOR_ACCENT);
    doc.setLineWidth(0.8);
    doc.line(marginX, y + 2.2, marginX + 38, y + 2.2);

    y += 6.5;

    // 3 Case Study Cards with DYNAMIC Y positioning and rounded accent pill!
    const csW = (contentWidth - 8) / 3; // ~57.3 mm
    const csH = 41;

    const cases = [
      {
        name: 'Merkhanto',
        tag: 'MARKETPLACE & APPS MÓVILES',
        desc: 'Ecosistema multivendedor con apps Android e iOS, panel admin, pagos Wompi y despacho por zonas postales.',
        impact: '✓ Resultado: Cobertura nacional y cobro 100% automático.',
      },
      {
        name: 'JotaM Autopartes',
        tag: 'E-COMMERCE & LOGÍSTICA',
        desc: 'Plataforma para repuestos con pasarela integrada, control de stock multialmacén y analítica de compras.',
        impact: '✓ Resultado: -70% en tiempo de despacho y ventas 24/7.',
      },
      {
        name: 'El Charco & EnCaja',
        tag: 'SISTEMAS POS & GESTIÓN',
        desc: 'Punto de venta y control de inventarios físicos para facturación ágil, compras y reportería offline.',
        impact: '✓ Resultado: Cero pérdidas de stock y caja continua.',
      },
    ];

    cases.forEach((c, idx) => {
      const cx = marginX + (idx * (csW + 4));
      doc.setFillColor(...COLOR_CARD_BG);
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.35);
      doc.roundedRect(cx, y, csW, csH, 2, 2, 'FD');

      // Left accent pill (rounded inside to avoid square protrusion!)
      doc.setFillColor(...COLOR_PRIMARY);
      doc.roundedRect(cx + 1.2, y + 2.0, 2.4, csH - 4.0, 1.2, 1.2, 'F');

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8.8);
      doc.setTextColor(...COLOR_DARK);
      doc.text(c.name, cx + 5.5, y + 6.5);

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(6.8);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(c.tag, cx + 5.5, y + 10.5);

      // Description text
      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(7.4);
      doc.setTextColor(...COLOR_BODY);
      const cLines = doc.splitTextToSize(c.desc, csW - 8.5);
      doc.text(cLines, cx + 5.5, y + 15.0);

      // Dynamically calculate impact Y so it is IMPOSSIBLE to collide!
      const impY = y + 15.0 + (cLines.length * 3.6) + 2.0;

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLOR_SUCCESS);
      const impLines = doc.splitTextToSize(c.impact, csW - 8.5);
      doc.text(impLines, cx + 5.5, impY);
    });

    y += csH + 6.5;

    // ==========================================
    // FICHA CORPORATIVA & CANALES OFICIALES DE CONTACTO
    // Generous CTA box with 2 concise lines, perfect padding!
    // ==========================================
    const contactH = 70;
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.5);
    doc.roundedRect(marginX, y, contentWidth, contactH, 3, 3, 'FD');

    // Left Accent Pill (rounded inside card)
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(marginX + 1.2, y + 2.5, 3.2, contactH - 5.0, 1.6, 1.6, 'F');

    // Inside Contact Box
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(11.0);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('INFORMACIÓN CORPORATIVA & CONTACTO OFICIAL', marginX + 9, y + 8.0);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('Estamos listos para escuchar tu proyecto y construir la solución que impulse tu negocio.', marginX + 9, y + 12.8);

    // Left Column: Legal Data (Confined strictly to 80mm width)
    const cCol1X = marginX + 9;
    const cCol1W = 80;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('DATOS DE LA COMPAÑÍA:', cCol1X, y + 19.5);

    const legalItems = [
      ['Razón Social:', 'M&M TECH HOUSE S.A.S.'],
      ['NIT:', '901363776-2'],
      ['Sede Principal:', 'Socorro, plan 554, MZ 101 LT 3'],
      ['Ciudad:', 'Cartagena de Indias, Bolívar'],
      ['Cobertura:', 'Nacional e Internacional'],
      ['Actividad:', 'Ingeniería de Software & TI'],
    ];

    let legY = y + 25.0;
    legalItems.forEach(([k, v]) => {
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8.0);
      doc.setTextColor(...COLOR_DARK);
      doc.text(k, cCol1X, legY);

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(8.0);
      doc.setTextColor(...COLOR_BODY);
      const valLines = doc.splitTextToSize(v, cCol1W - 27);
      doc.text(valLines, cCol1X + 26, legY);
      legY += 5.0;
    });

    // Vertical divider line cleanly between Column 1 and Column 2
    const divX = marginX + 90;
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.35);
    doc.line(divX, y + 17, divX, y + contactH - 6);

    // Right Column: Direct Channels & CTA Box (Starts at divX + 6 = marginX + 96)
    const cCol2X = divX + 6;
    const cCol2W = contentWidth - 96 - 4; // ~79.9 mm

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('CANALES DE ATENCIÓN DIRECTA:', cCol2X, y + 19.5);

    const contactItems = [
      ['Correo:', 'info@mmtechhouse.co'],
      ['Sitio Web:', 'mmtechhouse.co'],
      ['LinkedIn:', 'linkedin.com/company/111298213'],
      ['GitHub:', 'github.com/M-M-Tech-House'],
    ];

    let conY = y + 25.0;
    contactItems.forEach(([k, v]) => {
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8.0);
      doc.setTextColor(...COLOR_DARK);
      doc.text(k, cCol2X, conY);

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(8.0);
      doc.setTextColor(...COLOR_ACCENT);
      const conLines = doc.splitTextToSize(v, cCol2W - 20);
      doc.text(conLines, cCol2X + 18, conY);
      conY += 4.5;
    });

    // Blue CTA Box inside Contact Box (Generous 21mm height, 2 clean lines, ample bottom padding!)
    const ctaY = y + 44.5;
    const ctaH = 21.0;
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(cCol2X, ctaY, cCol2W, ctaH, 2.5, 2.5, 'F');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('¿TIENES UN PROYECTO O UNA IDEA?', cCol2X + 5.0, ctaY + 5.8);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(225, 238, 252);
    const ctaText = 'Agenda tu sesión diagnóstica gratuita de 30 min y recibe tu cotización cerrada en 48 horas.';
    const ctaLines = doc.splitTextToSize(ctaText, cCol2W - 10);
    doc.text(ctaLines, cCol2X + 5.0, ctaY + 11.2);
  }

  // BUILD 4 PAGES
  // Page 1
  renderPage1();
  drawRunningFooter(1, 4);

  // Page 2
  doc.addPage();
  drawRunningHeader('Servicios Core: Software & Apps');
  renderPage2();
  drawRunningFooter(2, 4);

  // Page 3
  doc.addPage();
  drawRunningHeader('Innovación, IA & Programa PoC');
  renderPage3();
  drawRunningFooter(3, 4);

  // Page 4
  doc.addPage();
  drawRunningHeader('Metodología, Casos & Contacto');
  renderPage4();
  drawRunningFooter(4, 4);

  // OUTPUT PATHS
  const outputFileName = 'Brochure_Servicios_MM_Tech_House.pdf';
  const outPathRoot = path.join(__dirname, outputFileName);
  const outPathPublic = path.join(__dirname, 'public', outputFileName);

  const pdfBytes = doc.output('arraybuffer');
  const buffer = Buffer.from(pdfBytes);

  fs.writeFileSync(outPathRoot, buffer);
  fs.writeFileSync(outPathPublic, buffer);

  console.log('Brochure PDF generado impecable:');
  console.log(`- ${outPathRoot} (${(buffer.length / 1024).toFixed(1)} KB)`);
  console.log(`- ${outPathPublic} (${(buffer.length / 1024).toFixed(1)} KB)`);
}

generateCorporateBrochurePDF();
