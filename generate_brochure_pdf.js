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
  doc.setLineHeightFactor(1.32);

  const pageWidth = 215.9;
  const pageHeight = 279.4;
  const marginX = 16;
  const marginTop = 18;
  const marginBottom = 18;
  const contentWidth = pageWidth - (marginX * 2); // 183.9 mm

  // Corporate Brand Colors (M&M TECH HOUSE)
  const COLOR_PRIMARY = [38, 65, 100];       // #264164 Deep Navy
  const COLOR_ACCENT = [69, 123, 179];       // #457bb3 Tech Blue
  const COLOR_CYAN = [42, 161, 187];         // #2aa1bb Vibrant Cyan/Teal
  const COLOR_DARK = [15, 23, 42];           // #0f172a Headings
  const COLOR_BODY = [51, 65, 85];           // #334155 Slate Text
  const COLOR_MUTED = [100, 116, 139];       // #64748b Muted Gray
  const COLOR_BORDER = [226, 232, 240];      // #e2e8f0 Card Border
  const COLOR_CARD_BG = [248, 250, 252];     // #f8fafc Light Card
  const COLOR_CARD_HOVER = [241, 245, 249];  // #f1f5f9
  const COLOR_SUCCESS = [16, 185, 129];      // #10b981 Emerald
  const COLOR_WHITE = [255, 255, 255];

  // Read Logo
  const logoPath = path.join(__dirname, 'public/images/logo.png');
  let logoBase64 = null;
  if (fs.existsSync(logoPath)) {
    logoBase64 = 'data:image/png;base64,' + fs.readFileSync(logoPath).toString('base64');
  }

  // Helper function to draw running header on pages 2-4
  function drawRunningHeader(pageIndex, sectionTitle) {
    // Top colored brand bars
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(0, 0, pageWidth, 4, 'F');
    doc.setFillColor(...COLOR_ACCENT);
    doc.rect(0, 4, pageWidth, 1.2, 'F');

    // Header container
    const hY = 9.5;
    if (logoBase64) {
      const imgW = 12;
      const imgH = 12 / 1.37;
      doc.addImage(logoBase64, 'PNG', marginX, hY, imgW, imgH, undefined, 'FAST');
    }

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('M&M TECH HOUSE S.A.S.', marginX + 15, hY + 4.2);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('NIT: 901363776-2 • Portafolio de Servicios Tecnológicos', marginX + 15, hY + 8);

    // Section Pill on right
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    const pillText = sectionTitle.toUpperCase();
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(6.5);
    const pillW = doc.getTextWidth(pillText) + 8;
    const pillX = pageWidth - marginX - pillW;
    doc.roundedRect(pillX, hY + 1.2, pillW, 6.2, 1.5, 1.5, 'FD');

    doc.setTextColor(...COLOR_ACCENT);
    doc.text(pillText, pillX + 4, hY + 5.3);

    // Separator line
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(marginX, hY + 11.5, pageWidth - marginX, hY + 11.5);
  }

  // Helper function to draw running footer on all pages
  function drawRunningFooter(pageIndex, totalPages) {
    const footerY = pageHeight - 11;

    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(marginX, footerY - 3, pageWidth - marginX, footerY - 3);

    // Decorative colored bar at bottom
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(0, pageHeight - 2.5, pageWidth, 2.5, 'F');

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(
      'M&M TECH HOUSE S.A.S. • NIT: 901363776-2 • Socorro, plan 554, MZ 101 LT 3, Cartagena Bolivar • info@mmtechhouse.co • mmtechhouse.co',
      marginX,
      footerY + 1.5
    );

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(`Página ${pageIndex} de ${totalPages}`, pageWidth - marginX, footerY + 1.5, { align: 'right' });
  }

  // ==========================================
  // PAGE 1: PORTADA CORPORATIVA & IDENTIDAD
  // ==========================================
  function renderPage1() {
    let y = 0;

    // Top Brand Bars
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(0, 0, pageWidth, 5.5, 'F');
    doc.setFillColor(...COLOR_ACCENT);
    doc.rect(0, 5.5, pageWidth, 1.5, 'F');

    // Header
    const headY = 12;
    if (logoBase64) {
      const imgW = 19;
      const imgH = 19 / 1.37; // ~13.8 mm
      doc.addImage(logoBase64, 'PNG', marginX, headY, imgW, imgH, undefined, 'FAST');
    }

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('M&M TECH HOUSE S.A.S.', marginX + 23, headY + 5);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('NIT: 901363776-2 • Domicilio: Cartagena de Indias, Bolívar, Colombia', marginX + 23, headY + 9.5);
    doc.text('Desarrollo de Software, Inteligencia Artificial & Transformación Digital', marginX + 23, headY + 13.5);

    // Badge Right
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.roundedRect(pageWidth - marginX - 52, headY + 1, 52, 13, 2, 2, 'FD');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('DOSSIER COMERCIAL', pageWidth - marginX - 48, headY + 5.5);
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_DARK);
    doc.text('BROCHURE-CORP-2026', pageWidth - marginX - 48, headY + 10.5);

    // Separator line
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.35);
    doc.line(marginX, headY + 17, pageWidth - marginX, headY + 17);

    y = headY + 23;

    // Eyebrow Tag Pill
    const tagText = 'SOLUCIONES DIGITALES DE ALTO RENDIMIENTO';
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7);
    const tagW = doc.getTextWidth(tagText) + 10;
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect((pageWidth - tagW) / 2, y, tagW, 5.5, 1.2, 1.2, 'F');
    doc.setTextColor(...COLOR_WHITE);
    doc.text(tagText, pageWidth / 2, y + 3.8, { align: 'center' });

    y += 9.5;

    // Big Main Title
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(19);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('PORTAFOLIO INTEGRAL DE SERVICIOS', pageWidth / 2, y, { align: 'center' });

    y += 6.5;
    doc.setFontSize(11);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('Tecnología simple, escalable y a la medida de tu empresa', pageWidth / 2, y, { align: 'center' });

    y += 6.0;

    // Subtitle / Mission statement paragraph
    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_BODY);
    const heroDesc = 'En M&M Tech House transformamos la complejidad técnica en herramientas de software transparentes, rápidas y rentables. No imponemos licencias rígidas ni plantillas genéricas: diseñamos y construimos sistemas propietarios adaptados con precisión al flujo operacional de tu organización.';
    const heroLines = doc.splitTextToSize(heroDesc, contentWidth - 10);
    doc.text(heroLines, pageWidth / 2, y, { align: 'center' });

    y += (heroLines.length * 4.2) + 6.0;

    // Quiénes Somos Card
    const qsH = 43;
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.4);
    doc.roundedRect(marginX, y, contentWidth, qsH, 2.5, 2.5, 'FD');

    // Left Accent Bar
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(marginX, y, 3.2, qsH, 'F');

    // Inside Quiénes Somos
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('¿QUIÉNES SOMOS & CUÁL ES NUESTRO ENFOQUE?', marginX + 8, y + 6.5);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_BODY);
    const qsText1 = 'Somos una compañía colombiana de ingeniería de software con sede principal en Cartagena de Indias, especializada en el desarrollo de software a medida, inteligencia artificial aplicada, aplicaciones móviles y modernización de procesos empresariales.';
    const qsLines1 = doc.splitTextToSize(qsText1, contentWidth - 14);
    doc.text(qsLines1, marginX + 8, y + 12);

    const qsText2 = 'Nuestra filosofía es clara: "Tecnología sin dolores de cabeza". Asumimos toda la carga de arquitectura, seguridad y despliegue para que los líderes empresariales puedan enfocarse enteramente en vender, crecer y atender a sus clientes con la tranquilidad de contar con un aliado tecnológico leal y resolutivo.';
    const qsLines2 = doc.splitTextToSize(qsText2, contentWidth - 14);
    doc.text(qsLines2, marginX + 8, y + 25);

    // Fast Stats inside card bottom
    const statBoxY = y + qsH - 9;
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('EXPERIENCIA TÉCNICA SENIOR', marginX + 8, statBoxY);
    doc.text('ENTREGAS EN SPRINTS DE 2 SEMANAS', marginX + 68, statBoxY);
    doc.text('CÓDIGO 100% PROPIEDAD DEL CLIENTE', marginX + 130, statBoxY);

    y += qsH + 7;

    // Section Headline: 4 Pilares de Valor
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('NUESTROS 4 PILARES DE CONFIANZA & VALOR EMPRESARIAL', marginX, y);

    doc.setDrawColor(...COLOR_ACCENT);
    doc.setLineWidth(0.8);
    doc.line(marginX, y + 2, marginX + 38, y + 2);

    y += 7;

    // 4 Value Pillars in a 2x2 Grid
    const cardW = (contentWidth - 6) / 2; // ~88.9 mm
    const cardH = 34;

    const pillars = [
      {
        num: '01',
        title: 'Propiedad Intelectual 100% Tuya',
        desc: 'El cliente es el propietario absoluto de la base de código, repositorios y accesos a servidores cloud. Cero ataduras contractuales ni secuestro tecnológico.',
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
        desc: 'Entregables funcionales cada dos semanas para que pruebes los avances reales. Garantía de estabilidad y soporte continuo tras el lanzamiento.',
      },
    ];

    pillars.forEach((p, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const px = marginX + (col * (cardW + 6));
      const py = y + (row * (cardH + 5));

      doc.setFillColor(...COLOR_CARD_BG);
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.3);
      doc.roundedRect(px, py, cardW, cardH, 2, 2, 'FD');

      // Top colored highlight inside small card
      doc.setFillColor(...(idx === 0 || idx === 3 ? COLOR_PRIMARY : COLOR_ACCENT));
      doc.rect(px, py, cardW, 1.8, 'F');

      // Number badge
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(p.num, px + 5, py + 7.5);

      // Title
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...COLOR_DARK);
      doc.text(p.title, px + 14, py + 7.5);

      // Desc
      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(...COLOR_BODY);
      const pLines = doc.splitTextToSize(p.desc, cardW - 10);
      doc.text(pLines, px + 5, py + 12.5);
    });

    y += (cardH * 2) + 12;

    // Bottom Quick Banner
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(marginX, y, contentWidth, 11, 2, 2, 'F');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('SERVICIOS INTEGRALES DISPONIBLES EN ESTE DOSSIER:', marginX + 6, y + 4.5);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(220, 235, 250);
    doc.text('• Software a la Medida  • Sitios Web & E-Commerce  • Apps Móviles (iOS/Android)  • Inteligencia Artificial  • IoT & Domótica  • Mentoría PoC', marginX + 6, y + 8.5);
  }

  // ==========================================
  // PAGE 2: SERVICIOS CORE (SOFTWARE, WEB, APPS)
  // ==========================================
  function renderPage2() {
    let y = 26;

    // Section Headline
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('SERVICIOS CORE: INGENIERÍA & DESARROLLO DIGITAL', marginX, y);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('Soluciones diseñadas desde cero para optimizar operaciones reales, vender más y garantizar control total.', marginX, y + 4.5);

    y += 9;

    // Service Card 1: Software a la Medida
    const scH = 61;
    function drawDetailedServiceCard(startY, num, title, subtitle, problem, solution, deliverables, techList) {
      doc.setFillColor(...COLOR_CARD_BG);
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.35);
      doc.roundedRect(marginX, startY, contentWidth, scH, 2.5, 2.5, 'FD');

      // Left Accent Pillar
      doc.setFillColor(...COLOR_PRIMARY);
      doc.rect(marginX, startY, 3, scH, 'F');

      // Number badge & Title
      doc.setFillColor(...COLOR_PRIMARY);
      doc.roundedRect(marginX + 7, startY + 5, 12, 6, 1, 1, 'F');
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...COLOR_WHITE);
      doc.text(num, marginX + 13, startY + 9.2, { align: 'center' });

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(...COLOR_DARK);
      doc.text(title, marginX + 22, startY + 9.5);

      // Subtitle
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(subtitle.toUpperCase(), marginX + 22, startY + 13.8);

      // Left Column: Desafío & Solución (Width: 96mm)
      const col1W = 100;
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLOR_PRIMARY);
      doc.text('¿Qué problema de negocio resuelve?', marginX + 7, startY + 20);

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(...COLOR_BODY);
      const probLines = doc.splitTextToSize(problem, col1W);
      doc.text(probLines, marginX + 7, startY + 24.5);

      const solY = startY + 24.5 + (probLines.length * 3.4) + 2.5;
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLOR_PRIMARY);
      doc.text('Nuestra solución técnica:', marginX + 7, solY);

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(...COLOR_BODY);
      const solLines = doc.splitTextToSize(solution, col1W);
      doc.text(solLines, marginX + 7, solY + 4.5);

      // Vertical subtle separator
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.3);
      doc.line(marginX + col1W + 11, startY + 17, marginX + col1W + 11, startY + scH - 5);

      // Right Column: Entregables Clave & Tecnologías (Width: 64mm)
      const col2X = marginX + col1W + 15;
      const col2W = contentWidth - col1W - 20;

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLOR_PRIMARY);
      doc.text('Entregables clave incluidos:', col2X, startY + 20);

      let entY = startY + 24.5;
      deliverables.forEach((item) => {
        doc.setFillColor(...COLOR_SUCCESS);
        doc.circle(col2X + 1.5, entY - 1, 0.9, 'F');
        doc.setFont(FONT_NAME, 'normal');
        doc.setFontSize(6.7);
        doc.setTextColor(...COLOR_DARK);
        const itemLines = doc.splitTextToSize(item, col2W - 4);
        doc.text(itemLines, col2X + 4.5, entY);
        entY += (itemLines.length * 3.3) + 1.2;
      });

      // Bottom Tech Stack Pill inside Card
      const techY = startY + scH - 6.5;
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(6.2);
      doc.setTextColor(...COLOR_MUTED);
      doc.text('TECNOLOGÍAS CLAVE:', marginX + 7, techY);

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(6.4);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(techList, marginX + 38, techY);
    }

    // SERVICE 01
    drawDetailedServiceCard(
      y,
      '01',
      'Desarrollo de Software a la Medida',
      'Sistemas Únicos • Sin Licencias Rígidas • Control Total',
      'Sistemas estándar inflexibles que cobran por usuario, procesos manuales en hojas de Excel con errores de cálculo, pérdida de trazabilidad de compras, inventarios o cobros de cartera.',
      'Construimos plataformas empresariales exclusivas diseñadas con base en el flujo real de tu equipo. Automatizamos la facturación, reportería gerencial, inventarios y cuentas por cobrar en un único panel centralizado.',
      [
        'Panel administrativo web (Backoffice) responsive y rápido.',
        'Base de datos PostgreSQL relacional blindada y encriptada.',
        'Módulos modulares a prueba de futuro (escalan con tu demanda).',
        'Manual de usuario y capacitación técnica a tu equipo.',
      ],
      'Node.js • TypeScript • Python • PostgreSQL • Docker • Redis • APIs REST'
    );

    y += scH + 6;

    // SERVICE 02
    drawDetailedServiceCard(
      y,
      '02',
      'Sitios Web Profesionales & E-Commerce',
      'Alta Conversión • Velocidad Extrema • SEO Técnico',
      'Páginas web lentas que no cargan en celulares, carritos de compra complejos que provocan pérdidas de clientes, y baja visibilidad orgánica en los motores de búsqueda de Google.',
      'Diseñamos y desarrollamos sitios web transaccionales ultrarrápidos y tiendas en línea con pasarelas de pago colombianas e internacionales. Construidas para cautivar al usuario y maximizar la tasa de conversión comercial.',
      [
        'Tienda virtual transaccional con pasarelas (Wompi, PSE, Stripe).',
        'Diseño UI/UX de clase mundial adaptado a teléfonos móviles.',
        'Optimización técnica de velocidad (Core Web Vitals) y SEO.',
        'Integración a WhatsApp comercial y analítica de ventas.',
      ],
      'Next.js • React • Tailwind CSS • APIs de Pago • Headless CMS • Vercel/Cloud'
    );

    y += scH + 6;

    // SERVICE 03
    drawDetailedServiceCard(
      y,
      '03',
      'Aplicativos Móviles (iOS & Android)',
      'Experiencia Nativa • Modo Offline-First • Publicación en Stores',
      'Personal en campo sin acceso a datos en tiempo real, procesos de pedidos o cobranzas en papel, y desconexión entre la fuerza de ventas externa y la sede administrativa.',
      'Creamos aplicaciones móviles robustas para Android e iOS que tus clientes y colaboradores adorarán usar. Cuentan con soporte offline para operar en zonas sin señal y sincronizar datos al recuperar internet.',
      [
        'App compilada para Google Play Store y Apple App Store.',
        'Arquitectura Offline-First con sincronización en segundo plano.',
        'Notificaciones push automáticas para ofertas o alertas.',
        'Acceso seguro con biometría (huella / FaceID).',
      ],
      'React Native • Kotlin • Swift • SQLite Local • Firebase • Cloud Functions'
    );

    y += scH + 6;

    // Bottom Tech Ecosystem Box
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(marginX, y, contentWidth, 10, 2, 2, 'F');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('STACK TECNOLÓGICO EMPRESARIAL:', marginX + 6, y + 4.2);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(6.6);
    doc.setTextColor(210, 230, 250);
    doc.text('React • Next.js • TypeScript • Node.js • Python • PostgreSQL • Docker • Redis • AWS • Linux • Google Cloud', marginX + 6, y + 8);
  }

  // ==========================================
  // PAGE 3: INNOVACIÓN, IA & PROGRAMA POC
  // ==========================================
  function renderPage3() {
    let y = 26;

    // Section Headline
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('INNOVACIÓN AVANZADA, AUTOMATIZACIÓN & VALIDACIÓN', marginX, y);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('Inteligencia artificial, automatización de espacios físicos y pruebas de concepto para reducir el riesgo financiero.', marginX, y + 4.5);

    y += 9;

    // Reuse Detailed Service Card function
    const scH = 61;
    function drawDetailedServiceCard(startY, num, title, subtitle, problem, solution, deliverables, techList) {
      doc.setFillColor(...COLOR_CARD_BG);
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.35);
      doc.roundedRect(marginX, startY, contentWidth, scH, 2.5, 2.5, 'FD');

      doc.setFillColor(...COLOR_PRIMARY);
      doc.rect(marginX, startY, 3, scH, 'F');

      doc.setFillColor(...COLOR_PRIMARY);
      doc.roundedRect(marginX + 7, startY + 5, 12, 6, 1, 1, 'F');
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...COLOR_WHITE);
      doc.text(num, marginX + 13, startY + 9.2, { align: 'center' });

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(...COLOR_DARK);
      doc.text(title, marginX + 22, startY + 9.5);

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(subtitle.toUpperCase(), marginX + 22, startY + 13.8);

      const col1W = 100;
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLOR_PRIMARY);
      doc.text('¿Qué problema de negocio resuelve?', marginX + 7, startY + 20);

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(...COLOR_BODY);
      const probLines = doc.splitTextToSize(problem, col1W);
      doc.text(probLines, marginX + 7, startY + 24.5);

      const solY = startY + 24.5 + (probLines.length * 3.4) + 2.5;
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLOR_PRIMARY);
      doc.text('Nuestra solución técnica:', marginX + 7, solY);

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(...COLOR_BODY);
      const solLines = doc.splitTextToSize(solution, col1W);
      doc.text(solLines, marginX + 7, solY + 4.5);

      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.3);
      doc.line(marginX + col1W + 11, startY + 17, marginX + col1W + 11, startY + scH - 5);

      const col2X = marginX + col1W + 15;
      const col2W = contentWidth - col1W - 20;

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLOR_PRIMARY);
      doc.text('Entregables clave incluidos:', col2X, startY + 20);

      let entY = startY + 24.5;
      deliverables.forEach((item) => {
        doc.setFillColor(...COLOR_SUCCESS);
        doc.circle(col2X + 1.5, entY - 1, 0.9, 'F');
        doc.setFont(FONT_NAME, 'normal');
        doc.setFontSize(6.7);
        doc.setTextColor(...COLOR_DARK);
        const itemLines = doc.splitTextToSize(item, col2W - 4);
        doc.text(itemLines, col2X + 4.5, entY);
        entY += (itemLines.length * 3.3) + 1.2;
      });

      const techY = startY + scH - 6.5;
      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(6.2);
      doc.setTextColor(...COLOR_MUTED);
      doc.text('TECNOLOGÍAS CLAVE:', marginX + 7, techY);

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(6.4);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(techList, marginX + 38, techY);
    }

    // SERVICE 04: Inteligencia Artificial
    drawDetailedServiceCard(
      y,
      '04',
      'Inteligencia Artificial & Automatización',
      'Agentes Cognitivos • OCR Inteligente • Modelos LLM Privados',
      'Horas de personal digitando facturas y documentos PDF manualmente, demoras de horas o días para responder prospectos comerciales en WhatsApp y pérdida de oportunidades de venta.',
      'Desarrollamos agentes inteligentes de IA conversacional y procesamiento de datos que atienden clientes 24/7, extraen automáticamente datos de facturas y documentos (OCR) y se integran con tu software de gestión.',
      [
        'Agentes comerciales IA para WhatsApp con memoria contextual.',
        'Lectura y extracción inteligente de datos en facturas/PDFs.',
        'Modelos de lenguaje locales o en nube con privacidad total.',
        'Tablero de control con historial de conversaciones y métricas.',
      ],
      'OpenAI • LangChain • Python • FastAPI • Modelos LLaMA / Claude • OCR Tesseract'
    );

    y += scH + 6;

    // SERVICE 05: Domótica & IoT
    drawDetailedServiceCard(
      y,
      '05',
      'Domótica & Internet de las Cosas (IoT)',
      'Espacios Conectados • Telemetría en Tiempo Real • Sensores',
      'Desconexión total entre las instalaciones físicas (bodegas, locales, oficinas) y el sistema administrativo, con consumos energéticos descontrolados o fallas mecánicas no detectadas.',
      'Automatizamos espacios físicos integrando sensores, actuadores y hardware inteligente que transmiten información en tiempo real directamente al software de gestión para encendidos automáticos, seguridad y monitoreo.',
      [
        'Control y monitoreo de accesos, iluminación y sensores.',
        'Transmisión de telemetría en tiempo real mediante MQTT.',
        'Alertas inmediatas a teléfonos móviles ante anomalías físicas.',
        'Integración nativa con el software de facturación e inventarios.',
      ],
      'Microcontroladores ESP32 • MQTT • WebSockets • Protocolos IoT • Python • AWS IoT'
    );

    y += scH + 6;

    // SERVICE 06: Mentoría & PoC Sin Riesgo
    drawDetailedServiceCard(
      y,
      '06',
      'Programa de Mentoría & Prueba de Concepto (PoC)',
      'Validación en 3 Semanas • Prototipo Funcional en Vivo • Cero Riesgo',
      'El miedo legítimo de las empresas a desembolsar grandes sumas de capital en software sin saber si resolverá el problema de fondo o si el proveedor tecnológico sabrá cumplir con los plazos.',
      'Acompañamos a tu empresa durante 3 semanas para diagnosticar un cuello de botella crítico y entregamos una Prueba de Concepto (PoC) funcional y desplegada en vivo para que pruebes los resultados antes de contratar.',
      [
        'Sesión diagnóstica de arquitectura y análisis de procesos.',
        'Prototipo funcional en vivo probado con datos reales.',
        'Hoja de ruta técnica con cronograma y presupuesto cerrado.',
        'Cupo para empresas seleccionadas con garantía de satisfacción.',
      ],
      'Diagnóstico Ágil • Prototipado Rápido • Arquitectura Cloud • Despliegue en Vivo'
    );

    y += scH + 6;

    // Security & Quality Banner
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.4);
    doc.roundedRect(marginX, y, contentWidth, 11, 2, 2, 'FD');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('COMPROMISO DE SEGURIDAD & ESTÁNDARES INTERNACIONALES:', marginX + 6, y + 4.5);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_BODY);
    doc.text('Auditoría continua de código, encriptación de datos en reposo y en tránsito (TLS/SSL), y cumplimiento estricto de la Ley 1581 de Protección de Datos Personales.', marginX + 6, y + 8.5);
  }

  // ==========================================
  // PAGE 4: METODOLOGÍA, CASOS & CONTACTO
  // ==========================================
  function renderPage4() {
    let y = 26;

    // Header Section
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(13);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('NUESTRA METODOLOGÍA DE TRABAJO EN 5 PASOS', marginX, y);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('Un proceso probado, transparente y sin tecnicismos complejos para transformar tu idea en un producto rentable.', marginX, y + 4.5);

    y += 9;

    // 5 Steps Grid (Horizontal Cards)
    const stepW = (contentWidth - (4 * 3.5)) / 5; // ~34 mm
    const stepH = 34;

    const steps = [
      {
        num: 'Paso 1',
        title: 'Café & Diagnóstico',
        desc: 'Charlamos de tu negocio sin tecnicismos ni palabras raras. Queremos entender tus metas.',
      },
      {
        num: 'Paso 2',
        title: 'Hoja de Ruta en 48h',
        desc: 'Plan visual, alcance cerrado y presupuesto transparente en 2 días hábiles sin sorpresas.',
      },
      {
        num: 'Paso 3',
        title: 'Sprints Quincenales',
        desc: 'Entregamos avances funcionales cada 2 semanas para que toques y valides el software real.',
      },
      {
        num: 'Paso 4',
        title: 'Lanzamiento & Stores',
        desc: 'Nos encargamos de servidores, dominios, SSL y publicación en Google Play y App Store.',
      },
      {
        num: 'Paso 5',
        title: 'Soporte Continuo',
        desc: 'Estamos a un WhatsApp de distancia para acompañar el crecimiento y evolución de tu sistema.',
      },
    ];

    steps.forEach((s, idx) => {
      const sx = marginX + (idx * (stepW + 3.5));
      doc.setFillColor(...COLOR_CARD_BG);
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.3);
      doc.roundedRect(sx, y, stepW, stepH, 2, 2, 'FD');

      // Top pill
      doc.setFillColor(...(idx % 2 === 0 ? COLOR_PRIMARY : COLOR_ACCENT));
      doc.rect(sx, y, stepW, 1.8, 'F');

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(6.8);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(s.num.toUpperCase(), sx + 3.5, y + 6.5);

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(7.0);
      doc.setTextColor(...COLOR_DARK);
      const titleLines = doc.splitTextToSize(s.title, stepW - 6);
      doc.text(titleLines, sx + 3.5, y + 10.5);

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(6.0);
      doc.setTextColor(...COLOR_BODY);
      const descLines = doc.splitTextToSize(s.desc, stepW - 6);
      doc.text(descLines, sx + 3.5, y + 18);
    });

    y += stepH + 8;

    // Casos de Éxito & Soluciones Probadas
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('CASOS DE REFERENCIA & PLATAFORMAS DESARROLLADAS', marginX, y);

    doc.setDrawColor(...COLOR_ACCENT);
    doc.setLineWidth(0.8);
    doc.line(marginX, y + 2, marginX + 35, y + 2);

    y += 6.5;

    // 2 Case Study Cards (Side by side)
    const csW = (contentWidth - 6) / 2;
    const csH = 34;

    const cases = [
      {
        name: 'JotaM Autopartes',
        tag: 'E-Commerce & Logística Automotriz',
        desc: 'Plataforma completa de comercio electrónico especializada en repuestos con pasarela de pagos integrada, control automático de inventario multialmacén y analítica de compras.',
        impact: 'Resultado: Reducción del 70% en el tiempo de procesamiento manual de pedidos y aumento de ventas a nivel nacional.',
      },
      {
        name: 'El Charco del Ingeniero & EnCaja POS',
        tag: 'Sistemas POS & Gestión Comercial Integral',
        desc: 'Sistema de punto de venta (POS) y control de inventarios físicos para facturación inmediata, gestión de compras a proveedores, control de caja y reportería de márgenes de utilidad en vivo.',
        impact: 'Resultado: Cero pérdidas por descontrol de inventario y facturación expedita en caja sin caídas de sistema.',
      },
    ];

    cases.forEach((c, idx) => {
      const cx = marginX + (idx * (csW + 6));
      doc.setFillColor(...COLOR_CARD_BG);
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.35);
      doc.roundedRect(cx, y, csW, csH, 2, 2, 'FD');

      // Left bar
      doc.setFillColor(...COLOR_PRIMARY);
      doc.rect(cx, y, 2.5, csH, 'F');

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...COLOR_DARK);
      doc.text(c.name, cx + 6, y + 6);

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(6.2);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(c.tag.toUpperCase(), cx + 6, y + 9.8);

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(...COLOR_BODY);
      const cLines = doc.splitTextToSize(c.desc, csW - 10);
      doc.text(cLines, cx + 6, y + 14);

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(6.2);
      doc.setTextColor(...COLOR_SUCCESS);
      const impLines = doc.splitTextToSize(c.impact, csW - 10);
      doc.text(impLines, cx + 6, y + 26);
    });

    y += csH + 8;

    // FICHA CORPORATIVA & CANALES OFICIALES DE CONTACTO
    const contactH = 65;
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.5);
    doc.roundedRect(marginX, y, contentWidth, contactH, 3, 3, 'FD');

    // Left Accent Bar
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(marginX, y, 3.5, contactH, 'F');

    // Inside Contact Box
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('INFORMACIÓN CORPORATIVA & CANALES DE CONTACTO OFICIAL', marginX + 8, y + 7.5);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('Estamos listos para escuchar tu proyecto y construir la solución que impulse tu negocio.', marginX + 8, y + 11.5);

    // Left Column: Legal Data
    const cCol1X = marginX + 8;
    const cCol1W = 92;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('DATOS DE LA COMPAÑÍA:', cCol1X, y + 18);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(7.0);
    doc.setTextColor(...COLOR_BODY);

    const legalItems = [
      ['Razón Social:', 'M&M TECH HOUSE S.A.S.'],
      ['NIT:', '901363776-2'],
      ['Sede Principal:', 'Socorro, plan 554, MZ 101 LT 3, Cartagena Bolivar'],
      ['País de Operación:', 'Colombia (Atención Nacional e Internacional)'],
      ['Actividad:', 'Ingeniería de Software & Servicios Tecnológicos'],
    ];

    let legY = y + 23;
    legalItems.forEach(([k, v]) => {
      doc.setFont(FONT_NAME, 'bold');
      doc.setTextColor(...COLOR_DARK);
      doc.text(k, cCol1X, legY);
      doc.setFont(FONT_NAME, 'normal');
      doc.setTextColor(...COLOR_BODY);
      doc.text(v, cCol1X + 26, legY);
      legY += 4.5;
    });

    // Vertical line
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(marginX + cCol1W + 4, y + 16, marginX + cCol1W + 4, y + contactH - 6);

    // Right Column: Direct Channels & CTA Box
    const cCol2X = marginX + cCol1W + 9;
    const cCol2W = contentWidth - cCol1W - 14;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('CANALES DE ATENCIÓN DIRECTA:', cCol2X, y + 18);

    const contactItems = [
      ['Correo Oficial:', 'info@mmtechhouse.co'],
      ['Sitio Web:', 'mmtechhouse.co / www.mmtechhouse.co'],
      ['LinkedIn:', 'linkedin.com/company/111298213'],
      ['GitHub Oficial:', 'github.com/M-M-Tech-House'],
    ];

    let conY = y + 23;
    contactItems.forEach(([k, v]) => {
      doc.setFont(FONT_NAME, 'bold');
      doc.setTextColor(...COLOR_DARK);
      doc.text(k, cCol2X, conY);
      doc.setFont(FONT_NAME, 'normal');
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(v, cCol2X + 22, conY);
      conY += 4.5;
    });

    // Blue CTA Box inside Contact Box
    const ctaY = y + 43;
    const ctaH = 17;
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(cCol2X, ctaY, cCol2W, ctaH, 2, 2, 'F');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_WHITE);
    doc.text('¿TIENES UN PROYECTO O UNA IDEA EN MENTE?', cCol2X + 5, ctaY + 5.5);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(6.6);
    doc.setTextColor(220, 235, 250);
    const ctaText = 'Agenda hoy una sesión diagnóstica gratuita de 30 minutos con nuestros arquitectos y recibe tu plan técnico y presupuesto en 48 horas.';
    const ctaLines = doc.splitTextToSize(ctaText, cCol2W - 10);
    doc.text(ctaLines, cCol2X + 5, ctaY + 9.5);
  }

  // BUILD 4 PAGES
  // Page 1
  renderPage1();
  drawRunningFooter(1, 4);

  // Page 2
  doc.addPage();
  drawRunningHeader(2, 'Servicios Core: Software & Apps');
  renderPage2();
  drawRunningFooter(2, 4);

  // Page 3
  doc.addPage();
  drawRunningHeader(3, 'Innovación, IA & Programa PoC');
  renderPage3();
  drawRunningFooter(3, 4);

  // Page 4
  doc.addPage();
  drawRunningHeader(4, 'Metodología, Casos & Contacto');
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

  console.log('Brochure PDF generado exitosamente:');
  console.log(`- ${outPathRoot} (${(buffer.length / 1024).toFixed(1)} KB)`);
  console.log(`- ${outPathPublic} (${(buffer.length / 1024).toFixed(1)} KB)`);
}

generateCorporateBrochurePDF();
