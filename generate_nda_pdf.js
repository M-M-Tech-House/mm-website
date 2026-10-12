const fs = require('fs');
const path = require('path');
const { jsPDF } = require('jspdf');

function generateNDA() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'letter' // 215.9 x 279.4 mm
  });

  // Use standard universal font recognized by macOS Preview, iOS, Acrobat and all PDF viewers
  doc.setFont('helvetica', 'normal');

  // Legible line height factor (Default is 1.15 -> Enhanced to 1.38 for maximum clarity)
  doc.setLineHeightFactor(1.38);

  const pageWidth = 215.9;
  const pageHeight = 279.4;
  const marginX = 20;
  const marginTop = 24;
  const marginBottom = 20;
  const contentWidth = pageWidth - (marginX * 2);

  // Corporate Brand Colors
  const COLOR_PRIMARY = [38, 65, 100];      // #264164 Deep Navy
  const COLOR_ACCENT = [69, 123, 179];      // #457bb3 Tech Blue
  const COLOR_DARK = [15, 23, 42];          // #0f172a Deep Slate Headings
  const COLOR_BODY = [51, 65, 85];          // #334155 Slate Text
  const COLOR_MUTED = [100, 116, 139];      // #64748b Gray Muted
  const COLOR_BORDER = [226, 232, 240];     // #e2e8f0 Border
  const COLOR_CARD_BG = [248, 250, 252];    // #f8fafc Light Card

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

  // Draw Header for Page 1
  function drawFirstPageHeader() {
    // Top colored accent bar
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

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('M&M TECH HOUSE S.A.S.', marginX + 24, 15);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('NIT: 901363776-2 (Antiguamente WaveSystems S.A.S.)', marginX + 24, 19.5);
    doc.text('Soluciones de Software, Inteligencia Artificial & Transformación Digital', marginX + 24, 23.5);

    // Reference Code Badge on the right
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.roundedRect(pageWidth - marginX - 48, 10.5, 48, 14, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('DOCUMENTO CORPORATIVO', pageWidth - marginX - 44, 15);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLOR_DARK);
    doc.text('NDA-MM-2026-004', pageWidth - marginX - 44, 20.5);

    // Separator line below header
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.4);
    doc.line(marginX, 27.5, pageWidth - marginX, 27.5);

    y = 33;

    // Document Main Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12.5);
    doc.setTextColor(...COLOR_PRIMARY);
    const mainTitle = 'ACUERDO DE CONFIDENCIALIDAD, NO DIVULGACIÓN';
    doc.text(mainTitle, pageWidth / 2, y, { align: 'center' });
    y += 5;

    doc.setFontSize(10.5);
    doc.setTextColor(...COLOR_ACCENT);
    const subTitle = 'Y PROTECCIÓN DE SECRETOS EMPRESARIALES (NDA)';
    doc.text(subTitle, pageWidth / 2, y, { align: 'center' });
    y += 6.5;

    // Subtitle pill
    doc.setFillColor(...COLOR_PRIMARY);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(7.2);
    doc.setFont('helvetica', 'bold');
    const badgeText = 'RÉGIMEN LEGAL Y COMERCIAL DE LA REPÚBLICA DE COLOMBIA';
    const badgeW = doc.getTextWidth(badgeText) + 8;
    doc.roundedRect((pageWidth - badgeW) / 2, y - 3.8, badgeW, 5.2, 1.5, 1.5, 'F');
    doc.text(badgeText, pageWidth / 2, y - 0.2, { align: 'center' });
    y += 8.5;

    // Parties Box
    drawPartiesCard();
  }

  function drawPartiesCard() {
    const cardHeight = 39;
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

    // Party 1 (Left column - M&M TECH HOUSE)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('PARTE REVELADORA / LA EMPRESA:', col1X, y + 5.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_DARK);
    doc.text('M&M TECH HOUSE S.A.S.', col1X, y + 10.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLOR_BODY);
    doc.text('NIT: 901363776-2 (Ant. WaveSystems S.A.S.)', col1X, y + 14.4);
    doc.text('Rep. Legal: Leonardo José Mira Pertuz', col1X, y + 18.6);
    doc.text('C.C. 1.047.395.329 de Cartagena (Exp. 25/04/2006)', col1X, y + 22.8);
    doc.text('Correo: info@mmtechhouse.co', col1X, y + 27.0);
    doc.text('Dirección: Socorro, plan 554, MZ 101 LT 3', col1X, y + 31.2);
    doc.text('Ciudad: Cartagena, Bolívar, Colombia', col1X, y + 35.4);

    // Divider line between columns
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(col2X - 2, y + 3, col2X - 2, y + cardHeight - 3);

    // Party 2 (Right column - ALVARO JORGE ACOSTA PEÑA)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('PARTE RECEPTORA / EL COLABORADOR:', col2X, y + 5.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_DARK);
    doc.text('ALVARO JORGE ACOSTA PEÑA', col2X, y + 10.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLOR_BODY);
    doc.text('C.C. N° 1.069.719.017 de Fusagasugá', col2X, y + 14.4);
    doc.text('Municipio: Fusagasugá, Cundinamarca', col2X, y + 18.6);
    doc.text('Correo: liderazgoconproposito30@gmail.com', col2X, y + 22.8);
    doc.text('Calidad: Vendedor / Asesor Comercial / Consultor', col2X, y + 27.0);
    doc.text('Notificación: liderazgoconproposito30@gmail.com', col2X, y + 31.2);
    doc.text('Aceptación: Sujeto a Términos de Confidencialidad', col2X, y + 35.4);

    y += cardHeight + 5;
  }

  function addSectionHeader(title) {
    checkPageBreak(12);
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(marginX, y, 2, 4.5, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(title, marginX + 4.5, y + 3.6);
    y += 7.2;
  }

  // JUSTIFIED PARAGRAPHS WITH LEGIBLE LINE SPACING
  function addParagraph(text, isBold = false) {
    doc.setFont('helvetica', isBold ? 'bold' : 'normal');
    doc.setFontSize(7.7);
    doc.setTextColor(...COLOR_BODY);

    const dim = doc.getTextDimensions(text, { maxWidth: contentWidth });
    checkPageBreak(dim.h + 3);
    doc.text(text, marginX, y, { align: 'justify', maxWidth: contentWidth });
    y += dim.h + 3.2;
  }

  // JUSTIFIED BULLET POINTS WITH LEGIBLE INDENTATION & ZERO OVERLAPPING CHARACTERS
  function addBullet(bulletTitle, bulletText) {
    checkPageBreak(14);

    // Title line with bullet dot in bold navy
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('•  ' + bulletTitle + ':', marginX + 2.5, y);
    y += 4.0;

    // Description text justified with clean indent
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLOR_BODY);
    const bulletWidth = contentWidth - 7;
    const dim = doc.getTextDimensions(bulletText, { maxWidth: bulletWidth });

    checkPageBreak(dim.h + 2.5);
    doc.text(bulletText, marginX + 7, y, { align: 'justify', maxWidth: bulletWidth });
    y += dim.h + 3.0;
  }

  // ================= PAGE 1 =================
  drawFirstPageHeader();

  addParagraph(
    'Entre los suscritos, a saber: por una parte, M&M TECH HOUSE S.A.S. (identificada con NIT 901363776-2, anteriormente denominada WaveSystems S.A.S.), debidamente representada por su Representante Legal, LEONARDO JOSÉ MIRA PERTUZ, identificado con Cédula de Ciudadanía N° 1.047.395.329 expedida en Cartagena el 25 de abril de 2006; y por la otra parte, ALVARO JORGE ACOSTA PEÑA, mayor de edad, identificado con Cédula de Ciudadanía N° 1.069.719.017 de Fusagasugá (Cundinamarca), quienes en adelante se denominarán conjuntamente las "Partes" o individualmente la "Parte Reveladora" y la "Parte Receptora" respectivamente, convienen celebrar el presente ACUERDO DE CONFIDENCIALIDAD, NO DIVULGACIÓN Y PROTECCIÓN DE SECRETOS EMPRESARIALES, aplicable a las actividades comerciales, de ventas y de consultoría, sujeto a las siguientes estipulaciones:'
  );

  addSectionHeader('CLÁUSULA PRIMERA – ANTECEDENTES Y PROPÓSITO');
  addParagraph(
    'Las Partes han iniciado o proyectan formalizar una relación jurídica, comercial, laboral, de intermediación, ventas o de prestación de servicios y colaboración estratégica que conlleva la promoción, comercialización, venta, intermediación de negocios, conceptualización, diseño, formulación, desarrollo, auditoría e implementación de soluciones tecnológicas, plataformas web, aplicaciones móviles, sistemas de inteligencia artificial, arquitecturas en la nube y modelos de automatización desarrollados por o encomendados a M&M TECH HOUSE S.A.S., así como las actividades que desarrolle el RECEPTOR en calidad de vendedor, asesor comercial, consultor o colaborador de LA EMPRESA.'
  );
  addParagraph(
    'En desarrollo de dicha interacción comercial, de ventas y de desarrollo, LA EMPRESA suministrará al RECEPTOR información reservada de alto valor estratégico, comercial y técnico (incluyendo listas de prospectos, clientes, tarifas, comisiones, márgenes y argumentos de venta). El propósito inexcusable de este Acuerdo es blindar la intangibilidad de dicha información, prevenir cualquier uso no autorizado, fuga de datos o competencia desleal, y garantizar que el uso de la misma se limite estricta y únicamente a los fines específicos autorizados por escrito en el marco de sus funciones comerciales y de ventas.'
  );

  addSectionHeader('CLÁUSULA SEGUNDA – DEFINICIÓN Y ALCANCE DE LA INFORMACIÓN CONFIDENCIAL');
  addParagraph(
    'Para todos los efectos legales, se entenderá por "Información Confidencial" cualquier dato, documento, conocimiento técnico o comercial, revelado de manera verbal, escrita, gráfica, electrónica o por cualquier medio tangible o intangible, que incluya, sin limitación taxativa:'
  );
  addBullet(
    'Propiedad Tecnológica y Software',
    'Código fuente, repositorios Git, arquitectura de microservicios, bases de datos (PostgreSQL, MongoDB, Redis u homólogos), scripts, algoritmos de recomendación, modelos de IA/Machine Learning, llaves de API, credenciales SSH/Cloud, flujos de backend y frontend.'
  );
  addBullet(
    'Información Comercial y Estratégica',
    'Modelos de negocio, planes de expansión, tarifas, márgenes operativos, estructura de costos, propuestas técnicas a clientes, planes de mercadeo y oportunidades de negocio.'
  );
  addBullet(
    'Ecosistema de Clientes y Proveedores',
    'Listados de clientes activos y potenciales, bases de datos de proveedores, aliados de infraestructura, condiciones comerciales y acuerdos en curso.'
  );
  addBullet(
    'Secretos Empresariales y Know-How',
    'Todo método organizativo, procesos de integración y despliegue (CI/CD), metodologías ágiles propietarias y conocimientos amparados por el régimen de Secreto Empresarial de la Decisión 486 de la Comunidad Andina de Naciones (CAN).'
  );

  // ================= PAGE 2 =================
  newPage();

  addSectionHeader('CLÁUSULA TERCERA – OBLIGACIONES DE LA PARTE RECEPTORA');
  addParagraph('El RECEPTOR asume formalmente las siguientes obligaciones esenciales de hacer y no hacer:');
  addBullet(
    'Deber de Estricta Reserva',
    'Salvaguardar la Información Confidencial con el mayor grado de diligencia y prudencia (mínimo el estándar de cuidado que emplearía con su propia información reservada).'
  );
  addBullet(
    'Prohibición Absoluta de Divulgación',
    'No comunicar, publicar, difundir, ceder ni facilitar a terceros ajenos a la relación el acceso a la Información Confidencial, sea de forma directa, indirecta o a través de redes telemáticas.'
  );
  addBullet(
    'Uso Estrictamente Confinado',
    'Utilizar la información recibida exclusivamente para el cumplimiento del encargo o propósito tecnológico encomendado expresamente por M&M TECH HOUSE S.A.S.'
  );
  addBullet(
    'Prohibición de Ingeniería Inversa y Copia',
    'Abstenerse de descompilar, duplicar, aplicar ingeniería inversa o crear obras derivadas basadas en el código fuente, diseños o documentos de M&M TECH HOUSE S.A.S.'
  );
  addBullet(
    'Seguridad de la Información',
    'Implementar contraseñas robustas, autenticación multifactor (2FA), cifrado de almacenamiento y evitar la descarga de activos confidenciales en equipos no autorizados o redes públicas no seguras.'
  );

  addSectionHeader('CLÁUSULA CUARTA – EXCEPCIONES A LA CONFIDENCIALIDAD');
  addParagraph(
    'No se considerará vulneración del presente Acuerdo la revelación de información que: (a) sea del dominio público al momento de su comunicación o pase a serlo sin mediar incumplimiento por parte del RECEPTOR; (b) se encontrara en posesión legítima y demostrable del RECEPTOR con anterioridad a su divulgación por LA EMPRESA; o (c) deba ser revelada por orden judicial o mandamiento de autoridad administrativa competente, evento en el cual el RECEPTOR deberá notificar a M&M TECH HOUSE S.A.S. de manera perentoria y por escrito dentro de las veinticuatro (24) horas siguientes a la notificación, para posibilitar el ejercicio oportuno de las acciones de protección y amparo que correspondan.'
  );

  addSectionHeader('CLÁUSULA QUINTA – PROPIEDAD INTELECTUAL Y DERECHOS PATRIMONIALES');
  addParagraph(
    'Toda la Información Confidencial, desarrollos, software, mejoras, marcas y creaciones objeto o derivadas del presente vínculo son y continuarán siendo propiedad exclusiva de M&M TECH HOUSE S.A.S. El presente acuerdo no confiere, expresa ni tácitamente, licencia, derecho, patente ni titularidad alguna sobre la propiedad intelectual o industrial de LA EMPRESA, manteniéndose indemne bajo la Ley 23 de 1982, Ley 44 de 1993 y la Decisión Andina 351.'
  );

  addSectionHeader('CLÁUSULA SEXTA – NO COMPETENCIA DESLEAL Y NO CAPTACIÓN (NON-SOLICITATION)');
  addParagraph(
    'El RECEPTOR se obliga expresamente a no utilizar la Información Confidencial ni los conocimientos estratégicos adquiridos para competir deslealmente (conforme a los preceptos de la Ley 256 de 1996) contra M&M TECH HOUSE S.A.S. Asimismo, durante la vigencia del acuerdo y por dos (2) años posteriores, no podrá inducir, captar ni contratar directa o indirectamente a empleados, colaboradores, contratistas o clientes vinculados contractualmente a LA EMPRESA.'
  );

  addSectionHeader('CLÁUSULA SÉPTIMA – PROTECCIÓN DE DATOS PERSONALES (HABEAS DATA)');
  addParagraph(
    'Las Partes declaran que en el tratamiento de datos personales que llegaren a conocer en virtud de este acuerdo, darán estricto cumplimiento a la Ley Estatutaria 1581 de 2012, el Decreto 1377 de 2013 y demás normas concordantes, adoptando las medidas técnicas y jurídicas requeridas para garantizar la seguridad, integridad y confidencialidad de la información tratada.'
  );

  addSectionHeader('CLÁUSULA OCTAVA – DEVOLUCIÓN O DESTRUCCIÓN DE LA INFORMACIÓN');
  addParagraph(
    'A la terminación de la relación jurídica entre las Partes, o en cualquier momento ante el requerimiento formal de M&M TECH HOUSE S.A.S., el RECEPTOR deberá de forma inmediata: (a) restituir a LA EMPRESA todo soporte material, archivos magnéticos o documentación confidencial; y (b) eliminar permanentemente y de forma no recuperable cualquier copia digital, repositorio local o documento derivado en su poder, remitiendo certificación escrita de dicha destrucción.'
  );

  // ================= PAGE 3 =================
  newPage();

  addSectionHeader('CLÁUSULA NOVENA – VIGENCIA Y SUPERVIVENCIA TEMPORAL');
  addParagraph(
    'El presente Acuerdo entrará en vigor a partir de la fecha de su suscripción. Las obligaciones de confidencialidad y no divulgación permanecerán vigentes durante toda la ejecución de los servicios o proyectos comunes, y se extenderán por un lapso adicional de CINCO (5) AÑOS contados a partir de la finalización de cualquier relación contractual entre las partes. Sin perjuicio de lo anterior, la reserva sobre secretos empresariales, código fuente y fórmulas propietarias se mantendrá con CARÁCTER INDEFINIDO conforme a la legislación aplicable.'
  );

  addSectionHeader('CLÁUSULA DÉCIMA – CLÁUSULA PENAL Y RESPONSABILIDAD LEGAL');
  addParagraph(
    'El incumplimiento total o parcial de cualquiera de las obligaciones de confidencialidad aquí pactadas dará derecho a M&M TECH HOUSE S.A.S. a exigir, a título de pena y sin necesidad de requerimiento judicial previo de constitución en mora, una suma equivalente a VEINTICINCO SALARIOS MÍNIMOS LEGALES MENSUALES VIGENTES (25 SMLMV), sin perjuicio del cobro de las indemnizaciones integrales por los perjuicios directos, indirectos, lucro cesante y daño emergente que se logren tasar. Lo anterior no obsta para el ejercicio de las acciones penales a que haya lugar, incluyendo las consagradas en los Artículos 269 (Delitos Informáticos) y 308 (Violación de Secreto Industrial o Comercial) de la Ley 599 de 2000 (Código Penal Colombiano).'
  );

  addSectionHeader('CLÁUSULA DÉCIMA PRIMERA – LEY APLICABLE Y RESOLUCIÓN DE CONTROVERSIAS');
  addParagraph(
    'El presente Acuerdo se regirá e interpretará en todas sus partes bajo las leyes de la República de Colombia. En caso de divergencia o controversia surgida con ocasión de la interpretación o ejecución del presente instrumento, las Partes buscarán un arreglo directo en un término improrrogable de quince (15) días calendario. En su defecto, someterán la controversia a los jueces de la República de Colombia o a un Centro de Conciliación legalmente establecido en el domicilio de LA EMPRESA.'
  );

  addSectionHeader('CLÁUSULA DÉCIMA SEGUNDA – DOMICILIO CONTRACTUAL Y VALIDEZ ELECTRÓNICA');
  addParagraph(
    'Para todos los efectos legales, se fija como domicilio contractual la ciudad de Cartagena, Bolívar (Socorro, plan 554, MZ 101 LT 3). Las Partes acuerdan expresamente otorgar plena validez jurídica, probatoria y vinculante a la suscripción del presente documento mediante firma digital, electrónica o confirmación mediante mensajes de datos cruzados a través de los correos electrónicos oficiales aquí consignados, de conformidad con la Ley 527 de 1999 y el Decreto 2364 de 2012.'
  );

  // Signatures
  drawSignaturesSection();

  // Apply Headers and Footers to all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    drawPageHeaderFooter(i, totalPages);
  }

  function drawSignaturesSection() {
    y += 2.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_MUTED);
    const dateText = 'En constancia de aceptación, consentimiento libre y conformidad con todas y cada una de las estipulaciones pactadas, se suscribe el presente acuerdo en dos (2) ejemplares de idéntico tenor y valor probatorio, en Cartagena (Bolívar) y Fusagasugá (Cundinamarca), a los 11 días del mes de Octubre de 2026.';
    const dimDate = doc.getTextDimensions(dateText, { maxWidth: contentWidth });
    doc.text(dateText, marginX, y, { align: 'justify', maxWidth: contentWidth });
    y += dimDate.h + 8;

    const sigBoxHeight = 47;
    const colW = (contentWidth - 10) / 2;
    const box1X = marginX;
    const box2X = marginX + colW + 10;

    // Card 1: M&M TECH HOUSE (Leonardo José Mira Pertuz)
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.35);
    doc.roundedRect(box1X, y, colW, sigBoxHeight, 2, 2, 'FD');

    // Header label
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('POR LA PARTE REVELADORA / LA EMPRESA:', box1X + 7, y + 6);

    // Signature line
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.5);
    doc.line(box1X + 7, y + 20.5, box1X + colW - 7, y + 20.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_DARK);
    doc.text('LEONARDO JOSÉ MIRA PERTUZ', box1X + 7, y + 25.0);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLOR_BODY);
    doc.text('Representante Legal - M&M TECH HOUSE S.A.S.', box1X + 7, y + 29.0);
    doc.text('C.C. N° 1.047.395.329 de Cartagena (Exp. 25/04/2006)', box1X + 7, y + 33.0);
    doc.text('NIT: 901363776-2 (Ant. WaveSystems S.A.S.)', box1X + 7, y + 37.0);
    doc.text('Email: info@mmtechhouse.co', box1X + 7, y + 41.0);
    doc.text('Firma Autorizada y Representación Legal', box1X + 7, y + 45.0);

    // Card 2: ALVARO JORGE ACOSTA PEÑA
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.35);
    doc.roundedRect(box2X, y, colW, sigBoxHeight, 2, 2, 'FD');

    // Header label
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('POR LA PARTE RECEPTORA / EL COLABORADOR:', box2X + 7, y + 6);

    // Signature line
    doc.setDrawColor(...COLOR_ACCENT);
    doc.setLineWidth(0.5);
    doc.line(box2X + 7, y + 20.5, box2X + colW - 7, y + 20.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_DARK);
    doc.text('ALVARO JORGE ACOSTA PEÑA', box2X + 7, y + 25.0);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLOR_BODY);
    doc.text('C.C. N° 1.069.719.017 de Fusagasugá', box2X + 7, y + 29.0);
    doc.text('Domicilio: Fusagasugá, Cundinamarca', box2X + 7, y + 33.0);
    doc.text('Email: liderazgoconproposito30@gmail.com', box2X + 7, y + 37.0);
    doc.text('Calidad: Vendedor / Asesor Comercial / Contraparte', box2X + 7, y + 41.0);
    doc.text('Firma Manuscrita / Digital Aceptada', box2X + 7, y + 45.0);

    y += sigBoxHeight + 4;
  }

  function drawPageHeaderFooter(pageNum, total) {
    // Mini-header for Page 2 and 3
    if (pageNum > 1) {
      doc.setFillColor(...COLOR_PRIMARY);
      doc.rect(0, 0, pageWidth, 3.5, 'F');
      doc.setFillColor(...COLOR_ACCENT);
      doc.rect(0, 3.5, pageWidth, 1, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...COLOR_PRIMARY);
      doc.text('M&M TECH HOUSE S.A.S.', marginX, 10);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLOR_MUTED);
      doc.text('•  Acuerdo de Confidencialidad y No Divulgación (NDA)  •  Alvaro Jorge Acosta Peña', marginX + 37, 10);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text('NDA-MM-2026-004', pageWidth - marginX, 10, { align: 'right' });

      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.3);
      doc.line(marginX, 13.5, pageWidth - marginX, 13.5);
    }

    // Footer on all pages
    const footerY = pageHeight - 12;

    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(marginX, footerY - 3, pageWidth - marginX, footerY - 3);

    // Decorative colored bar at very bottom
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(0, pageHeight - 2.5, pageWidth, 2.5, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(
      'M&M TECH HOUSE S.A.S. • NIT: 901363776-2 • Socorro, plan 554, MZ 101 LT 3, Cartagena Bolivar • info@mmtechhouse.co',
      marginX,
      footerY + 1.5
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(
      `Página ${pageNum} de ${total}`,
      pageWidth - marginX,
      footerY + 1.5,
      { align: 'right' }
    );
  }

  // Save PDF to destinations
  const outputFileName = 'Acuerdo_Confidencialidad_MM_Tech_House_Alvaro_Acosta.pdf';
  
  // Save in mm-website root
  const targetPath1 = path.join(__dirname, outputFileName);
  // Also save in mm-website public folder
  const targetPath2 = path.join(__dirname, 'public', outputFileName);
  
  const pdfBytes = Buffer.from(doc.output('arraybuffer'));
  fs.writeFileSync(targetPath1, pdfBytes);
  fs.writeFileSync(targetPath2, pdfBytes);

  console.log(`Successfully generated updated corporate NDA PDF with Montserrat & Justified text:`);
  console.log(`1. ${targetPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB, ${totalPages} pages)`);
  console.log(`2. ${targetPath2} (${(pdfBytes.length / 1024).toFixed(1)} KB, ${totalPages} pages)`);
}

generateNDA();
