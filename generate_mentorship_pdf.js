const fs = require('fs');
const path = require('path');
const { jsPDF } = require('jspdf');

function generateMentorshipPdf() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'letter' // 215.9 x 279.4 mm
  });

  // Universal standard sans-serif (100% visible on macOS Preview, iOS, Acrobat, Android)
  doc.setFont('helvetica', 'normal');
  doc.setLineHeightFactor(1.36);

  const pageWidth = 215.9;
  const pageHeight = 279.4;
  const marginX = 18;
  const marginTop = 22;
  const marginBottom = 18;
  const contentWidth = pageWidth - (marginX * 2);

  // Corporate Brand Colors
  const COLOR_PRIMARY = [38, 65, 100];       // #264164 Deep Navy
  const COLOR_ACCENT = [69, 123, 179];       // #457bb3 Tech Blue
  const COLOR_DARK = [15, 23, 42];           // #0f172a Deep Slate Headings
  const COLOR_BODY = [51, 65, 85];           // #334155 Slate Text
  const COLOR_MUTED = [100, 116, 139];       // #64748b Gray Muted
  const COLOR_BORDER = [226, 232, 240];      // #e2e8f0 Border
  const COLOR_CARD_BG = [248, 250, 252];     // #f8fafc Light Card
  const COLOR_HIGHLIGHT = [16, 185, 129];    // #10b981 Emerald/Green
  const COLOR_WARNING_BG = [254, 242, 242];  // Soft red/amber for out of scope
  const COLOR_WARNING_BORDER = [248, 113, 113];
  const COLOR_SUCCESS_BG = [240, 253, 244];  // Soft green for in scope

  // Read Logo
  const logoPath = path.join(__dirname, 'public/images/logo.png');
  let logoBase64 = null;
  if (fs.existsSync(logoPath)) {
    logoBase64 = 'data:image/png;base64,' + fs.readFileSync(logoPath).toString('base64');
  }

  let y = marginTop;

  function newPage() {
    doc.addPage();
    y = 20;
  }

  function checkPageBreak(requiredHeight) {
    if (y + requiredHeight > pageHeight - marginBottom) {
      newPage();
      return true;
    }
    return false;
  }

  // Draw Header for Page 1
  function drawFirstPageHeader() {
    // Top colored accent bars
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(0, 0, pageWidth, 4.5, 'F');
    doc.setFillColor(...COLOR_ACCENT);
    doc.rect(0, 4.5, pageWidth, 1.2, 'F');

    // Logo & Header text
    if (logoBase64) {
      const imgW = 18;
      const imgH = 18 / 1.37;
      doc.addImage(logoBase64, 'PNG', marginX, 9, imgW, imgH, undefined, 'FAST');
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('M&M TECH HOUSE S.A.S.', marginX + 22, 14);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('NIT: 901363776-2 • Ingeniería de Software & Transformación Digital', marginX + 22, 18);
    doc.text('Programa de Acompañamiento Empresarial & Prototipado Tecnológico', marginX + 22, 21.8);

    // Reference Code Badge on the right
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.roundedRect(pageWidth - marginX - 52, 9.5, 52, 13, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('PROGRAMA DE MENTORÍA', pageWidth - marginX - 48, 13.5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_DARK);
    doc.text('MENT-POC-2026-001', pageWidth - marginX - 48, 18.5);

    // Separator line below header
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.4);
    doc.line(marginX, 25.5, pageWidth - marginX, 25.5);

    y = 30.5;

    // Document Main Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12.5);
    doc.setTextColor(...COLOR_PRIMARY);
    const mainTitle = 'PROGRAMA DE MENTORÍA & PRUEBA DE CONCEPTO TÉCNICA (PoC)';
    doc.text(mainTitle, pageWidth / 2, y, { align: 'center' });
    y += 5.0;

    doc.setFontSize(10.0);
    doc.setTextColor(...COLOR_ACCENT);
    const subTitle = 'Acompañamiento Estratégico y Prototipado Rápido para Pequeñas Empresas';
    doc.text(subTitle, pageWidth / 2, y, { align: 'center' });
    y += 5.8;

    // Subtitle pill
    doc.setFillColor(...COLOR_PRIMARY);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(6.8);
    doc.setFont('helvetica', 'bold');
    const badgeText = 'DURACIÓN: 3 SEMANAS • MODALIDAD 100% GRATUITA • CUPO LIMITADO';
    const badgeW = doc.getTextWidth(badgeText) + 8;
    doc.roundedRect((pageWidth - badgeW) / 2, y - 3.6, badgeW, 4.8, 1.2, 1.2, 'F');
    doc.text(badgeText, pageWidth / 2, y - 0.2, { align: 'center' });
    y += 7.5;

    // Program Overview Card
    drawProgramCard();
  }

  function drawProgramCard() {
    const cardHeight = 28;
    checkPageBreak(cardHeight + 4);

    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.4);
    doc.roundedRect(marginX, y, contentWidth, cardHeight, 2, 2, 'FD');

    // Left accent vertical bar
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(marginX, y, 2.5, cardHeight, 'F');

    const colW = (contentWidth - 8) / 2;
    const col1X = marginX + 5;
    const col2X = marginX + 5 + colW;

    // Col 1: Organización
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('ORGANIZACIÓN RESPONSABLE:', col1X, y + 5.2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLOR_DARK);
    doc.text('M&M TECH HOUSE S.A.S. (NIT: 901363776-2)', col1X, y + 9.6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_BODY);
    doc.text('Facilitador Técnico: Equipo de Ingeniería de Software', col1X, y + 14.0);
    doc.text('Canal Directo: info@mmtechhouse.co • www.mmtechhouse.com', col1X, y + 18.0);
    doc.text('Formato: Sesiones virtuales 1 a 1 (60 min / semana)', col1X, y + 22.0);

    // Divider line
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(col2X - 2, y + 3, col2X - 2, y + cardHeight - 3);

    // Col 2: Beneficios clave
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('CARACTERÍSTICAS DEL PROGRAMA:', col2X, y + 5.2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLOR_DARK);
    doc.text('DIAGNÓSTICO + PROTOTIPO FUNCIONAL (PoC)', col2X, y + 9.6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_BODY);
    doc.text('Inversión Económica: $0 COP (Acceso 100% Gratuito)', col2X, y + 14.0);
    doc.text('Enfoque: Validación práctica antes de invertir en software', col2X, y + 18.0);
    doc.text('Entregable Final: Prototipo funcional demo + Hoja de ruta', col2X, y + 22.0);

    y += cardHeight + 4.5;
  }

  function addSectionHeader(title) {
    checkPageBreak(11);
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(marginX, y, 2.2, 4.4, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(title, marginX + 4.5, y + 3.4);
    y += 6.6;
  }

  function addParagraph(text, isBold = false) {
    doc.setFont('helvetica', isBold ? 'bold' : 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLOR_BODY);

    const dim = doc.getTextDimensions(text, { maxWidth: contentWidth });
    checkPageBreak(dim.h + 2.5);
    doc.text(text, marginX, y, { align: 'justify', maxWidth: contentWidth });
    y += dim.h + 2.8;
  }

  function addBullet(bulletTitle, bulletText) {
    checkPageBreak(13);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('•  ' + bulletTitle + ':', marginX + 2.5, y);
    y += 3.7;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_BODY);
    const bulletWidth = contentWidth - 7;
    const dim = doc.getTextDimensions(bulletText, { maxWidth: bulletWidth });

    checkPageBreak(dim.h + 2.2);
    doc.text(bulletText, marginX + 7, y, { align: 'justify', maxWidth: bulletWidth });
    y += dim.h + 2.6;
  }

  // ================= PAGE 1 =================
  drawFirstPageHeader();

  addSectionHeader('1. OBJETIVO Y METODOLOGÍA DEL PROGRAMA');
  addParagraph(
    'El propósito de este programa gratuito de 3 semanas es acompañar a pequeñas empresas a diagnosticar, diseñar y validar mediante una Prueba de Concepto (PoC) funcional la automatización de un área crítica de su negocio, seleccionando un único eje de trabajo: Ruta A (Marketing y Ventas) o Ruta B (Gestión Inteligente de Inventario).'
  );
  addParagraph(
    'A diferencia de las consultorías tradicionales que solo entregan diapositivas o reportes teóricos, M&M Tech House demuestra en la práctica la viabilidad técnica de la solución construyendo un prototipo funcional. Esto permite que el equipo directivo experimente el valor real de la automatización en un entorno ágil antes de comprometer inversiones económicas significativas.'
  );

  addSectionHeader('2. MODALIDAD: ELECCIÓN DE UN ÚNICO EJE DE ENFOQUE');
  addParagraph(
    'Para asegurar la entrega del prototipo funcional dentro de los tiempos previstos, cada empresa seleccionará exclusivamente una (1) de las dos rutas especializadas al inicio del programa:'
  );

  // Draw Two Routes Cards Side by Side
  drawRouteCards();

  // ================= PAGE 2 =================
  newPage();

  addSectionHeader('3. CRONOGRAMA DE 3 SEMANAS (DEL DIAGNÓSTICO A LA DEMO EN VIVO)');
  addParagraph(
    'El programa se desarrolla a lo largo de 3 semanas mediante reuniones estructuradas de 60 minutos con nuestro equipo de ingeniería:'
  );

  // Draw 3 Weeks Timeline Cards
  drawTimelineCards();

  addSectionHeader('4. ¿QUÉ ES Y QUÉ NO ES LA PRUEBA DE CONCEPTO (PoC)? (LÍMITES Y BLINDAJE)');
  addParagraph(
    'Para garantizar la transparencia y el éxito del programa gratuito, el alcance técnico de la Prueba de Concepto está claramente delimitado por las siguientes condiciones operativas:'
  );

  // Draw In-Scope vs Out-of-Scope comparison
  drawScopeComparison();

  // ================= PAGE 3 =================
  newPage();

  addSectionHeader('5. COMPROMISOS Y REGLAS DE PARTICIPACIÓN (VALOR POR VALOR)');
  addParagraph(
    'Este programa se fundamenta en un acuerdo de colaboración profesional mutua ("Valor por Valor"), donde ambas partes asumen responsabilidades claras:'
  );

  addBullet(
    'Compromisos de la Empresa Participante',
    'Asistencia puntual a las 3 sesiones agendadas (notificar cambios con mínimo 24h). Participación indispensable de un tomador de decisión (socio, fundador o líder de área). Entrega oportuna de la información o datos muestra en la Semana 1. Al culminar, brindar una reseña o testimonio honesto sobre la experiencia y considerar a M&M Tech House como primera opción para desarrollos a medida.'
  );

  addBullet(
    'Compromisos de M&M Tech House',
    'Estricta confidencialidad sobre los datos e información comercial suministrada. Explicación técnica clara en lenguaje de negocio sin tecnicismos innecesarios. Cumplimiento puntual en el desarrollo y demostración en vivo de la PoC y entrega de la Hoja de Ruta Técnica personalizada.'
  );

  addSectionHeader('6. CONTINUIDAD TRAS LA GRADUACIÓN DEL PROGRAMA');
  addParagraph(
    'Una vez validada la Prueba de Concepto en la Semana 3, la empresa contará con el criterio técnico y operativo para elegir su siguiente paso:'
  );
  addBullet(
    'Opción A – Implementación Interna',
    'La empresa conserva la Hoja de Ruta Técnica, diagramas de flujo y recomendaciones para evaluar su implementación de forma autónoma con su propio equipo o recursos.'
  );
  addBullet(
    'Opción B – Pase a Producción con M&M Tech House (Beneficio Preferencial)',
    'Si la empresa decide convertir la PoC en una solución definitiva conectada a sus sistemas de producción, M&M Tech House formulará una propuesta formal de ingeniería con tarifas preferenciales y acompañamiento continuo.'
  );

  addSectionHeader('7. ACTA DE INSCRIPCIÓN, SELECCIÓN DE RUTA Y COMPROMISO');
  addParagraph(
    'Diligencie el siguiente formulario para formalizar su postulación al programa de mentoría gratuita:'
  );

  // Draw Form & Signature Box
  drawRegistrationForm();

  // Apply Headers and Footers to all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    drawPageHeaderFooter(i, totalPages);
  }

  // --- DRAWING HELPER FUNCTIONS ---

  function drawRouteCards() {
    const cardH = 68;
    const gap = 6;
    const colW = (contentWidth - gap) / 2;
    const col1X = marginX;
    const col2X = marginX + colW + gap;

    // Card 1: Ruta A
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.4);
    doc.roundedRect(col1X, y, colW, cardH, 2.5, 2.5, 'FD');

    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(col1X, y, colW, 6.5, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(255, 255, 255);
    doc.text('RUTA A: MARKETING & VENTAS', col1X + colW / 2, y + 4.5, { align: 'center' });

    let py = y + 11;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('Enfoque:', col1X + 5, py);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_BODY);
    doc.text('Captación digital y seguimiento de prospectos.', col1X + 18, py);
    py += 5.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.0);
    doc.setTextColor(...COLOR_DARK);
    doc.text('Alcance de la Mentoría:', col1X + 5, py);
    py += 4.0;

    const itemsA = [
      'Diagnóstico del embudo actual de prospección comercial.',
      'Detección de puntos de fuga y demoras en atención.',
      'Diseño de arquitectura de respuestas y avisos automáticos.',
      'PoC Funcional: Flujo demo de captación y notificación (ej. Formulario web -> Alerta automática vía WhatsApp o correo -> Creación de registro en CRM).'
    ];

    for (const it of itemsA) {
      doc.setFillColor(...COLOR_ACCENT);
      doc.circle(col1X + 6.5, py - 0.5, 0.7, 'F');
      const dim = doc.getTextDimensions(it, { maxWidth: colW - 12 });
      doc.text(it, col1X + 9, py, { align: 'justify', maxWidth: colW - 12 });
      py += dim.h + 2.5;
    }

    // Card 2: Ruta B
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.4);
    doc.roundedRect(col2X, y, colW, cardH, 2.5, 2.5, 'FD');

    doc.setFillColor(...COLOR_ACCENT);
    doc.roundedRect(col2X, y, colW, 6.5, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(255, 255, 255);
    doc.text('RUTA B: INVENTARIO & OPERACIÓN', col2X + colW / 2, y + 4.5, { align: 'center' });

    py = y + 11;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('Enfoque:', col2X + 5, py);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_BODY);
    doc.text('Control de existencias y alertas de reposición.', col2X + 18, py);
    py += 5.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.0);
    doc.setTextColor(...COLOR_DARK);
    doc.text('Alcance de la Mentoría:', col2X + 5, py);
    py += 4.0;

    const itemsB = [
      'Diagnóstico de registro de entradas, salidas y mermas.',
      'Identificación de desabastecimientos y costos ocultos.',
      'Diseño de lógica de alertas y control de stock crítico.',
      'PoC Funcional: Prototipo demo de registro de movimientos (ej. Simulación de venta -> Descuento automático de stock -> Disparo de alerta por nivel mínimo).'
    ];

    for (const it of itemsB) {
      doc.setFillColor(...COLOR_ACCENT);
      doc.circle(col2X + 6.5, py - 0.5, 0.7, 'F');
      const dim = doc.getTextDimensions(it, { maxWidth: colW - 12 });
      doc.text(it, col2X + 9, py, { align: 'justify', maxWidth: colW - 12 });
      py += dim.h + 2.5;
    }

    y += cardH + 5;
  }

  function drawTimelineCards() {
    const cardH = 29;
    const cardW = contentWidth;

    const weeks = [
      {
        num: 'SEMANA 1',
        title: 'DIAGNÓSTICO & DEFINICIÓN DEL CASO DE USO (Sesión 60 min)',
        bullets: [
          'Levantamiento del proceso operativo actual en la ruta seleccionada.',
          'Identificación del cuello de botella más costoso o repetitivo.',
          'Selección y delimitación del flujo clave ("Happy Path") a prototipar.'
        ]
      },
      {
        num: 'SEMANA 2',
        title: 'ARQUITECTURA & VALIDACIÓN PREVIA (Sesión 60 min)',
        bullets: [
          'Presentación del diagrama de arquitectura y herramientas recomendadas.',
          'Aprobación formal de la lógica del flujo para la Prueba de Concepto.',
          'Recopilación de requerimientos y datos muestra para el prototipo.'
        ]
      },
      {
        num: 'SEMANA 3',
        title: 'DEMO DE LA PoC & PLAN MAESTRO (Sesión 60 min)',
        bullets: [
          'Demostración en vivo de la Prueba de Concepto (PoC) funcionando.',
          'Entrega formal del documento de Hoja de Ruta Técnica con recomendaciones.',
          'Sesión de retroalimentación, testimonios y opciones de continuidad.'
        ]
      }
    ];

    for (const w of weeks) {
      doc.setFillColor(...COLOR_CARD_BG);
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.35);
      doc.roundedRect(marginX, y, cardW, cardH, 2, 2, 'FD');

      // Left Tag Box
      doc.setFillColor(...COLOR_PRIMARY);
      doc.roundedRect(marginX, y, 24, cardH, 2, 0, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(255, 255, 255);
      doc.text(w.num, marginX + 12, y + cardH / 2 + 1, { align: 'center' });

      // Title
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...COLOR_PRIMARY);
      doc.text(w.title, marginX + 28, y + 5.5);

      let by = y + 10.5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(...COLOR_BODY);

      for (const b of w.bullets) {
        doc.setFillColor(...COLOR_ACCENT);
        doc.circle(marginX + 30, by - 0.5, 0.6, 'F');
        doc.text(b, marginX + 33, by);
        by += 4.5;
      }

      y += cardH + 3.5;
    }

    y += 1.5;
  }

  function drawScopeComparison() {
    const cardH = 50;
    const gap = 6;
    const colW = (contentWidth - gap) / 2;
    const col1X = marginX;
    const col2X = marginX + colW + gap;

    // Col 1: Qué incluye la PoC
    doc.setFillColor(...COLOR_SUCCESS_BG);
    doc.setDrawColor(...COLOR_HIGHLIGHT);
    doc.setLineWidth(0.4);
    doc.roundedRect(col1X, y, colW, cardH, 2, 2, 'FD');

    doc.setFillColor(...COLOR_HIGHLIGHT);
    doc.roundedRect(col1X, y, colW, 5.5, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(255, 255, 255);
    doc.text('ALCANCE DE LA PRUEBA DE CONCEPTO (PoC)', col1X + colW / 2, y + 3.8, { align: 'center' });

    let py = y + 9.5;
    const scopeIn = [
      'Entorno de Demostración (Sandbox): Prototipo montado en entorno controlado con datos simulados.',
      'Un Único Flujo Clave ("Happy Path"): Validación de un recorrido completo de inicio a fin.',
      'Demostración en Vivo: Prueba práctica y funcional durante la sesión de la Semana 3.'
    ];

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.6);
    doc.setTextColor(...COLOR_DARK);

    for (const item of scopeIn) {
      doc.setFillColor(...COLOR_HIGHLIGHT);
      doc.circle(col1X + 5, py - 0.5, 0.7, 'F');
      const dim = doc.getTextDimensions(item, { maxWidth: colW - 10 });
      doc.text(item, col1X + 8, py, { align: 'justify', maxWidth: colW - 10 });
      py += dim.h + 2.4;
    }

    // Col 2: Qué NO incluye la PoC (Blindaje)
    doc.setFillColor(...COLOR_WARNING_BG);
    doc.setDrawColor(...COLOR_WARNING_BORDER);
    doc.setLineWidth(0.4);
    doc.roundedRect(col2X, y, colW, cardH, 2, 2, 'FD');

    doc.setFillColor(220, 38, 38);
    doc.roundedRect(col2X, y, colW, 5.5, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(255, 255, 255);
    doc.text('FUERA DE ALCANCE (LÍMITES CLAROS)', col2X + colW / 2, y + 3.8, { align: 'center' });

    py = y + 9.5;
    const scopeOut = [
      'No es Producción: No se conecta a servidores, bases de datos reales ni banca operativa.',
      'Sin Migración Masiva: No incluye carga de catálogos históricos ni bases completas de clientes.',
      'No es Software Final: No incluye desarrollos completos ni soporte continuado sin contrato.'
    ];

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.6);
    doc.setTextColor(153, 27, 27);

    for (const item of scopeOut) {
      doc.setFillColor(220, 38, 38);
      doc.circle(col2X + 5, py - 0.5, 0.7, 'F');
      const dim = doc.getTextDimensions(item, { maxWidth: colW - 10 });
      doc.text(item, col2X + 8, py, { align: 'justify', maxWidth: colW - 10 });
      py += dim.h + 2.4;
    }

    y += cardH + 4;
  }

  function drawRegistrationForm() {
    const boxH = 50;
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.4);
    doc.roundedRect(marginX, y, contentWidth, boxH, 2.5, 2.5, 'FD');

    // Title banner
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(marginX, y, contentWidth, 5.5, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.0);
    doc.setTextColor(255, 255, 255);
    doc.text('SELECCIÓN DE RUTA TEMÁTICA Y FORMULARIO DE POSTULACIÓN', marginX + contentWidth / 2, y + 3.8, { align: 'center' });

    let fy = y + 10;

    // Checkboxes
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('Marque con una [ X ] la ruta elegida (Exclusivamente una opción):', marginX + 6, fy);
    fy += 5.2;

    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.35);
    // Box 1
    doc.rect(marginX + 10, fy - 3.2, 4, 4);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_DARK);
    doc.text('RUTA A: Automatización de Marketing y Ventas (Captación, Avisos & CRM)', marginX + 17, fy);
    fy += 5.5;

    // Box 2
    doc.rect(marginX + 10, fy - 3.2, 4, 4);
    doc.text('RUTA B: Gestión Inteligente de Inventario (Entradas/Salidas & Alertas de Stock)', marginX + 17, fy);
    fy += 6.5;

    // Text fields (2 columns)
    const colW = (contentWidth - 14) / 2;
    const col1X = marginX + 6;
    const col2X = marginX + 8 + colW;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_BODY);

    doc.text('Nombre de la Empresa: ________________________________', col1X, fy);
    doc.text('Representante / Cargo: _______________________________', col2X, fy);
    fy += 5.5;

    doc.text('Correo de Contacto: ___________________________________', col1X, fy);
    doc.text('Teléfono / WhatsApp: _________________________________', col2X, fy);
    fy += 6.5;

    // Signature line
    doc.text('Firma de Conformidad: _________________________________', col1X, fy);
    doc.text('Fecha Estimada de Inicio: ____ / ____ / 2026', col2X, fy);

    y += boxH + 4;
  }

  function drawPageHeaderFooter(pageNum, total) {
    // Mini-header for Page > 1
    if (pageNum > 1) {
      doc.setFillColor(...COLOR_PRIMARY);
      doc.rect(0, 0, pageWidth, 3.2, 'F');
      doc.setFillColor(...COLOR_ACCENT);
      doc.rect(0, 3.2, pageWidth, 0.8, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.6);
      doc.setTextColor(...COLOR_PRIMARY);
      doc.text('M&M TECH HOUSE S.A.S.', marginX, 9.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(...COLOR_MUTED);
      doc.text('•  Programa de Mentoría & Prueba de Concepto Técnica (3 Semanas)', marginX + 35, 9.5);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text('MENT-POC-2026-001', pageWidth - marginX, 9.5, { align: 'right' });

      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.3);
      doc.line(marginX, 12.5, pageWidth - marginX, 12.5);
    }

    // Footer on all pages
    const footerY = pageHeight - 11;

    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(marginX, footerY - 2.5, pageWidth - marginX, footerY - 2.5);

    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(0, pageHeight - 2.2, pageWidth, 2.2, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(
      'M&M TECH HOUSE S.A.S. • NIT: 901363776-2 • info@mmtechhouse.co • www.mmtechhouse.com',
      marginX,
      footerY + 1.2
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(
      `Página ${pageNum} de ${total}`,
      pageWidth - marginX,
      footerY + 1.2,
      { align: 'right' }
    );
  }

  // Save PDF to destinations
  const outputFileName = 'Programa_Mentoria_PoC_MM_Tech_House.pdf';
  const targetPath1 = path.join(__dirname, outputFileName);
  const targetPath2 = path.join(__dirname, 'public', outputFileName);

  const pdfBytes = Buffer.from(doc.output('arraybuffer'));
  fs.writeFileSync(targetPath1, pdfBytes);
  fs.writeFileSync(targetPath2, pdfBytes);

  console.log(`Successfully generated Mentorship PoC Document PDF:`);
  console.log(`1. ${targetPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB, ${totalPages} pages)`);
  console.log(`2. ${targetPath2} (${(pdfBytes.length / 1024).toFixed(1)} KB, ${totalPages} pages)`);
}

generateMentorshipPdf();
