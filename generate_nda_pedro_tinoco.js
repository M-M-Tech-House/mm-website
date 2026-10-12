const fs = require('fs');
const path = require('path');
const { jsPDF } = require('jspdf');

function generateNDAPedroTinoco() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'letter' // 215.9 x 279.4 mm
  });

  // Universal font recognized by macOS Preview, iOS, Acrobat and all PDF viewers
  doc.setFont('helvetica', 'normal');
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
      const imgH = 20 / 1.37;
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
    doc.text('NDA-MM-2026-005', pageWidth - marginX - 44, 20.5);

    // Separator line below header
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.4);
    doc.line(marginX, 27.5, pageWidth - marginX, 27.5);

    y = 33;

    // Document Main Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12.2);
    doc.setTextColor(...COLOR_PRIMARY);
    const mainTitle = 'ACUERDO DE CONFIDENCIALIDAD, NO DIVULGACIÓN';
    doc.text(mainTitle, pageWidth / 2, y, { align: 'center' });
    y += 5;

    doc.setFontSize(10.2);
    doc.setTextColor(...COLOR_ACCENT);
    const subTitle = 'Y PROTECCIÓN DE SECRETOS TECNOLÓGICOS (NDA)';
    doc.text(subTitle, pageWidth / 2, y, { align: 'center' });
    y += 6.5;

    // Subtitle pill
    doc.setFillColor(...COLOR_PRIMARY);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(7.2);
    doc.setFont('helvetica', 'bold');
    const badgeText = 'ROL: ARQUITECTURA DE SOFTWARE E INFRAESTRUCTURA TÉCNICA';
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

    // Party 2 (Right column - PEDRO RAFAEL TINOCO GARCÍA)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('PARTE RECEPTORA / EL ARQUITECTO:', col2X, y + 5.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_DARK);
    doc.text('PEDRO RAFAEL TINOCO GARCÍA', col2X, y + 10.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLOR_BODY);
    doc.text('C.C. N° 73.202.393', col2X, y + 14.4);
    doc.text('Calidad: Arquitecto de Software / Consultor Técnico', col2X, y + 18.6);
    doc.text('Correo: ptinocogarcia@gmail.com', col2X, y + 22.8);
    doc.text('Alcance: Sistemas, Microservicios, Cloud & BD', col2X, y + 27.0);
    doc.text('Notificación: ptinocogarcia@gmail.com', col2X, y + 31.2);
    doc.text('Aceptación: Sujeto a Términos de Confidencialidad Técnica', col2X, y + 35.4);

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

  function addParagraph(text, isBold = false) {
    doc.setFont('helvetica', isBold ? 'bold' : 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLOR_BODY);

    const dim = doc.getTextDimensions(text, { maxWidth: contentWidth });
    checkPageBreak(dim.h + 3);
    doc.text(text, marginX, y, { align: 'justify', maxWidth: contentWidth });
    y += dim.h + 3.2;
  }

  function addBullet(bulletTitle, bulletText) {
    checkPageBreak(14);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('•  ' + bulletTitle + ':', marginX + 2.5, y);
    y += 4.0;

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
    'Entre los suscritos, a saber: por una parte, M&M TECH HOUSE S.A.S. (identificada con NIT 901363776-2, anteriormente denominada WaveSystems S.A.S.), debidamente representada por su Representante Legal, LEONARDO JOSÉ MIRA PERTUZ, identificado con Cédula de Ciudadanía N° 1.047.395.329 expedida en Cartagena el 25 de abril de 2006; y por la otra parte, PEDRO RAFAEL TINOCO GARCÍA, mayor de edad, identificado con Cédula de Ciudadanía N° 73.202.393, en calidad de Arquitecto de Software y Consultor Técnico Especializado, quienes en adelante se denominarán conjuntamente las "Partes" o individualmente la "Parte Reveladora" y el "Arquitecto / Parte Receptora" respectivamente, convienen celebrar el presente ACUERDO DE CONFIDENCIALIDAD, NO DIVULGACIÓN Y PROTECCIÓN DE SECRETOS TECNOLÓGICOS, sujeto a las siguientes estipulaciones:'
  );

  addSectionHeader('CLÁUSULA PRIMERA – ANTECEDENTES Y PROPÓSITO TÉCNICO');
  addParagraph(
    'Las Partes han iniciado o proyectan formalizar una relación jurídica, técnica y profesional de consultoría, prestación de servicios especializados o colaboración estratégica orientada al diseño de arquitectura de software, estructuración de sistemas de cómputo, ingeniería de soluciones cloud, modelado de bases de datos, auditoría técnica, seguridad informática, despliegue de microservicios y desarrollo de tecnologías e inteligencia artificial desarrolladas por o encomendadas a M&M TECH HOUSE S.A.S.'
  );
  addParagraph(
    'En desarrollo de dichas funciones técnicas de alta sensibilidad, LA EMPRESA conferirá al ARQUITECTO acceso privilegiado a activos digitales de misión crítica, repositorios de código fuente, diagramas de arquitectura interna, credenciales de entornos de nube, bases de datos de producción y staging, así como know-how tecnológico patentable o reservado. El propósito inexcusable de este Acuerdo es blindar la intangibilidad y confidencialidad absoluta de dicha información técnica, prevenir cualquier uso no autorizado, fuga de código o datos, ingeniería inversa o aprovechamiento indebido de la propiedad intelectual, garantizando que el uso de la misma se limite estricta y únicamente a los fines específicos encomendados en el marco de sus funciones técnicas de arquitectura de software.'
  );

  addSectionHeader('CLÁUSULA SEGUNDA – DEFINICIÓN Y ALCANCE DE LA INFORMACIÓN CONFIDENCIAL TÉCNICA');
  addParagraph(
    'Para todos los efectos legales, se entenderá por "Información Confidencial" cualquier dato, documento, diseño, diagrama, especificación o conocimiento técnico revelado de manera verbal, escrita, gráfica, electrónica o por cualquier medio tangible o intangible, que incluya, sin limitación taxativa:'
  );
  addBullet(
    'Arquitectura de Sistemas e Infraestructura Cloud',
    'Diagramas de arquitectura física y lógica, especificaciones de microservicios, configuraciones de Kubernetes/Docker, infraestructura como código (Terraform, CloudFormation o equivalentes), topologías de red, balanceadores de carga, mecanismos de cifrado y esquemas de almacenamiento cloud (AWS, GCP, Azure o servidores privados).'
  );
  addBullet(
    'Propiedad Tecnológica y Código Fuente',
    'Código fuente de aplicaciones backend, frontend, móviles y firmware; repositorios privados de Git; scripts de automatización; algoritmos propietarios; modelos y pesos de Inteligencia Artificial / Machine Learning; llaves criptográficas, tokens de API y credenciales de acceso administrativo (SSH, IAM, bases de datos).'
  );
  addBullet(
    'Bases de Datos y Estructuras de Datos',
    'Esquemas entidad-relación, diccionarios de datos, particionamiento, pipelines ETL, índices y cualquier dato de clientes, usuarios o transacciones albergado en motores SQL (PostgreSQL, MySQL) o NoSQL (MongoDB, Redis, Elasticsearch u homólogos).'
  );
  addBullet(
    'Metodologías, DevOps y Secretos Industriales',
    'Procesos de integración y entrega continua (CI/CD), pruebas automatizadas, políticas internas de seguridad informática, herramientas propietarias de monitoreo y telemetría, y cualquier know-how amparado por el régimen de Secreto Empresarial de la Decisión 486 de la Comunidad Andina de Naciones (CAN).'
  );

  // ================= PAGE 2 =================
  newPage();

  addSectionHeader('CLÁUSULA TERCERA – OBLIGACIONES DEL ARQUITECTO DE SOFTWARE');
  addParagraph('El ARQUITECTO asume formalmente las siguientes obligaciones esenciales de hacer y no hacer:');
  addBullet(
    'Deber de Estricta Reserva y Custodia',
    'Salvaguardar la Información Confidencial técnica y los accesos conferidos con el máximo grado de diligencia profesional y técnica (empleando las mejores prácticas de la industria en seguridad del software).'
  );
  addBullet(
    'Prohibición Absoluta de Divulgación y Extracción',
    'No comunicar, publicar, clonar a repositorios personales no autorizados, transferir a terceros ni divulgar a colaboradores externos el código fuente, la arquitectura, los esquemas de bases de datos o las credenciales recibidas, sea directa o indirectamente.'
  );
  addBullet(
    'Uso Estrictamente Confinado a la Arquitectura Encomendada',
    'Utilizar la información recibida exclusivamente para el diseño, optimización, auditoría o implementación técnica de las arquitecturas expresamente contratadas o autorizadas por M&M TECH HOUSE S.A.S.'
  );
  addBullet(
    'Prohibición de Copia, Reutilización o Derivados',
    'Abstenerse de reutilizar módulos de código, librerías propietarias o arquitecturas exclusivas de LA EMPRESA en proyectos personales o para clientes terceros sin el consentimiento previo, expreso y por escrito de M&M TECH HOUSE S.A.S.'
  );
  addBullet(
    'Protocolos de Ciberseguridad Obligatorios',
    'Implementar autenticación multifactor (2FA/MFA) obligatoria en todos los accesos provistos, no almacenar credenciales o llaves privadas en texto plano, utilizar entornos cifrados de trabajo y abstenerse de conectarse a entornos sensibles desde redes públicas inseguras sin VPN autorizada.'
  );

  addSectionHeader('CLÁUSULA CUARTA – EXCEPCIONES A LA CONFIDENCIALIDAD');
  addParagraph(
    'No se considerará vulneración del presente Acuerdo la información que: (a) sea del dominio público sin mediar incumplimiento por parte del ARQUITECTO; (b) corresponda a conocimientos estándar de la industria o librerías de código abierto (Open Source) de libre licenciamiento público que formen parte de la solución; o (c) deba ser revelada por requerimiento formal de autoridad judicial o regulatoria competente, caso en el cual el ARQUITECTO notificará inmediatamente a M&M TECH HOUSE S.A.S. dentro de las veinticuatro (24) horas siguientes al requerimiento, para coordinar las medidas legales pertinentes.'
  );

  addSectionHeader('CLÁUSULA QUINTA – PROPIEDAD INTELECTUAL, CÓDIGO Y DERECHOS PATRIMONIALES');
  addParagraph(
    'Todo desarrollo, arquitectura, diseño técnico, documentación, script, repositorio, API, modelo algorítmico o solución de software creada, co-creada, optimizada o documentada por el ARQUITECTO con ocasión o en ejecución de su labor para M&M TECH HOUSE S.A.S., pertenecerá de manera exclusiva y definitiva a M&M TECH HOUSE S.A.S., configurándose una cesión total de derechos patrimoniales de autor en los términos de la Ley 23 de 1982, la Ley 44 de 1993, la Ley 1450 de 2011 y la Decisión Andina 351, sin que el ARQUITECTO conserve derecho alguno sobre el código o la arquitectura producida para LA EMPRESA.'
  );

  addSectionHeader('CLÁUSULA SEXTA – NO COMPETENCIA DESLEAL Y NO CAPTACIÓN TÉCNICA (NON-SOLICITATION)');
  addParagraph(
    'El ARQUITECTO se obliga expresamente a no utilizar las arquitecturas, código fuente o información confidencial a la que tenga acceso para realizar actos de competencia desleal (Ley 256 de 1996) contra M&M TECH HOUSE S.A.S. Asimismo, durante la vinculación y por dos (2) años posteriores a su terminación, no podrá inducir, captar ni contratar a ingenieros, desarrolladores, colaboradores ni clientes vinculados contractualmente a LA EMPRESA.'
  );

  addSectionHeader('CLÁUSULA SÉPTIMA – PROTECCIÓN DE DATOS PERSONALES (HABEAS DATA)');
  addParagraph(
    'En caso de que las funciones de arquitectura conlleven acceso incidental o programático a datos de usuarios o clientes, el ARQUITECTO se obliga a acatar la Ley Estatutaria 1581 de 2012 y el Decreto 1377 de 2013, implementando medidas de anonimización, seudonimización y mínimo privilegio (Principle of Least Privilege).'
  );

  addSectionHeader('CLÁUSULA OCTAVA – REVOCACIÓN DE ACCESOS Y DEVOLUCIÓN DE ACTIVOS');
  addParagraph(
    'A la terminación de la relación técnica entre las Partes, o inmediatamente a solicitud de LA EMPRESA, el ARQUITECTO deberá: (a) desvincularse y entregar cualquier credencial, token o acceso administrativo; (b) restituir o destruir cualquier copia digital local de bases de datos de prueba o repositorios clonados en sus estaciones de trabajo; y (c) certificar por escrito la eliminación segura de dichos activos.'
  );

  // ================= PAGE 3 =================
  newPage();

  addSectionHeader('CLÁUSULA NOVENA – VIGENCIA Y SUPERVIVENCIA TEMPORAL');
  addParagraph(
    'El presente Acuerdo entra en vigor en la fecha de su suscripción. Las obligaciones de confidencialidad técnica permanecerán vigentes durante toda la ejecución de los servicios y se extenderán por un lapso de CINCO (5) AÑOS contados a partir de la finalización de la relación entre las partes. La reserva sobre secretos industriales, algoritmos propietarios, arquitectura central y código fuente se mantendrá con CARÁCTER INDEFINIDO mientras conserve su condición de secreto empresarial bajo la Decisión Andina 486.'
  );

  addSectionHeader('CLÁUSULA DÉCIMA – CLÁUSULA PENAL Y RESPONSABILIDAD LEGAL');
  addParagraph(
    'El incumplimiento total o parcial de cualquiera de las obligaciones de confidencialidad técnica aquí pactadas dará derecho a M&M TECH HOUSE S.A.S. a exigir, a título de pena y sin necesidad de requerimiento judicial previo de constitución en mora, una suma equivalente a VEINTICINCO SALARIOS MÍNIMOS LEGALES MENSUALES VIGENTES (25 SMLMV), sin perjuicio del cobro de las indemnizaciones por perjuicios directos, lucro cesante y daño emergente. Lo anterior es sin perjuicio de las sanciones penales correspondientes por Delitos Informáticos (Ley 1273 de 2009 / Arts. 269A-269J del Código Penal) y Violación de Reserva Industrial (Art. 308 del Código Penal Colombiano).'
  );

  addSectionHeader('CLÁUSULA DÉCIMA PRIMERA – LEY APLICABLE Y JURISDICCIÓN');
  addParagraph(
    'El presente Acuerdo se regirá bajo las leyes de la República de Colombia. Cualquier diferencia se resolverá primeramente por arreglo directo en un término de quince (15) días calendario, y en su defecto ante la justicia ordinaria de la República de Colombia en la ciudad de Cartagena, Bolívar.'
  );

  addSectionHeader('CLÁUSULA DÉCIMA SEGUNDA – VALIDEZ ELECTRÓNICA Y DOMICILIO');
  addParagraph(
    'Para todos los efectos legales, se fija como domicilio contractual la ciudad de Cartagena, Bolívar (Socorro, plan 554, MZ 101 LT 3). Las Partes acuerdan expresamente otorgar plena validez jurídica y probatoria a la firma electrónica o digital del presente documento, así como al intercambio de consentimientos por correo electrónico oficial, de conformidad con la Ley 527 de 1999 y el Decreto 2364 de 2012.'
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
    const dateText = 'En constancia de aceptación, consentimiento libre y conformidad con todas y cada una de las estipulaciones pactadas, se suscribe el presente acuerdo en dos (2) ejemplares de idéntico tenor y valor probatorio, en Cartagena (Bolívar), a los 12 días del mes de Octubre de 2026.';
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

    // Card 2: PEDRO RAFAEL TINOCO GARCÍA
    doc.setFillColor(...COLOR_CARD_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.35);
    doc.roundedRect(box2X, y, colW, sigBoxHeight, 2, 2, 'FD');

    // Header label
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text('POR LA PARTE RECEPTORA / EL ARQUITECTO:', box2X + 7, y + 6);

    // Signature line
    doc.setDrawColor(...COLOR_ACCENT);
    doc.setLineWidth(0.5);
    doc.line(box2X + 7, y + 20.5, box2X + colW - 7, y + 20.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLOR_DARK);
    doc.text('PEDRO RAFAEL TINOCO GARCÍA', box2X + 7, y + 25.0);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLOR_BODY);
    doc.text('C.C. N° 73.202.393', box2X + 7, y + 29.0);
    doc.text('Calidad: Arquitecto de Software / Consultor', box2X + 7, y + 33.0);
    doc.text('Email: ptinocogarcia@gmail.com', box2X + 7, y + 37.0);
    doc.text('Alcance: Sistemas, Cloud & Bases de Datos', box2X + 7, y + 41.0);
    doc.text('Firma Manuscrita / Digital Aceptada', box2X + 7, y + 45.0);

    y += sigBoxHeight + 4;
  }

  function drawPageHeaderFooter(pageNum, total) {
    // Mini-header for Page 2 and 3
    if (pageNum > 1) {
      doc.setFillColor(...COLOR_PRIMARY);
      doc.rect(0, 0, pageWidth, 2.5, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...COLOR_PRIMARY);
      doc.text('M&M TECH HOUSE S.A.S.  |  ACUERDO DE CONFIDENCIALIDAD TÉCNICA (NDA)', marginX, 10.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLOR_MUTED);
      doc.text('PEDRO RAFAEL TINOCO GARCÍA  •  C.C. 73.202.393', pageWidth - marginX, 10.5, { align: 'right' });

      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.25);
      doc.line(marginX, 13.5, pageWidth - marginX, 13.5);
    }

    // Footer on all pages
    const footerY = pageHeight - 11;
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.25);
    doc.line(marginX, footerY - 3, pageWidth - marginX, footerY - 3);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(
      'M&M Tech House S.A.S.  •  NIT 901363776-2  •  Socorro, plan 554, MZ 101 LT 3, Cartagena Bolivar  •  info@mmtechhouse.co',
      marginX,
      footerY + 1
    );

    doc.setFont('helvetica', 'bold');
    doc.text(`Página ${pageNum} de ${total}`, pageWidth - marginX, footerY + 1, { align: 'right' });
  }

  // Save PDF files
  const pdfBytes = doc.output('arraybuffer');
  const buffer = Buffer.from(pdfBytes);

  const localPath = path.join(__dirname, 'Acuerdo_Confidencialidad_MM_Tech_House_Pedro_Tinoco.pdf');
  const publicPath = path.join(__dirname, 'public/Acuerdo_Confidencialidad_MM_Tech_House_Pedro_Tinoco.pdf');

  fs.writeFileSync(localPath, buffer);
  fs.writeFileSync(publicPath, buffer);

  console.log('PDF generado exitosamente:');
  console.log('  -> ' + localPath);
  console.log('  -> ' + publicPath);
}

generateNDAPedroTinoco();
