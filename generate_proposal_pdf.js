const fs = require('fs');
const path = require('path');
const { jsPDF } = require('jspdf');

function generateProposal() {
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
  const COLOR_PRIMARY = [38, 65, 100];      // #264164 Deep Navy
  const COLOR_ACCENT = [69, 123, 179];      // #457bb3 Tech Blue
  const COLOR_DARK = [15, 23, 42];          // #0f172a Deep Slate Headings
  const COLOR_BODY = [51, 65, 85];          // #334155 Slate Text
  const COLOR_MUTED = [100, 116, 139];      // #64748b Gray Muted
  const COLOR_BORDER = [226, 232, 240];     // #e2e8f0 Border
  const COLOR_CARD_BG = [248, 250, 252];    // #f8fafc Light Card
  const COLOR_HIGHLIGHT = [16, 185, 129];   // #10b981 Emerald/Green accent
  const COLOR_RECEIPT_BG = [253, 253, 254]; // Thermal receipt off-white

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
    // Top colored accent bar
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
    doc.text('NIT: 901363776-2 • Soluciones Tecnológicas & Software Empresarial', marginX + 22, 18);
    doc.text('Plataforma Integral de Gestión Comercial: EnCaja POS, Kardex & Cartera', marginX + 22, 21.8);

    // Reference Code Badge on the right
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.roundedRect(pageWidth - marginX - 50, 9.5, 50, 13, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('PROPUESTA COMERCIAL', pageWidth - marginX - 46, 13.5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_DARK);
    doc.text('PROP-ENCAJA-2026-001', pageWidth - marginX - 46, 18.5);

    // Separator line below header
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.4);
    doc.line(marginX, 25.5, pageWidth - marginX, 25.5);

    y = 30.5;

    // Document Main Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12.5);
    doc.setTextColor(...COLOR_PRIMARY);
    const mainTitle = 'PROPUESTA DE SERVICIOS TECNOLÓGICOS Y SOFTWARE';
    doc.text(mainTitle, pageWidth / 2, y, { align: 'center' });
    y += 5.0;

    doc.setFontSize(10.5);
    doc.setTextColor(...COLOR_ACCENT);
    const subTitle = 'SISTEMA ENCAJA: POS, KARDEX, CARTERA & CALENDARIO';
    doc.text(subTitle, pageWidth / 2, y, { align: 'center' });
    y += 5.8;

    // Subtitle pill
    doc.setFillColor(...COLOR_PRIMARY);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(7.0);
    doc.setFont('helvetica', 'bold');
    const badgeText = 'SOLUCIÓN ESPECIALIZADA PARA CONTROL COMERCIAL Y AUTONOMÍA OPERATIVA';
    const badgeW = doc.getTextWidth(badgeText) + 8;
    doc.roundedRect((pageWidth - badgeW) / 2, y - 3.6, badgeW, 4.8, 1.2, 1.2, 'F');
    doc.text(badgeText, pageWidth / 2, y - 0.2, { align: 'center' });
    y += 7.5;

    // Parties Box / Metadata Box
    drawClientCard();
  }

  function drawClientCard() {
    const cardHeight = 33;
    checkPageBreak(cardHeight + 4);

    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.4);
    doc.roundedRect(marginX, y, contentWidth, cardHeight, 2, 2, 'FD');

    // Left accent vertical bar
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(marginX, y, 2.5, cardHeight, 'F');

    // Columns setup
    const colW = (contentWidth - 8) / 2;
    const col1X = marginX + 5;
    const col2X = marginX + 5 + colW;

    // Col 1: Proveedor / M&M TECH HOUSE
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('PROVEEDOR TECNOLÓGICO:', col1X, y + 5.2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_DARK);
    doc.text('M&M TECH HOUSE S.A.S.', col1X, y + 9.6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_BODY);
    doc.text('NIT: 901363776-2', col1X, y + 13.6);
    doc.text('Representante Legal: Leonardo José Mira Pertuz (C.C. 1.047.395.329)', col1X, y + 17.6);
    doc.text('Contacto: info@mmtechhouse.co • www.mmtechhouse.com', col1X, y + 21.6);
    doc.text('Producto: EnCaja (Software Integral POS, Kardex & Cartera)', col1X, y + 25.6);
    doc.text('Modalidad: Plataforma Empresarial con Operación Autónoma', col1X, y + 29.6);

    // Divider line between columns
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(col2X - 2, y + 3, col2X - 2, y + cardHeight - 3);

    // Col 2: Datos de la Propuesta / Destinatario
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('DETALLES DE LA PROPUESTA:', col2X, y + 5.2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLOR_DARK);
    doc.text('CLIENTE / COMERCIO DESTINATARIO', col2X, y + 9.6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_BODY);
    doc.text('Tipo de Solución: Software POS, Inventarios, Cartera & Calendario', col2X, y + 13.6);
    doc.text('Modalidad: Suscripción Mensual o Anual (Opción con Descuento)', col2X, y + 17.6);
    doc.text('Fecha de Emisión: Octubre de 2026', col2X, y + 21.6);
    doc.text('Vigencia de la Oferta: 30 días calendario', col2X, y + 25.6);
    doc.text('Puesta en Marcha: Inmediata (Capacitación y Parametrización Incluida)', col2X, y + 29.6);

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

  // JUSTIFIED PARAGRAPHS
  function addParagraph(text, isBold = false) {
    doc.setFont('helvetica', isBold ? 'bold' : 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLOR_BODY);

    const dim = doc.getTextDimensions(text, { maxWidth: contentWidth });
    checkPageBreak(dim.h + 2.5);
    doc.text(text, marginX, y, { align: 'justify', maxWidth: contentWidth });
    y += dim.h + 2.8;
  }

  // JUSTIFIED BULLET POINTS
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

  addSectionHeader('1. RESUMEN EJECUTIVO Y OBJETIVO DE LA SOLUCIÓN');
  addParagraph(
    'M&M TECH HOUSE S.A.S. se complace en presentar la propuesta comercial y técnica para la adopción del sistema EnCaja, una plataforma de software diseñada rigurosamente para optimizar las operaciones diarias de puntos de venta, el control de mercancías, la administración de cuentas por cobrar y la planificación temporal de comercios y empresas del sector retail y de servicios.'
  );
  addParagraph(
    'La solución EnCaja surge para resolver de raíz las fugas operativas que se producen al llevar ventas en papel, cuadernos o herramientas desconectadas. El sistema centraliza en un único entorno robusto y ágil cada transacción de venta, la rotación de bodega y la cartera de fiados, asegurando orden absoluto y disponibilidad en todo momento.'
  );

  addSectionHeader('2. MÓDULO I – PUNTO DE VENTA (POS + TIRILLA POS / RECIBO DE CAJA)');
  addParagraph(
    'El módulo POS de EnCaja agiliza la atención al mostrador con una interfaz limpia, intuitiva y rápida, permitiendo facturar en segundos y llevar el control estricto de cada ingreso:'
  );
  addBullet(
    'Facturación Ágil & Emisión de Comprobantes Térmicos y Digitales',
    'Permite buscar artículos por descripción o lector de código de barras. Genera tirillas de venta térmica tipo POS (58mm / 80mm) con numeración consecutiva, resolución DIAN parametrizable y recibos digitales oficiales en PDF listos para enviar por WhatsApp o correo electrónico.'
  );
  addBullet(
    'Múltiples Medios de Pago & Modalidad Mixta',
    'Soporte completo para pagos en efectivo, transferencias electrónicas (Bancolombia, Nequi, Daviplata, PSE), datáfono/tarjetas y cobro a crédito ("Fiado"), registrando de forma exacta los montos recibidos y el cálculo de cambio.'
  );
  addBullet(
    'Control de Caja, Movimientos y Cuadre de Turno',
    'Registro de base inicial de apertura, egresos menores de caja menor, ingresos adicionales y arqueo de caja con desglose detallado por medio de pago para prevenir descuadres y verificar saldos en cada jornada.'
  );

  // ================= PAGE 2 =================
  newPage();

  addSectionHeader('3. MÓDULO II – CONTROL DE INVENTARIO Y KARDEX AUTOMATIZADO');
  addParagraph(
    'El inventario constituye el núcleo financiero y operativo de cualquier negocio comercial. El módulo de inventario de EnCaja provee trazabilidad integral de existencias para evitar pérdidas y garantizar abastecimiento permanente:'
  );
  addBullet(
    'Kardex Autónomo y Trazabilidad de Movimientos',
    'Actualización automática del stock tras cada venta registrada o compra ingresada al software. Bitácora clara de compras a proveedores, salidas de mostrador, mermas, averías y devoluciones.'
  );
  addBullet(
    'Alertas Preventivas de Stock Mínimo',
    'Monitoreo inteligente de niveles críticos de mercancía que advierte con anticipación cuándo un producto está próximo a agotarse, optimizando la recompra sin sobrecostos de última hora.'
  );
  addBullet(
    'Control de Márgenes y Costeo de Mercancía',
    'Cálculo automático de costo unitario, precios de venta por escalas o volumen y valorización global de bodega, permitiendo conocer con certeza la rentabilidad bruta de cada producto comercializado.'
  );

  addSectionHeader('4. MÓDULO III – CRM, HISTORIAL DE CLIENTES Y FIADOS SIN LÍMITE DE PRÉSTAMO');
  addParagraph(
    'La relación con los clientes y la administración de la cartera son pilares fundamentales de la confianza comercial. EnCaja profesionaliza la gestión crediticia otorgando máxima libertad comercial:'
  );
  addBullet(
    'Directorio de Clientes y Trazabilidad Comercial',
    'Consolidación de base de datos con nombre, cédula o NIT, número de contacto, dirección y correo electrónico. Cada cliente cuenta con un historial completo de sus transacciones y hábitos de compra.'
  );
  addBullet(
    'Gestión de Cuentas por Cobrar y "Fiados" Sin Límite de Préstamo',
    'Los fiados y ventas a crédito no tienen límite de préstamo impuesto por el sistema. El comercio tiene plena autonomía para otorgar crédito a sus clientes sin topes restrictivos ni bloqueos de venta, asociando cada venta fiada al cliente correspondiente.'
  );
  addBullet(
    'Control y Liquidación Individual de Facturas Fiadas',
    'Trazabilidad clara de cada factura o transacción registrada bajo la modalidad a crédito. Permite consultar el estado de cada venta por cliente y liquidar o marcar como pagada cada factura de forma ágil e independiente al momento de recibir el pago.'
  );

  addSectionHeader('5. MÓDULO IV – MÓDULO DE CALENDARIO Y CRONOGRAMA OPERATIVO');
  addParagraph(
    'El módulo de calendario permite coordinar y supervisar todas las operaciones comerciales organizadas cronológicamente, aportando orden financiero y previsibilidad al negocio:'
  );
  addBullet(
    'Filtro Temporal y Consulta por Fechas (Día / Mes / Año)',
    'Herramienta de selección por fecha que permite auditar ventas, egresos de caja y compras correspondientes a cualquier jornada, semana o mes, facilitando cierres contables periódicos.'
  );
  addBullet(
    'Seguimiento a Vencimientos de Cobros y Pagos a Proveedores',
    'Programación de compromisos de pago de clientes fiados y vencimientos de facturas de proveedores en fechas determinadas, evitando olvidos de cobro y manteniendo la liquidez del negocio.'
  );

  addSectionHeader('6. ARQUITECTURA TECNOLÓGICA Y OPERACIÓN AUTÓNOMA (LOCAL-FIRST)');
  addParagraph(
    'El sistema EnCaja está construido con una arquitectura sólida concebida por M&M Tech House para brindar máxima estabilidad y seguridad operativa:'
  );
  addBullet(
    'Operación Autónoma Sin Dependencia de Tiempo Real ni Internet Permanente',
    'El sistema opera bajo un enfoque local-first autónomo. No requiere conexión en tiempo real permanente para procesar ventas, emitir tirillas ni consultar clientes; su caja jamás se detiene si la red o el servicio de internet presenta fallas.'
  );
  addBullet(
    'Sincronización Inteligente & Respaldos Periódicos',
    'Mecanismo de sincronización y copias de seguridad periódicas en infraestructura segura en la nube de M&M Tech House, garantizando la preservación, integridad y protección de la información transaccional de su negocio.'
  );

  // ================= PAGE 3 =================
  newPage();

  addSectionHeader('7. MODELOS DE SALIDAS DOCUMENTALES OFICIALES DEL SISTEMA');
  addParagraph(
    'El sistema EnCaja ofrece salidas de impresión y formatos digitales de alta fidelidad, diseñados según la normativa comercial colombiana. A continuación se presentan los ejemplos reales de documentos generados por el software:'
  );

  // Draw the two real invoice examples side by side
  drawInvoiceExamples();

  addParagraph(
    'Ambos modelos pueden imprimirse directamente en impresoras térmicas (58mm y 80mm por Bluetooth/USB) o generarse como archivos PDF estándar listos para enviar por canales de mensajería instantánea o correo electrónico, sin costo adicional por documento.'
  );

  // ================= PAGE 4 =================
  newPage();

  addSectionHeader('8. PROPUESTA ECONÓMICA Y PLANES DE SUSCRIPCIÓN');
  addParagraph(
    'M&M TECH HOUSE S.A.S. ofrece un esquema de licenciamiento y soporte integral con dos alternativas claras, diseñadas para brindar flexibilidad o el máximo beneficio económico:'
  );

  // Pricing Cards
  drawPricingCards();

  addSectionHeader('9. CRONOGRAMA DE IMPLEMENTACIÓN, CAPACITACIÓN Y SOPORTE');
  addParagraph(
    'La puesta en marcha del sistema EnCaja se ejecuta con un plan estructurado para garantizar continuidad de negocio:'
  );
  addBullet(
    'Parametrización y Puesta en Marcha (Día 1 a 2)',
    'Configuración de datos fiscales del comercio (NIT, dirección, resolución DIAN, cuentas bancarias de cobro), carga del logo institucional y parametrización de medios de pago.'
  );
  addBullet(
    'Carga de Catálogo Inicial y Capacitación al Personal',
    'Importación de artículos y precios base. Capacitación práctica dirigida a administradores y personal de caja en el uso de POS, Kardex, Cartera de Fiados y Calendario.'
  );
  addBullet(
    'Soporte Técnico Continuo y Acompañamiento Empresarial',
    'Canal directo de atención para resolver dudas operativas, asistencia técnica remota y entrega de mejoras funcionales del software sin costos ocultos.'
  );

  addSectionHeader('10. CONDICIONES COMERCIALES Y VALIDEZ');
  addParagraph(
    '• Forma de Pago: Pago anticipado mensual o anual a nombre de M&M Tech House S.A.S. mediante transferencia electrónica (Bancolombia, PSE, Nequi).\n• Equipamiento Compatible: Computador de escritorio, portátil o terminal con periféricos estándar (lector USB y mini impresora térmica USB o Bluetooth).\n• Validez de la Oferta: 30 días calendario a partir de su fecha de emisión.'
  );

  // Acceptance & Signatures
  drawSignaturesSection();

  // Apply Headers and Footers to all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    drawPageHeaderFooter(i, totalPages);
  }

  // Helper: Draw Examples on Page 3
  function drawInvoiceExamples() {
    const cardH = 175;
    const gap = 6;
    const colW = (contentWidth - gap) / 2;
    const col1X = marginX;
    const col2X = marginX + colW + gap;

    // ----- COLUMN 1: EJEMPLO FACTURA POS (TIRILLA 80MM) -----
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.4);
    doc.roundedRect(col1X, y, colW, cardH, 2.5, 2.5, 'FD');

    // Title banner
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(col1X, y, colW, 7, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(255, 255, 255);
    doc.text('EJEMPLO: FACTURA POS (TIRILLA TÉRMICA 80MM)', col1X + colW / 2, y + 4.8, { align: 'center' });

    // Inner receipt container
    const recW = colW - 6;
    const recX = col1X + 3;
    const recY = y + 9;
    const recH = cardH - 12;

    doc.setFillColor(...COLOR_RECEIPT_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.roundedRect(recX, recY, recW, recH, 1.5, 1.5, 'FD');

    let py = recY + 5;
    doc.setFont('courier', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(0, 0, 0);
    doc.text('EL CHARCO DEL INGENIERO', recX + recW / 2, py, { align: 'center' });
    py += 3.8;

    doc.setFont('courier', 'normal');
    doc.setFontSize(6.5);
    doc.text('CC/NIT: 900.123.456-7', recX + recW / 2, py, { align: 'center' });
    py += 3.2;
    doc.text('Régimen Responsable de IVA', recX + recW / 2, py, { align: 'center' });
    py += 3.2;
    doc.text('Calle 123 # 45-67, Ciudad', recX + recW / 2, py, { align: 'center' });
    py += 3.2;
    doc.text('Tel: 300 123 4567', recX + recW / 2, py, { align: 'center' });
    py += 4.5;

    doc.setFont('courier', 'bold');
    doc.setFontSize(7.2);
    doc.text('FACTURA POS Nº: POS1164', recX + recW / 2, py, { align: 'center' });
    py += 3.5;
    doc.setFont('courier', 'normal');
    doc.setFontSize(6.2);
    doc.text('Fecha: 11/10/2026, 16:31:18', recX + recW / 2, py, { align: 'center' });
    py += 3.2;
    doc.text('Cajero: Principal', recX + recW / 2, py, { align: 'center' });
    py += 3.5;

    // Separator line
    doc.setDrawColor(180, 180, 180);
    doc.setLineDashPattern([1, 1], 0);
    doc.line(recX + 4, py, recX + recW - 4, py);
    py += 3.5;
    doc.setLineDashPattern([], 0);

    // Table Header
    doc.setFont('courier', 'bold');
    doc.setFontSize(6.5);
    doc.text('Cant', recX + 4, py);
    doc.text('Producto', recX + 16, py);
    doc.text('Total', recX + recW - 4, py, { align: 'right' });
    py += 3.8;

    // Items from FacturaPOS_1791754278037.pdf
    const items = [
      { cant: '1', name: 'Papas Limon', total: '$3000,00 COP' },
      { cant: '1', name: 'Detodito Mix', total: '$3500,00 COP' },
      { cant: '1', name: 'Litro 1/2 Cocacola', total: '$8000,00 COP' },
      { cant: '2', name: 'Pilsen', total: '$9000,00 COP' },
      { cant: '1', name: 'Coctel', total: '$15.000,00 COP' },
      { cant: '2', name: 'Aguardiente a Costo', total: '$50.000,00 COP' },
      { cant: '1', name: 'Almuerzo', total: '$20.000,00 COP' }
    ];

    doc.setFont('courier', 'normal');
    doc.setFontSize(6.2);
    for (const it of items) {
      doc.text(it.cant, recX + 5, py);
      doc.text(it.name, recX + 16, py);
      doc.text(it.total, recX + recW - 4, py, { align: 'right' });
      py += 3.5;
    }

    py += 1.5;
    doc.setLineDashPattern([1, 1], 0);
    doc.line(recX + 4, py, recX + recW - 4, py);
    py += 4.0;
    doc.setLineDashPattern([], 0);

    // Subtotal & Total
    doc.setFont('courier', 'normal');
    doc.setFontSize(6.5);
    doc.text('Subtotal Base:', recX + 4, py);
    doc.text('$108.500,00 COP', recX + recW - 4, py, { align: 'right' });
    py += 4.8;

    doc.setFont('courier', 'bold');
    doc.setFontSize(7.5);
    doc.text('TOTAL A PAGAR:', recX + 4, py);
    doc.text('$108.500,00 COP', recX + recW - 4, py, { align: 'right' });
    py += 6.5;

    // DIAN & Footers
    doc.setFont('courier', 'normal');
    doc.setFontSize(5.8);
    doc.text('Res. DIAN 1876000000000 - 2026-01-01', recX + recW / 2, py, { align: 'center' });
    py += 3.0;
    doc.text('Rango: POS-1 al POS-5000', recX + recW / 2, py, { align: 'center' });
    py += 3.8;
    doc.text('Desarrollado por M&M Tech House', recX + recW / 2, py, { align: 'center' });
    py += 3.0;
    doc.text('mmtechouse.co', recX + recW / 2, py, { align: 'center' });
    py += 3.8;
    doc.setFont('courier', 'bold');
    doc.text('¡Gracias por su compra!', recX + recW / 2, py, { align: 'center' });

    // ----- COLUMN 2: EJEMPLO CUENTA DE COBRO (FORMATO FORMAL) -----
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.4);
    doc.roundedRect(col2X, y, colW, cardH, 2.5, 2.5, 'FD');

    // Title banner
    doc.setFillColor(...COLOR_PRIMARY);
    doc.roundedRect(col2X, y, colW, 7, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(255, 255, 255);
    doc.text('EJEMPLO: CUENTA DE COBRO (FORMATO FORMAL)', col2X + colW / 2, y + 4.8, { align: 'center' });

    const docW = colW - 6;
    const docX = col2X + 3;
    const docY = y + 9;
    const docH = cardH - 12;

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.roundedRect(docX, docY, docW, docH, 1.5, 1.5, 'FD');

    let cy = docY + 3;

    // Header box with borders (emulating CuentaCobro_IDG145.pdf)
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.25);
    doc.rect(docX + 2, cy, docW - 4, 18);
    // Vertical split for right date box
    const rightBoxW = 28;
    const splitX = docX + docW - 2 - rightBoxW;
    doc.line(splitX, cy, splitX, cy + 18);

    // Left header content
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(0, 0, 0);
    doc.text('ÍNGRID GUTIÉRREZ HERNÁNDEZ', docX + 4, cy + 4);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.6);
    doc.text('CC/NIT: 22564710', docX + 4, cy + 7.5);
    doc.text('Dirección: VEREDA LA MILAGROSA, SAN LUIS / ANTIOQUIA', docX + 4, cy + 11);
    doc.text('Tel: 316 7424223', docX + 4, cy + 14.5);

    // Right header content (CUENTA DE COBRO / FECHA)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.0);
    doc.text('CUENTA DE COBRO', splitX + rightBoxW / 2, cy + 3.5, { align: 'center' });
    doc.setFontSize(6.5);
    doc.text('No. IDG145', splitX + rightBoxW / 2, cy + 7.0, { align: 'center' });
    doc.line(splitX, cy + 8.5, docX + docW - 2, cy + 8.5);

    doc.setFontSize(5.2);
    doc.text('FECHA', splitX + rightBoxW / 2, cy + 11.2, { align: 'center' });
    doc.line(splitX, cy + 12.2, docX + docW - 2, cy + 12.2);

    const cellW = rightBoxW / 3;
    doc.line(splitX + cellW, cy + 12.2, splitX + cellW, cy + 18);
    doc.line(splitX + cellW * 2, cy + 12.2, splitX + cellW * 2, cy + 18);
    doc.setFontSize(4.8);
    doc.text('DÍA', splitX + cellW / 2, cy + 14.2, { align: 'center' });
    doc.text('MES', splitX + cellW * 1.5, cy + 14.2, { align: 'center' });
    doc.text('AÑO', splitX + cellW * 2.5, cy + 14.2, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.5);
    doc.text('11', splitX + cellW / 2, cy + 17.2, { align: 'center' });
    doc.text('10', splitX + cellW * 1.5, cy + 17.2, { align: 'center' });
    doc.text('2026', splitX + cellW * 2.5, cy + 17.2, { align: 'center' });

    cy += 21;

    // Client box
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.8);
    doc.text('Nombre:', docX + 3, cy);
    doc.setFont('helvetica', 'normal');
    doc.text('Hector luis Lopez Palacios', docX + 15, cy);

    doc.setFont('helvetica', 'bold');
    doc.text('Tel:', docX + 54, cy);
    doc.setFont('helvetica', 'normal');
    doc.text('3122226500', docX + 60, cy);
    cy += 3.6;

    doc.setFont('helvetica', 'bold');
    doc.text('CC / NIT:', docX + 3, cy);
    doc.setFont('helvetica', 'normal');
    doc.text('CC 1035862135', docX + 15, cy);

    doc.setFont('helvetica', 'bold');
    doc.text('Email:', docX + 48, cy);
    doc.setFont('helvetica', 'normal');
    doc.text('cliente@correo.com', docX + 57, cy);
    cy += 3.6;

    doc.setFont('helvetica', 'bold');
    doc.text('Dirección:', docX + 3, cy);
    doc.setFont('helvetica', 'normal');
    doc.text('Cr 44a #53 11', docX + 15, cy);
    cy += 5.0;

    // Table "DEBE POR CONCEPTO DE:" & "VALOR"
    doc.rect(docX + 2, cy, docW - 4, 5);
    const splitValX = docX + docW - 2 - 24;
    doc.line(splitValX, cy, splitValX, cy + 5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.8);
    doc.text('DEBE POR CONCEPTO DE:', docX + 4, cy + 3.6);
    doc.text('VALOR', splitValX + 12, cy + 3.6, { align: 'center' });
    cy += 5;

    // Concept body box
    doc.rect(docX + 2, cy, docW - 4, 38);
    doc.line(splitValX, cy, splitValX, cy + 38);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.8);
    doc.text('1 x Afiliación a EPS, pensión (nuevo), ARL y Caja', docX + 4, cy + 5);
    doc.setFontSize(5.2);
    doc.setTextColor(80, 80, 80);
    doc.text('Nota: Soporte formal y registro de trámite', docX + 4, cy + 9);

    // Value
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.setTextColor(0, 0, 0);
    doc.text('$ 110.000,00 COP', docX + docW - 4, cy + 5, { align: 'right' });

    // Bank payment notice inside body
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.4);
    doc.text('Favor efectuar el pago en: consignación en cuenta', docX + (docW / 2) - 10, cy + 28, { align: 'center' });
    doc.text('de ahorros No. 61163322322 de Bancolombia', docX + (docW / 2) - 10, cy + 32, { align: 'center' });

    cy += 38;

    // Total row
    doc.rect(docX + 2, cy, docW - 4, 5.5);
    doc.line(docX + 32, cy, docX + 32, cy + 5.5);
    doc.line(splitValX, cy, splitValX, cy + 5.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.2);
    doc.text('Observaciones', docX + 4, cy + 3.8);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.0);
    doc.text('TOTAL', docX + 48, cy + 3.8);
    doc.text('$ 110.000,00 COP', docX + docW - 4, cy + 3.8, { align: 'right' });

    cy += 8.5;

    // Legal notes (as seen in CuentaCobro_IDG145.pdf)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.0);
    doc.text('Nota Legal:', docX + 2, cy);
    cy += 3.0;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(4.3);
    doc.setTextColor(70, 70, 70);
    const l1 = 'Cuenta de cobro elaborada por computador. No exigibles requisitos de impresión según resolución 1165/96.';
    const l2 = 'No responsable de IVA. No aplicar retención en la fuente (Parágrafo 2 del artículo 383 del Estatuto Tributario).';
    const l3 = 'Beneficio del 25% de rentas exentas dispuestas en el numeral 10 del artículo 206 del ET.';
    doc.text(l1, docX + 2, cy);
    cy += 2.6;
    doc.text(l2, docX + 2, cy);
    cy += 2.6;
    doc.text(l3, docX + 2, cy);
    cy += 6.5;

    // Signature
    doc.setDrawColor(0, 0, 0);
    doc.line(docX + 10, cy, docX + 48, cy);
    cy += 3.0;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.2);
    doc.setTextColor(0, 0, 0);
    doc.text('ÍNGRID GUTIÉRREZ HERNÁNDEZ', docX + 10, cy);
    cy += 2.6;
    doc.setFont('helvetica', 'normal');
    doc.text('CC/NIT: 22564710', docX + 10, cy);

    // Attribution footer
    doc.setFontSize(4.8);
    doc.setTextColor(100, 100, 100);
    doc.text('Desarrollado por M&M Tech House - mmtechouse.co', docX + docW / 2, docY + docH - 2, { align: 'center' });

    y += cardH + 4;
  }

  function drawPricingCards() {
    const cardH = 34;
    const gap = 8;
    const colW = (contentWidth - gap) / 2;
    const box1X = marginX;
    const box2X = marginX + colW + gap;

    // Card 1: Plan Mensual
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.4);
    doc.roundedRect(box1X, y, colW, cardH, 2.5, 2.5, 'FD');

    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(box1X, y, 2.5, cardH, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('PLAN MENSUAL', box1X + 6, y + 5.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.6);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('Máxima flexibilidad operativa', box1X + 6, y + 9.2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(...COLOR_DARK);
    doc.text('$165.000', box1X + 6, y + 16.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('COP + IVA / mes', box1X + 38, y + 16.0);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_BODY);

    doc.setFillColor(...COLOR_ACCENT);
    doc.circle(box1X + 7, y + 21.8, 0.8, 'F');
    doc.text('POS, Kardex, Cartera y Calendario incluidos', box1X + 10, y + 22.4);

    doc.circle(box1X + 7, y + 25.8, 0.8, 'F');
    doc.text('Soporte continuo y actualizaciones de software', box1X + 10, y + 26.4);

    doc.circle(box1X + 7, y + 29.8, 0.8, 'F');
    doc.text('Sin cláusulas forzosas ni penalidades de retiro', box1X + 10, y + 30.4);

    // Card 2: Plan Anual (Recomendado)
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.6);
    doc.roundedRect(box2X, y, colW, cardH, 2.5, 2.5, 'FD');

    // Accent header pill
    doc.setFillColor(...COLOR_HIGHLIGHT);
    doc.roundedRect(box2X + colW - 36, y - 2.5, 34, 4.8, 1.2, 1.2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.8);
    doc.setTextColor(255, 255, 255);
    doc.text('AHORRO PREFERENCIAL', box2X + colW - 34, y + 0.8);

    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(box2X, y, 2.5, cardH, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('PLAN ANUAL (RECOMENDADO)', box2X + 6, y + 5.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.6);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('Equivale a solo $150.000 + IVA / mes', box2X + 6, y + 9.2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('$1.800.000', box2X + 6, y + 16.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('COP + IVA / año', box2X + 42, y + 16.0);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_BODY);

    doc.setFillColor(...COLOR_HIGHLIGHT);
    doc.circle(box2X + 7, y + 21.8, 0.8, 'F');
    doc.text('Ahorro de $180.000 COP (>1 mes gratis de servicio)', box2X + 10, y + 22.4);

    doc.circle(box2X + 7, y + 25.8, 0.8, 'F');
    doc.text('Carga asistida del catálogo y soporte preferencial', box2X + 10, y + 26.4);

    doc.circle(box2X + 7, y + 29.8, 0.8, 'F');
    doc.text('Congelamiento de tarifa durante los 12 meses', box2X + 10, y + 30.4);

    y += cardH + 5.5;
  }

  function drawSignaturesSection() {
    y += 1.5;
    const sigBoxHeight = 35;
    const colW = (contentWidth - 8) / 2;
    const box1X = marginX;
    const box2X = marginX + colW + 8;

    // Card 1: M&M TECH HOUSE
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.35);
    doc.roundedRect(box1X, y, colW, sigBoxHeight, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.0);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('PRESENTADO POR (PROVEEDOR):', box1X + 6, y + 5.0);

    // Signature line
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.4);
    doc.line(box1X + 6, y + 17, box1X + colW - 6, y + 17);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_DARK);
    doc.text('LEONARDO JOSÉ MIRA PERTUZ', box1X + 6, y + 21.0);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...COLOR_BODY);
    doc.text('Representante Legal - M&M TECH HOUSE S.A.S.', box1X + 6, y + 25.0);
    doc.text('NIT: 901363776-2 • C.C. 1.047.395.329', box1X + 6, y + 28.5);
    doc.text('info@mmtechhouse.co • Socorro, plan 554, MZ 101 LT 3, Cartagena Bolivar', box1X + 6, y + 32.0);

    // Card 2: CLIENTE
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.35);
    doc.roundedRect(box2X, y, colW, sigBoxHeight, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.0);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('ACEPTACIÓN DE LA PROPUESTA (CLIENTE):', box2X + 6, y + 5.0);

    // Signature line
    doc.setDrawColor(...COLOR_ACCENT);
    doc.setLineWidth(0.4);
    doc.line(box2X + 6, y + 17, box2X + colW - 6, y + 17);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_DARK);
    doc.text('FIRMA / ACEPTACIÓN AUTORIZADA', box2X + 6, y + 21.0);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...COLOR_BODY);
    doc.text('Nombre / Razón Social: _________________________', box2X + 6, y + 25.0);
    doc.text('Cédula / NIT: _________________________________', box2X + 6, y + 28.5);
    doc.text('Plan Aceptado: [  ] Mensual     [  ] Anual', box2X + 6, y + 32.0);

    y += sigBoxHeight + 4;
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
      doc.text('•  Propuesta Comercial Software EnCaja (POS, Inventarios, Cartera & Calendario)', marginX + 35, 9.5);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text('PROP-ENCAJA-2026-001', pageWidth - marginX, 9.5, { align: 'right' });

      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.3);
      doc.line(marginX, 12.5, pageWidth - marginX, 12.5);
    }

    // Footer on all pages
    const footerY = pageHeight - 11;

    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(marginX, footerY - 2.5, pageWidth - marginX, footerY - 2.5);

    // Decorative colored bar at very bottom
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
  const outputFileName = 'Propuesta_Comercial_EnCaja_MM_Tech_House.pdf';
  
  const targetPath1 = path.join(__dirname, outputFileName);
  const targetPath2 = path.join(__dirname, 'public', outputFileName);
  
  const pdfBytes = Buffer.from(doc.output('arraybuffer'));
  fs.writeFileSync(targetPath1, pdfBytes);
  fs.writeFileSync(targetPath2, pdfBytes);

  console.log(`Successfully generated EnCaja Proposal PDF:`);
  console.log(`1. ${targetPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB, ${totalPages} pages)`);
  console.log(`2. ${targetPath2} (${(pdfBytes.length / 1024).toFixed(1)} KB, ${totalPages} pages)`);
}

generateProposal();
