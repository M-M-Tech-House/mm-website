const fs = require('fs');
const path = require('path');
const { jsPDF } = require('jspdf');

function generateSalesLeaderContractPDF() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'letter', // 215.9 x 279.4 mm
  });

  // Load and register official Montserrat fonts in jsPDF
  const fontRegPath = path.join(__dirname, 'fonts/Montserrat-Regular.ttf');
  const fontBoldPath = path.join(__dirname, 'fonts/Montserrat-Bold.ttf');

  if (fs.existsSync(fontRegPath) && fs.existsSync(fontBoldPath)) {
    const regBase64 = fs.readFileSync(fontRegPath).toString('base64');
    const boldBase64 = fs.readFileSync(fontBoldPath).toString('base64');

    doc.addFileToVFS('Montserrat-Regular.ttf', regBase64);
    doc.addFont('Montserrat-Regular.ttf', 'Montserrat', 'normal');

    doc.addFileToVFS('Montserrat-Bold.ttf', boldBase64);
    doc.addFont('Montserrat-Bold.ttf', 'Montserrat', 'bold');

    doc.setFont('Montserrat', 'normal');
  } else {
    doc.setFont('helvetica', 'normal');
  }

  // Set line height factor to 1.35 for clean, legible vertical rhythm without overlaps
  doc.setLineHeightFactor(1.35);

  const pageWidth = 215.9;
  const pageHeight = 279.4;
  const marginX = 20;
  const marginTop = 24;
  const marginBottom = 20;
  const contentWidth = pageWidth - (marginX * 2);

  // Corporate Brand Colors (M&M TECH HOUSE)
  const COLOR_PRIMARY = [38, 65, 100];     // #264164 Deep Navy
  const COLOR_ACCENT = [69, 123, 179];     // #457bb3 Tech Blue
  const COLOR_DARK = [15, 23, 42];         // #0f172a Headings
  const COLOR_BODY = [51, 65, 85];         // #334155 Text
  const COLOR_MUTED = [100, 116, 139];     // #64748b Muted
  const COLOR_BORDER = [226, 232, 240];    // #e2e8f0 Border
  const COLOR_CARD_BG = [248, 250, 252];   // #f8fafc Card background

  // Read Logo
  const logoPath = path.join(__dirname, 'public/images/logo.png');
  let logoBase64 = null;
  if (fs.existsSync(logoPath)) {
    logoBase64 = 'data:image/png;base64,' + fs.readFileSync(logoPath).toString('base64');
  }

  let y = marginTop;

  function newPage() {
    doc.addPage();
    y = marginTop;
  }

  function checkPageBreak(requiredHeight) {
    if (y + requiredHeight > pageHeight - marginBottom) {
      newPage();
      return true;
    }
    return false;
  }

  function drawFirstPageHeader() {
    // Top colored brand bars
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(0, 0, pageWidth, 5, 'F');
    doc.setFillColor(...COLOR_ACCENT);
    doc.rect(0, 5, pageWidth, 1.5, 'F');

    // Logo & Header text
    if (logoBase64) {
      const imgW = 20;
      const imgH = 20 / 1.37; // ~14.6 mm
      doc.addImage(logoBase64, 'PNG', marginX, 10, imgW, imgH, undefined, 'FAST');
    }

    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('M&M TECH HOUSE S.A.S.', marginX + 24, 15);

    doc.setFont('Montserrat', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('NIT: 901363776-2 (Antiguamente WaveSystems S.A.S.)', marginX + 24, 19.5);
    doc.text('Soluciones de Software, Inteligencia Artificial & Transformación Digital', marginX + 24, 23.5);

    // Reference Code Badge on the right
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.roundedRect(pageWidth - marginX - 52, 10.5, 52, 14, 2, 2, 'FD');

    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('CONTRATO DE SERVICIOS', pageWidth - marginX - 48, 15);
    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLOR_DARK);
    doc.text('CPS-MM-2026-004', pageWidth - marginX - 48, 20.5);

    // Separator line below header
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.4);
    doc.line(marginX, 27.5, pageWidth - marginX, 27.5);

    y = 33;

    // Document Titles
    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(12.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('CONTRATO DE PRESTACIÓN DE SERVICIOS INDEPENDIENTES', pageWidth / 2, y, { align: 'center' });
    y += 5.2;

    doc.setFontSize(10);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('LIDERAZGO COMERCIAL, DISEÑO DE EMBUDO DE VENTAS Y CAPACITACIÓN DE SETTERS', pageWidth / 2, y, { align: 'center' });
    y += 6.5;

    // Subtitle pill
    doc.setFillColor(...COLOR_PRIMARY);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(7.2);
    doc.setFont('Montserrat', 'bold');
    const badgeText = 'RÉGIMEN LEGAL Y COMERCIAL DE LA REPÚBLICA DE COLOMBIA';
    const badgeW = doc.getTextWidth(badgeText) + 8;
    doc.roundedRect((pageWidth - badgeW) / 2, y - 3.8, badgeW, 5.2, 1.5, 1.5, 'F');
    doc.text(badgeText, pageWidth / 2, y - 0.2, { align: 'center' });
    y += 8.5;

    drawPartiesCard();
  }

  function drawPartiesCard() {
    const cardHeight = 39;
    checkPageBreak(cardHeight + 4);

    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.4);
    doc.roundedRect(marginX, y, contentWidth, cardHeight, 2, 2, 'FD');

    const col1X = marginX + 4;
    const col2X = marginX + (contentWidth / 2) + 4;

    // Column 1 - CONTRATANTE
    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('EL CONTRATANTE / LA EMPRESA:', col1X, y + 5.5);

    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_DARK);
    doc.text('M&M TECH HOUSE S.A.S.', col1X, y + 10.2);

    doc.setFont('Montserrat', 'normal');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLOR_BODY);
    doc.text('NIT: 901363776-2 (Ant. WaveSystems S.A.S.)', col1X, y + 14.4);
    doc.text('Rep. Legal: Leonardo José Mira Pertuz', col1X, y + 18.6);
    doc.text('C.C. 1.047.395.329 de Cartagena (Exp. 25/04/2006)', col1X, y + 22.8);
    doc.text('Dirección: Socorro, plan 554, MZ 101 LT 3, Cartagena', col1X, y + 27.0);
    doc.text('Ciudad: Cartagena, Bolívar, Colombia', col1X, y + 31.2);
    doc.text('Correo: info@mmtechhouse.co', col1X, y + 35.4);

    // Divider line between columns
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(col2X - 2, y + 3, col2X - 2, y + cardHeight - 3);

    // Column 2 - CONTRATISTA
    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('EL CONTRATISTA / CONSULTOR:', col2X, y + 5.5);

    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_DARK);
    doc.text('ALVARO JORGE ACOSTA PEÑA', col2X, y + 10.2);

    doc.setFont('Montserrat', 'normal');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLOR_BODY);
    doc.text('C.C. N° 1.069.719.017 de Fusagasugá', col2X, y + 14.4);
    doc.text('Municipio: Fusagasugá, Cundinamarca', col2X, y + 18.6);
    doc.text('Correo: liderazgoconproposito30@gmail.com', col2X, y + 22.8);
    doc.text('Calidad: Consultor / Líder Comercial Independiente', col2X, y + 27.0);
    doc.text('Plazo de Ejecución: Treinta (30) días calendario', col2X, y + 31.2);
    doc.text('Régimen: Prestación de Servicios (Sin subordinación)', col2X, y + 35.4);

    y += cardHeight + 5;
  }

  function addSectionHeader(title) {
    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(8.4);
    const dim = doc.getTextDimensions(title, { maxWidth: contentWidth - 6 });

    checkPageBreak(dim.h + 8);
    y += 2.5;

    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(marginX, y - 3.2, 2.5, dim.h + 0.6, 'F');

    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(title, marginX + 5, y, { maxWidth: contentWidth - 6 });
    y += dim.h + 3.2;
  }

  function addParagraph(text, isBold = false) {
    doc.setFont('Montserrat', isBold ? 'bold' : 'normal');
    doc.setFontSize(7.7);
    doc.setTextColor(...COLOR_BODY);

    const dim = doc.getTextDimensions(text, { maxWidth: contentWidth });
    checkPageBreak(dim.h + 3);
    doc.text(text, marginX, y, { align: 'justify', maxWidth: contentWidth });
    y += dim.h + 3.2;
  }

  // BULLET POINTS WITH FULL DIMENSION ADVANCEMENT TO PREVENT OVERLAPPING
  function addBullet(bulletTitle, bulletText) {
    const bulletWidth = contentWidth - 7;

    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(7.9);
    const titleDim = doc.getTextDimensions(`•  ${bulletTitle}`, { maxWidth: contentWidth - 3 });

    doc.setFont('Montserrat', 'normal');
    doc.setFontSize(7.5);
    const bodyDim = doc.getTextDimensions(bulletText, { maxWidth: bulletWidth });

    // Check if the whole bullet fits or breaks cleanly
    checkPageBreak(titleDim.h + bodyDim.h + 5);

    // 1. Draw Bullet Title
    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(7.9);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(`•  ${bulletTitle}`, marginX + 2, y, { maxWidth: contentWidth - 3 });
    y += titleDim.h + 2.5; // Clear space: advances Y completely below the title!

    // 2. Draw Bullet Body Text (Indented)
    doc.setFont('Montserrat', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_BODY);
    doc.text(bulletText, marginX + 7, y, { align: 'justify', maxWidth: bulletWidth });
    y += bodyDim.h + 3.8; // Clear space before next item
  }

  function drawFinancialTable() {
    const tableHeight = 36;
    checkPageBreak(tableHeight + 5);

    // Box Container
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.roundedRect(marginX, y, contentWidth, tableHeight, 2, 2, 'FD');

    // Header row
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(marginX, y, contentWidth, 7, 'F');
    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(255, 255, 255);
    doc.text('CONCEPTO / ETAPA DE PAGO', marginX + 4, y + 4.8);
    doc.text('MONTO USD', marginX + 75, y + 4.8);
    doc.text('TASA PACTADA', marginX + 105, y + 4.8);
    doc.text('VALOR LIQUIDADO EN COP', marginX + 135, y + 4.8);

    // Rows
    const rows = [
      { desc: '1. Anticipo Inicial (A la Firma del Contrato)', usd: '$700,00 USD', rate: '$3.181,91 COP', cop: '$2.227.337 COP' },
      { desc: '2. Saldo Posterior (Por Mutuo Acuerdo Escrito)', usd: '$300,00 USD', rate: '$3.181,91 COP', cop: '$954.573 COP' },
      { desc: 'TOTAL HONORARIOS FIJOS INTEGRALES', usd: '$1.000,00 USD', rate: '$3.181,91 COP', cop: '$3.181.910 COP' },
    ];

    let rowY = y + 7;
    rows.forEach((r, idx) => {
      const isTotal = idx === rows.length - 1;
      if (isTotal) {
        doc.setFillColor(241, 245, 249);
        doc.rect(marginX, rowY, contentWidth, 7.5, 'F');
        doc.setFont('Montserrat', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(...COLOR_PRIMARY);
      } else {
        doc.setFont('Montserrat', 'normal');
        doc.setFontSize(7.3);
        doc.setTextColor(...COLOR_BODY);
      }

      doc.text(r.desc, marginX + 4, rowY + 5.0);
      doc.text(r.usd, marginX + 75, rowY + 5.0);
      doc.text(r.rate, marginX + 105, rowY + 5.0);
      doc.text(r.cop, marginX + 135, rowY + 5.0);

      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.2);
      doc.line(marginX, rowY + 7.5, marginX + contentWidth, rowY + 7.5);
      rowY += 7.5;
    });

    y += tableHeight + 4.5;
  }

  function addCalloutBox(title, text, type = 'ip') {
    const isIP = type === 'ip';
    const bg = isIP ? [254, 252, 232] : [240, 253, 244];
    const border = isIP ? [202, 138, 4] : [22, 163, 74];
    const textCol = isIP ? [133, 77, 14] : [22, 101, 52];

    doc.setFont('Montserrat', 'normal');
    doc.setFontSize(7.4);
    const dim = doc.getTextDimensions(text, { maxWidth: contentWidth - 12 });
    const boxH = dim.h + 12;

    checkPageBreak(boxH + 4);

    doc.setFillColor(...bg);
    doc.setDrawColor(...border);
    doc.roundedRect(marginX, y, contentWidth, boxH, 1.5, 1.5, 'FD');

    // Left thick bar
    doc.setFillColor(...border);
    doc.rect(marginX, y, 2.5, boxH, 'F');

    // Title
    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...textCol);
    doc.text(title, marginX + 6, y + 4.8);

    // Body text
    doc.setFont('Montserrat', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...textCol);
    doc.text(text, marginX + 6, y + 9.2, { align: 'justify', maxWidth: contentWidth - 12 });

    y += boxH + 4.0;
  }

  function drawSignatures() {
    const sigBoxHeight = 48;
    checkPageBreak(sigBoxHeight + 15);

    doc.setFont('Montserrat', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLOR_MUTED);
    const dateText = 'En constancia de aceptación, consentimiento libre y conformidad con todas y cada una de las cláusulas pactadas, se suscribe el presente acuerdo en dos (2) ejemplares de idéntico tenor y valor legal, en Cartagena y Fusagasugá, a los 13 días del mes de Octubre de 2026.';
    const dimDate = doc.getTextDimensions(dateText, { maxWidth: contentWidth });
    doc.text(dateText, marginX, y, { align: 'justify', maxWidth: contentWidth });
    y += dimDate.h + 7;

    const boxWidth = (contentWidth - 10) / 2;
    const box1X = marginX;
    const box2X = marginX + boxWidth + 10;

    // Line 1 - Contratante
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.4);
    doc.line(box1X, y + 16, box1X + boxWidth, y + 16);

    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('POR EL CONTRATANTE / LA EMPRESA:', box1X, y + 5);

    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_DARK);
    doc.text('LEONARDO JOSÉ MIRA PERTUZ', box1X, y + 21);

    doc.setFont('Montserrat', 'normal');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLOR_BODY);
    doc.text('C.C. N° 1.047.395.329 de Cartagena (Exp. 25/04/2006)', box1X, y + 25.4);
    doc.text('Representante Legal - M&M TECH HOUSE S.A.S.', box1X, y + 29.6);
    doc.text('NIT: 901363776-2 (Ant. WaveSystems S.A.S.)', box1X, y + 33.8);
    doc.text('Dirección: Socorro, plan 554, MZ 101 LT 3, Cartagena', box1X, y + 38.0);
    doc.text('info@mmtechhouse.co', box1X, y + 42.2);

    // Line 2 - Contratista
    doc.setDrawColor(...COLOR_ACCENT);
    doc.setLineWidth(0.4);
    doc.line(box2X, y + 16, box2X + boxWidth, y + 16);

    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('POR EL CONTRATISTA / CONSULTOR:', box2X, y + 5);

    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_DARK);
    doc.text('ALVARO JORGE ACOSTA PEÑA', box2X, y + 21);

    doc.setFont('Montserrat', 'normal');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLOR_BODY);
    doc.text('C.C. N° 1.069.719.017 de Fusagasugá', box2X, y + 25.4);
    doc.text('Líder Comercial / Consultor Independiente', box2X, y + 29.6);
    doc.text('Calidad: Contratista Independiente', box2X, y + 33.8);
    doc.text('Domicilio: Fusagasugá, Cundinamarca', box2X, y + 38.0);
    doc.text('liderazgoconproposito30@gmail.com', box2X, y + 42.2);

    y += sigBoxHeight + 6;
  }

  // BUILD DOCUMENT CONTENT
  drawFirstPageHeader();

  // PREAMBLE
  addParagraph(
    'Entre los suscritos, a saber: por una parte, M&M TECH HOUSE S.A.S. (sociedad legalmente constituida bajo las leyes de la República de Colombia, identificada con NIT 901363776-2), debidamente representada por su Representante Legal, LEONARDO JOSÉ MIRA PERTUZ, identificado con Cédula de Ciudadanía N° 1.047.395.329 de Cartagena; y por la otra parte, ALVARO JORGE ACOSTA PEÑA, mayor de edad, identificado con Cédula de Ciudadanía N° 1.069.719.017 de Fusagasugá (Cundinamarca), convienen celebrar el presente CONTRATO DE PRESTACIÓN DE SERVICIOS PROFESIONALES INDEPENDIENTES, sujeto a las siguientes cláusulas:'
  );

  // CLÁUSULA 1
  addSectionHeader('CLÁUSULA PRIMERA. – OBJETO DEL CONTRATO');
  addParagraph(
    'El CONTRATISTA, obrando con plena autonomía técnica, administrativa y directiva, se compromete para con el CONTRATANTE a prestar sus servicios profesionales independientes de liderazgo, consultoría e implementación comercial, orientados al diseño, estructuración, puesta a punto, validación y entrega operativa del Embudo de Ventas (Sales Funnel) integral de M&M TECH HOUSE S.A.S., así como la estructuración, reclutamiento y capacitación del equipo de prospectadores (setters).'
  );

  // CLÁUSULA 2
  addSectionHeader('CLÁUSULA SEGUNDA. – ALCANCE DE LOS SERVICIOS Y ENTREGABLES');
  addParagraph('En desarrollo del objeto pactado, el CONTRATISTA ejecutará de manera integral las siguientes actividades y entregables:');
  addBullet(
    '1. Diseño y Montaje del Embudo de Ventas (Sales Funnel):',
    'Definición de las etapas del ciclo comercial (prospección en frío, contacto inicial, calificación de leads, agendamiento de demostraciones técnicas y seguimiento comercial). Estandarización de criterios de calificación de clientes potenciales (ICP - Perfil de Cliente Ideal) aplicados al portafolio de soluciones tecnológicas y de software de M&M TECH HOUSE.'
  );
  addBullet(
    '2. Protocolo de Comunicación y Sincronización con Marketing:',
    'Establecimiento del flujo de traspaso de prospectos (lead handoff) y acuerdos de nivel de servicio (SLA) entre el área de mercadeo y el equipo comercial. Definición de canales, frecuencia y formatos de retroalimentación operativa sobre la calidad y conversión de los prospectos.'
  );
  addBullet(
    '3. Reclutamiento, Selección y Capacitación de Setters:',
    'Definición del perfil idóneo de los prospectadores comerciales (appointment setters). Conducción del proceso de convocatoria, entrevistas y selección de los candidatos. Diseño e impartición de un programa intensivo de capacitación teórica y práctica para los setters, asegurando su pleno entendimiento de la propuesta de valor y del portafolio técnico de la empresa.'
  );
  addBullet(
    '4. Elaboración de Guiones y Scripts de Diálogo para Closers:',
    'Redacción y entrega de los guiones oficiales (scripts) y playbooks de conversación dirigidos a los closers (cerradores de ventas), estableciendo cómo hablar con los prospectos, estructura de la llamada (diagnóstico, presentación de soluciones, resolución de objeciones y técnicas de cierre comercial).'
  );
  addCalloutBox(
    'PARÁGRAFO TÉCNICO (SOPORTE DE PROGRAMACIÓN M&M):',
    'Las Partes acuerdan expresamente que la programación técnica, integración computacional, desarrollo o automatización de dichos scripts y flujos comerciales mediante herramientas de software o bots podrá ser apoyada y ejecutada por el equipo de ingeniería y desarrollo de M&M TECH HOUSE S.A.S.',
    'highlight'
  );
  addBullet(
    '5. Selección y Parametrización de Herramientas Tecnológicas:',
    'Evaluación, recomendación y configuración de la suite de software comercial adecuada (CRM, software de mensajería, control de agenda y pipeline de ventas), dejando el entorno plenamente listo para la operación continua de la empresa.'
  );

  // CLÁUSULA 3
  addSectionHeader('CLÁUSULA TERCERA. – PLAZO DE EJECUCIÓN');
  addParagraph(
    'El plazo para la ejecución completa y entrega a satisfacción del objeto contratado será de treinta (30) días calendario, contados a partir de la firma del presente contrato y del desembolso del anticipo pactado. Dicho plazo podrá prorrogarse únicamente mediante documento escrito suscrito de mutuo acuerdo entre las Partes.'
  );

  // CLÁUSULA 4
  addSectionHeader('CLÁUSULA CUARTA. – HONORARIOS, TASA DE CAMBIO Y FORMA DE PAGO');
  addParagraph(
    'Como contraprestación total, fija e integral por la adecuada y oportuna ejecución de los servicios encomendados, el CONTRATANTE pagará al CONTRATISTA una remuneración única de UN MIL DÓLARES DE LOS ESTADOS UNIDOS DE AMÉRICA ($1.000 USD), liquidados y pagaderos en pesos colombianos (COP) a la tasa fija acordada de $3.181,91 COP por cada USD, para un valor total de TRES MILLONES CIENTO OCHENTA Y UN MIL NOVECIENTOS DIEZ PESOS M/CTE ($3.181.910 COP):'
  );

  drawFinancialTable();

  addParagraph(
    'Condición de Saldo: La suma de $300 USD ($954.573 COP) será desembolsada en la fecha o hito posterior que las Partes definan expresamente por mutuo acuerdo escrito.'
  );
  addCalloutBox(
    'PARÁGRAFO PRIMERO – TARIFA ÚNICA INTEGRAL (SIN COMISIONES):',
    'Las Partes dejan expresa constancia de que los honorarios pactados constituyen una remuneración integral fija por el servicio contratado. En consecuencia, el presente contrato no contempla comisiones sobre ventas cerradas, bonos por desempeño comercial ni porcentajes sobre ingresos de M&M TECH HOUSE S.A.S.',
    'highlight'
  );
  addParagraph(
    'PARÁGRAFO SEGUNDO (DESEMBOLSO): Los pagos se realizarán mediante transferencia electrónica bancaria a la cuenta en Colombia que para tal efecto informe el CONTRATISTA, contra presentación de la respectiva cuenta de cobro.'
  );

  // CLÁUSULA 5
  addSectionHeader('CLÁUSULA QUINTA. – PROPIEDAD INTELECTUAL Y CESIÓN TOTAL DE DERECHOS');
  addCalloutBox(
    'PROPIEDAD EXCLUSIVA Y DERECHO DE USO PERPETUO DE M&M TECH HOUSE S.A.S.:',
    'Todo el proceso comercial, metodologías, flujos de trabajo, diagramas de embudo, guiones (scripts), manuales operativos, bases de datos de prospección, secuencias de comunicación y configuraciones en software implementadas durante el contrato pertenecerán de manera exclusiva y definitiva a M&M TECH HOUSE S.A.S. El CONTRATISTA cede a título universal, total, exclusivo y perpetuo todos los derechos patrimoniales de autor sobre las obras creadas. M&M TECH HOUSE queda facultada para continuar utilizando, adaptando y operando el embudo y sus herramientas de manera indefinida sin generar pagos adicionales o regalías.',
    'ip'
  );

  // SALTO DE PÁGINA: Iniciar Cláusulas 6, 7, 8, 9 y Firmas en la Página 3
  newPage();

  // CLÁUSULA 6
  addSectionHeader('CLÁUSULA SEXTA. – CONFIDENCIALIDAD Y NO DIVULGACIÓN');
  addParagraph(
    'El CONTRATISTA se compromete a mantener estricta reserva y confidencialidad respecto de toda la información técnica, comercial, estratégica, financiera y listados de prospectos o clientes a los que tenga acceso. Las obligaciones de confidencialidad asumidas se rigen y complementan en su totalidad por el Acuerdo de Confidencialidad y No Divulgación (NDA) celebrado previamente entre las Partes.'
  );

  // CLÁUSULA 7
  addSectionHeader('CLÁUSULA SÉPTIMA. – INDEPENDENCIA Y AUSENCIA DE RELACIÓN LABORAL');
  addParagraph(
    'El presente contrato es de naturaleza estrictamente civil y comercial. El CONTRATISTA actuará con plena autonomía técnica y directiva, sin subordinación laboral en los términos del Código Sustantivo del Trabajo. No se genera ningún tipo de relación de empleo, prestaciones sociales, vacaciones, cesantías ni indemnizaciones. El CONTRATISTA es el único responsable de su afiliación y aportes al Sistema de Seguridad Social Integral en Colombia.'
  );

  // CLÁUSULA 8
  addSectionHeader('CLÁUSULA OCTAVA. – OBLIGACIONES DEL CONTRATANTE');
  addParagraph(
    'El CONTRATANTE se obliga a: (i) Pagar oportunamente los honorarios pactados; (ii) Suministrar oportunamente la información comercial del portafolio técnico; (iii) Facilitar el apoyo técnico del equipo de ingenieros para la automatización e integración de scripts; y (iv) Otorgar los accesos y licencias necesarias a las herramientas informáticas acordadas.'
  );

  // CLÁUSULA 9
  addSectionHeader('CLÁUSULA NOVENA. – DOMICILIO CONTRACTUAL, LEY APLICABLE Y FIRMA ELECTRÓNICA');
  addParagraph(
    'Para todos los efectos legales, se fija como domicilio contractual la ciudad de Cartagena, Bolívar (Socorro, plan 554, MZ 101 LT 3). El contrato se rige íntegramente por las leyes de la República de Colombia. Las Partes otorgan plena validez jurídica y probatoria a la firma electrónica o digital conforme a la Ley 527 de 1999 y el Decreto 2364 de 2012.'
  );

  // SIGNATURES
  drawSignatures();

  // POST-PROCESSING: RUNNING HEADERS & FOOTERS WITH M&M BRANDING
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);

    // Running Header for pages 2 and onwards
    if (i > 1) {
      if (logoBase64) {
        doc.addImage(logoBase64, 'PNG', marginX, 6.5, 9, 9 / 1.37, undefined, 'FAST');
      }

      doc.setFont('Montserrat', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...COLOR_PRIMARY);
      doc.text('M&M TECH HOUSE S.A.S.', marginX + 11, 10.5);

      doc.setFont('Montserrat', 'normal');
      doc.setFontSize(7.1);
      doc.setTextColor(...COLOR_MUTED);
      doc.text('•  Contrato de Prestación de Servicios  •  Alvaro Jorge Acosta Peña', marginX + 47, 10.5);

      doc.setFont('Montserrat', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text('CPS-MM-2026-004', pageWidth - marginX, 10.5, { align: 'right' });

      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.3);
      doc.line(marginX, 14, pageWidth - marginX, 14);
    }

    // Running Footer on all pages
    const footerY = pageHeight - 12;

    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(marginX, footerY - 3, pageWidth - marginX, footerY - 3);

    // Decorative colored bar at very bottom
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(0, pageHeight - 2.5, pageWidth, 2.5, 'F');

    doc.setFont('Montserrat', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(
      'M&M TECH HOUSE S.A.S. • NIT: 901363776-2 • Socorro, plan 554, MZ 101 LT 3, Cartagena Bolivar • info@mmtechhouse.co',
      marginX,
      footerY + 1.5
    );

    doc.setFont('Montserrat', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(`Página ${i} de ${totalPages}`, pageWidth - marginX, footerY + 1.5, { align: 'right' });
  }

  // OUTPUT PATHS
  const outputFileName = 'Contrato_Prestacion_Servicios_Lider_Ventas_MM_Alvaro_Acosta.pdf';
  const outPathRoot = path.join(__dirname, outputFileName);
  const outPathPublic = path.join(__dirname, 'public', outputFileName);

  const pdfBytes = doc.output('arraybuffer');
  const buffer = Buffer.from(pdfBytes);

  fs.writeFileSync(outPathRoot, buffer);
  fs.writeFileSync(outPathPublic, buffer);

  console.log('PDF generado exitosamente con branding oficial de M&M, Montserrat y cero solapamiento:');
  console.log(`- ${outPathRoot} (${(buffer.length / 1024).toFixed(1)} KB)`);
  console.log(`- ${outPathPublic} (${(buffer.length / 1024).toFixed(1)} KB)`);
  console.log(`Total páginas generadas: ${totalPages}`);
}

generateSalesLeaderContractPDF();
