const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// CRC32 table and helper
const crcTable = [];
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
  }
  crcTable[n] = c;
}

function crc32(buf) {
  let crc = 0 ^ (-1);
  for (let i = 0; i < buf.length; i++) {
    crc = (crc >>> 8) ^ crcTable[(crc ^ buf[i]) & 0xFF];
  }
  return (crc ^ (-1)) >>> 0;
}

// Simple Zip builder in pure JS using zlib.deflateRawSync
class SimpleZip {
  constructor() {
    this.files = [];
  }

  addFile(filePath, contentStr) {
    const data = Buffer.from(contentStr, 'utf-8');
    const crc = crc32(data);
    const compressed = zlib.deflateRawSync(data);
    this.files.push({
      path: filePath,
      uncompressedSize: data.length,
      compressedSize: compressed.length,
      crc: crc,
      data: compressed
    });
  }

  generateBuffer() {
    let localHeaders = [];
    let centralHeaders = [];
    let offset = 0;

    for (const f of this.files) {
      const pathBuf = Buffer.from(f.path, 'utf-8');
      
      // Local File Header (30 bytes + name length)
      const lh = Buffer.alloc(30 + pathBuf.length);
      lh.writeUInt32LE(0x04034B50, 0); // signature
      lh.writeUInt16LE(20, 4);         // version needed (2.0)
      lh.writeUInt16LE(0, 6);          // flags
      lh.writeUInt16LE(8, 8);          // compression method (deflate)
      lh.writeUInt16LE(0, 10);         // time
      lh.writeUInt16LE(0, 12);         // date
      lh.writeUInt32LE(f.crc, 14);     // crc-32
      lh.writeUInt32LE(f.compressedSize, 18);   // compressed size
      lh.writeUInt32LE(f.uncompressedSize, 22); // uncompressed size
      lh.writeUInt16LE(pathBuf.length, 26);     // file name length
      lh.writeUInt16LE(0, 28);                  // extra field length
      pathBuf.copy(lh, 30);

      localHeaders.push(lh);
      localHeaders.push(f.data);

      // Central Directory Header (46 bytes + name length)
      const ch = Buffer.alloc(46 + pathBuf.length);
      ch.writeUInt32LE(0x02014B50, 0); // signature
      ch.writeUInt16LE(20, 4);         // version made by
      ch.writeUInt16LE(20, 6);         // version needed
      ch.writeUInt16LE(0, 8);          // flags
      ch.writeUInt16LE(8, 10);         // compression method
      ch.writeUInt16LE(0, 12);         // time
      ch.writeUInt16LE(0, 14);         // date
      ch.writeUInt32LE(f.crc, 16);     // crc-32
      ch.writeUInt32LE(f.compressedSize, 20);   // compressed size
      ch.writeUInt32LE(f.uncompressedSize, 24); // uncompressed size
      ch.writeUInt16LE(pathBuf.length, 28);     // file name length
      ch.writeUInt16LE(0, 30);                  // extra length
      ch.writeUInt16LE(0, 32);                  // comment length
      ch.writeUInt16LE(0, 34);                  // disk number start
      ch.writeUInt16LE(0, 36);                  // internal file attributes
      ch.writeUInt32LE(0, 38);                  // external file attributes
      ch.writeUInt32LE(offset, 42);             // relative offset of local header
      pathBuf.copy(ch, 46);

      centralHeaders.push(ch);

      offset += lh.length + f.data.length;
    }

    const centralDirBuffer = Buffer.concat(centralHeaders);
    const centralDirSize = centralDirBuffer.length;
    const centralDirOffset = offset;

    // End of Central Directory Record (22 bytes)
    const eocd = Buffer.alloc(22);
    eocd.writeUInt32LE(0x06054B50, 0);                 // signature
    eocd.writeUInt16LE(0, 4);                          // number of this disk
    eocd.writeUInt16LE(0, 6);                          // disk with start of central dir
    eocd.writeUInt16LE(this.files.length, 8);          // total entries on this disk
    eocd.writeUInt16LE(this.files.length, 10);         // total entries
    eocd.writeUInt32LE(centralDirSize, 12);            // size of central dir
    eocd.writeUInt32LE(centralDirOffset, 16);          // offset of start of central dir
    eocd.writeUInt16LE(0, 20);                         // comment length

    return Buffer.concat([...localHeaders, centralDirBuffer, eocd]);
  }
}

// Generate Word DOCX Content
function generateDocx() {
  const zip = new SimpleZip();

  // [Content_Types].xml
  zip.addFile('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`);

  // _rels/.rels
  zip.addFile('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`);

  // word/_rels/document.xml.rels
  zip.addFile('word/_rels/document.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`);

  // word/styles.xml
  zip.addFile('word/styles.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Montserrat" w:hAnsi="Montserrat" w:cs="Arial"/>
        <w:sz w:val="21"/>
        <w:szCs w:val="21"/>
        <w:color w:val="334155"/>
        <w:lang w:val="es-CO"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:line="276" w:lineRule="auto" w:after="160"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:styleId="Normal" w:default="1">
    <w:name w:val="Normal"/>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="heading 1"/>
    <w:pPr>
      <w:spacing w:before="360" w:after="140"/>
      <w:jc w:val="left"/>
    </w:pPr>
    <w:rPr>
      <w:b/>
      <w:sz w:val="32"/>
      <w:color w:val="264164"/>
    </w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading2">
    <w:name w:val="heading 2"/>
    <w:pPr>
      <w:spacing w:before="280" w:after="120"/>
    </w:pPr>
    <w:rPr>
      <w:b/>
      <w:sz w:val="26"/>
      <w:color w:val="355883"/>
    </w:rPr>
  </w:style>
</w:styles>`);

  // Document body OpenXML
  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
    <!-- Header Block -->
    <w:p>
      <w:pPr>
        <w:pBdr>
          <w:bottom w:val="single" w:sz="18" w:space="12" w:color="264164"/>
        </w:pBdr>
        <w:spacing w:after="240"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:b/>
          <w:sz w:val="34"/>
          <w:color w:val="264164"/>
        </w:rPr>
        <w:t>M&amp;M TECH HOUSE S.A.S.</w:t>
      </w:r>
      <w:r>
        <w:rPr>
          <w:sz w:val="18"/>
          <w:color w:val="64748B"/>
        </w:rPr>
        <w:t xml:space="preserve">  |  PROGRAMA DE MENTORÍA &amp; PoC TÉCNICA</w:t>
      </w:r>
    </w:p>

    <!-- Document Title -->
    <w:p>
      <w:pPr>
        <w:jc w:val="center"/>
        <w:spacing w:before="120" w:after="80"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:b/>
          <w:sz w:val="32"/>
          <w:color w:val="264164"/>
        </w:rPr>
        <w:t>ACTA DE INICIO Y LEVANTAMIENTO TÉCNICO</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:pPr>
        <w:jc w:val="center"/>
        <w:spacing w:after="260"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:b/>
          <w:sz w:val="22"/>
          <w:color w:val="457BB3"/>
        </w:rPr>
        <w:t>SEMANA 1: DIAGNÓSTICO OPERATIVO Y DELIMITACIÓN DE LA PRUEBA DE CONCEPTO</w:t>
      </w:r>
    </w:p>

    <!-- 1. DATOS GENERALES -->
    <w:p>
      <w:pPr>
        <w:pBdr>
          <w:left w:val="single" w:sz="24" w:space="8" w:color="264164"/>
        </w:pBdr>
        <w:spacing w:before="240" w:after="120"/>
        <w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:b/>
          <w:sz w:val="24"/>
          <w:color w:val="264164"/>
        </w:rPr>
        <w:t xml:space="preserve"> 1. FICHA GENERAL DE LA SESIÓN</w:t>
      </w:r>
    </w:p>

    <!-- Table: Datos Generales -->
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="9400" w:type="dxa"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:left w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:bottom w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:right w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:insideH w:val="single" w:sz="6" w:space="0" w:color="E2E8F0"/>
          <w:insideV w:val="single" w:sz="6" w:space="0" w:color="E2E8F0"/>
        </w:tblBorders>
      </w:tblPr>
      <!-- Row 1 -->
      <w:tr>
        <w:tc>
          <w:tcPr><w:tcW w:w="3000" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F8FAFC"/></w:tcPr>
          <w:p><w:r><w:rPr><w:b/><w:sz w:val="20"/><w:color w:val="264164"/></w:rPr><w:t>Empresa / Comercio:</w:t></w:r></w:p>
        </w:tc>
        <w:tc>
          <w:tcPr><w:tcW w:w="6400" w:type="dxa"/></w:tcPr>
          <w:p><w:r><w:rPr><w:sz w:val="20"/><w:color w:val="64748B"/></w:rPr><w:t>[ Diligenciar nombre o razón social ]</w:t></w:r></w:p>
        </w:tc>
      </w:tr>
      <!-- Row 2 -->
      <w:tr>
        <w:tc>
          <w:tcPr><w:tcW w:w="3000" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F8FAFC"/></w:tcPr>
          <w:p><w:r><w:rPr><w:b/><w:sz w:val="20"/><w:color w:val="264164"/></w:rPr><w:t>NIT / Cédula:</w:t></w:r></w:p>
        </w:tc>
        <w:tc>
          <w:tcPr><w:tcW w:w="6400" w:type="dxa"/></w:tcPr>
          <w:p><w:r><w:rPr><w:sz w:val="20"/><w:color w:val="64748B"/></w:rPr><w:t>[ Diligenciar NIT o cédula ]</w:t></w:r></w:p>
        </w:tc>
      </w:tr>
      <!-- Row 3 -->
      <w:tr>
        <w:tc>
          <w:tcPr><w:tcW w:w="3000" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F8FAFC"/></w:tcPr>
          <w:p><w:r><w:rPr><w:b/><w:sz w:val="20"/><w:color w:val="264164"/></w:rPr><w:t>Representante(s) Cliente:</w:t></w:r></w:p>
        </w:tc>
        <w:tc>
          <w:tcPr><w:tcW w:w="6400" w:type="dxa"/></w:tcPr>
          <w:p><w:r><w:rPr><w:sz w:val="20"/><w:color w:val="64748B"/></w:rPr><w:t>[ Nombre, Cargo, Teléfono / WhatsApp, Correo ]</w:t></w:r></w:p>
        </w:tc>
      </w:tr>
      <!-- Row 4 -->
      <w:tr>
        <w:tc>
          <w:tcPr><w:tcW w:w="3000" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F8FAFC"/></w:tcPr>
          <w:p><w:r><w:rPr><w:b/><w:sz w:val="20"/><w:color w:val="264164"/></w:rPr><w:t>Líder Técnico M&amp;M:</w:t></w:r></w:p>
        </w:tc>
        <w:tc>
          <w:tcPr><w:tcW w:w="6400" w:type="dxa"/></w:tcPr>
          <w:p><w:r><w:rPr><w:sz w:val="20"/></w:rPr><w:t>Ingeniería de Software - M&amp;M Tech House</w:t></w:r></w:p>
        </w:tc>
      </w:tr>
      <!-- Row 5 -->
      <w:tr>
        <w:tc>
          <w:tcPr><w:tcW w:w="3000" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F8FAFC"/></w:tcPr>
          <w:p><w:r><w:rPr><w:b/><w:sz w:val="20"/><w:color w:val="264164"/></w:rPr><w:t>Fecha y Hora:</w:t></w:r></w:p>
        </w:tc>
        <w:tc>
          <w:tcPr><w:tcW w:w="6400" w:type="dxa"/></w:tcPr>
          <w:p><w:r><w:rPr><w:sz w:val="20"/><w:color w:val="64748B"/></w:rPr><w:t>[ DD / MM / AAAA  -  HH:MM ]</w:t></w:r></w:p>
        </w:tc>
      </w:tr>
      <!-- Row 6 -->
      <w:tr>
        <w:tc>
          <w:tcPr><w:tcW w:w="3000" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F8FAFC"/></w:tcPr>
          <w:p><w:r><w:rPr><w:b/><w:sz w:val="20"/><w:color w:val="264164"/></w:rPr><w:t>Modalidad:</w:t></w:r></w:p>
        </w:tc>
        <w:tc>
          <w:tcPr><w:tcW w:w="6400" w:type="dxa"/></w:tcPr>
          <w:p><w:r><w:rPr><w:sz w:val="20"/></w:rPr><w:t>[  ] Google Meet Virtual    /    [  ] Presencial</w:t></w:r></w:p>
        </w:tc>
      </w:tr>
    </w:tbl>

    <w:p><w:pPr><w:spacing w:after="160"/></w:pPr></w:p>

    <!-- 2. RUTA SELECCIONADA -->
    <w:p>
      <w:pPr>
        <w:pBdr>
          <w:left w:val="single" w:sz="24" w:space="8" w:color="264164"/>
        </w:pBdr>
        <w:spacing w:before="240" w:after="120"/>
        <w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:b/>
          <w:sz w:val="24"/>
          <w:color w:val="264164"/>
        </w:rPr>
        <w:t xml:space="preserve"> 2. RUTA TEMÁTICA SELECCIONADA (Marcar una sola)</w:t>
      </w:r>
    </w:p>

    <w:p>
      <w:r><w:rPr><w:b/><w:color w:val="264164"/></w:rPr><w:t>[   ]  RUTA A: MARKETING &amp; VENTAS</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="400"/><w:spacing w:after="140"/></w:pPr>
      <w:r><w:t>Enfoque: Captación digital ágil, formulario web, notificación instantánea (WhatsApp/email) y registro centralizado en tablero de oportunidades (CRM).</w:t></w:r>
    </w:p>

    <w:p>
      <w:r><w:rPr><w:b/><w:color w:val="264164"/></w:rPr><w:t>[   ]  RUTA B: INVENTARIO &amp; OPERACIÓN</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="400"/><w:spacing w:after="200"/></w:pPr>
      <w:r><w:t>Enfoque: Control de existencias clave, simulación de salidas/ventas, punto de reorden y disparador automático de alerta de stock crítico para compras.</w:t></w:r>
    </w:p>

    <!-- 3. DIAGNÓSTICO AS-IS -->
    <w:p>
      <w:pPr>
        <w:pBdr>
          <w:left w:val="single" w:sz="24" w:space="8" w:color="264164"/>
        </w:pBdr>
        <w:spacing w:before="240" w:after="120"/>
        <w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:b/>
          <w:sz w:val="24"/>
          <w:color w:val="264164"/>
        </w:rPr>
        <w:t xml:space="preserve"> 3. DIAGNÓSTICO DEL PROCESO ACTUAL (ESTADO "AS-IS")</w:t>
      </w:r>
    </w:p>

    <w:p>
      <w:r><w:rPr><w:b/><w:sz w:val="20"/><w:color w:val="264164"/></w:rPr><w:t>A. ¿Cómo se ejecuta actualmente este proceso en el negocio?</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="300"/><w:spacing w:after="160"/></w:pPr>
      <w:r><w:rPr><w:color w:val="64748B"/><w:i/></w:rPr><w:t>[ Describir paso a paso: ¿Quién inicia la acción?, ¿qué herramientas usan (cuaderno, chats, Excel)?, ¿dónde se guarda la información? ]</w:t></w:r>
    </w:p>

    <w:p>
      <w:r><w:rPr><w:b/><w:sz w:val="20"/><w:color w:val="264164"/></w:rPr><w:t>B. ¿Cuáles son los principales cuellos de botella y dolores detectados?</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="400"/></w:pPr>
      <w:r><w:t>[   ] Demoras excesivas en responder a prospectos o cotizaciones (más de ______ horas).</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="400"/></w:pPr>
      <w:r><w:t>[   ] Pérdida de clientes por falta de seguimiento comercial estructurado.</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="400"/></w:pPr>
      <w:r><w:t>[   ] Quiebres de stock sorpresa (quedarse sin producto sin aviso previo).</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="400"/></w:pPr>
      <w:r><w:t>[   ] Sobrestock con dinero atrapado en bodega sin rotación clara.</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="400"/></w:pPr>
      <w:r><w:t>[   ] Retipificación manual en hojas de cálculo y riesgo de errores de digitación.</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="400"/><w:spacing w:after="160"/></w:pPr>
      <w:r><w:t>[   ] Otro dolor específico: ____________________________________________________________________</w:t></w:r>
    </w:p>

    <w:p>
      <w:r><w:rPr><w:b/><w:sz w:val="20"/><w:color w:val="264164"/></w:rPr><w:t>C. Estimación del Impacto Negativo Actual:</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="300"/><w:spacing w:after="200"/></w:pPr>
      <w:r><w:t>Tiempo aproximado que el equipo gasta al día en este dolor: ________ horas / día.&#10;Ventas o recursos perdidos estimados al mes: $ ____________________ COP.</w:t></w:r>
    </w:p>

    <!-- 4. DELIMITACIÓN DEL CASO DE USO Y HAPPY PATH -->
    <w:p>
      <w:pPr>
        <w:pBdr>
          <w:left w:val="single" w:sz="24" w:space="8" w:color="264164"/>
        </w:pBdr>
        <w:spacing w:before="240" w:after="120"/>
        <w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:b/>
          <w:sz w:val="24"/>
          <w:color w:val="264164"/>
        </w:rPr>
        <w:t xml:space="preserve"> 4. CASO DE USO Y FLUJO CLAVE DE LA PoC ("HAPPY PATH")</w:t>
      </w:r>
    </w:p>

    <w:p>
      <w:r><w:rPr><w:b/><w:sz w:val="20"/><w:color w:val="264164"/></w:rPr><w:t>Definición del Flujo a Prototipar (Alcance de 3 Semanas):</w:t></w:r>
    </w:p>
    <w:p>
      <w:r><w:t>Para garantizar que el prototipo esté completamente funcional en la Semana 3, se delimita un único recorrido principal de principio a fin:</w:t></w:r>
    </w:p>

    <!-- Table: Happy Path Steps -->
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="9400" w:type="dxa"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:left w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:bottom w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:right w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:insideH w:val="single" w:sz="6" w:space="0" w:color="E2E8F0"/>
          <w:insideV w:val="single" w:sz="6" w:space="0" w:color="E2E8F0"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tr>
        <w:tc>
          <w:tcPr><w:tcW w:w="2200" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="264164"/></w:tcPr>
          <w:p><w:r><w:rPr><w:b/><w:sz w:val="18"/><w:color w:val="FFFFFF"/></w:rPr><w:t>ETAPA</w:t></w:r></w:p>
        </w:tc>
        <w:tc>
          <w:tcPr><w:tcW w:w="7200" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="264164"/></w:tcPr>
          <w:p><w:r><w:rPr><w:b/><w:sz w:val="18"/><w:color w:val="FFFFFF"/></w:rPr><w:t>DESCRIPCIÓN DEL EVENTO EN LA PoC</w:t></w:r></w:p>
        </w:tc>
      </w:tr>
      <!-- Step 1 -->
      <w:tr>
        <w:tc>
          <w:tcPr><w:tcW w:w="2200" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F8FAFC"/></w:tcPr>
          <w:p><w:r><w:rPr><w:b/><w:sz w:val="19"/><w:color w:val="264164"/></w:rPr><w:t>1. Entrada (Trigger)</w:t></w:r></w:p>
        </w:tc>
        <w:tc>
          <w:tcPr><w:tcW w:w="7200" w:type="dxa"/></w:tcPr>
          <w:p><w:r><w:rPr><w:sz w:val="19"/><w:color w:val="64748B"/></w:rPr><w:t>[ Ej. Cliente llena formulario web / Se registra salida de 1 unidad de producto ]</w:t></w:r></w:p>
        </w:tc>
      </w:tr>
      <!-- Step 2 -->
      <w:tr>
        <w:tc>
          <w:tcPr><w:tcW w:w="2200" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F8FAFC"/></w:tcPr>
          <w:p><w:r><w:rPr><w:b/><w:sz w:val="19"/><w:color w:val="264164"/></w:rPr><w:t>2. Procesamiento</w:t></w:r></w:p>
        </w:tc>
        <w:tc>
          <w:tcPr><w:tcW w:w="7200" w:type="dxa"/></w:tcPr>
          <w:p><w:r><w:rPr><w:sz w:val="19"/><w:color w:val="64748B"/></w:rPr><w:t>[ Ej. Lógica calcula stock restante vs umbral mínimo / Formatea datos del prospecto ]</w:t></w:r></w:p>
        </w:tc>
      </w:tr>
      <!-- Step 3 -->
      <w:tr>
        <w:tc>
          <w:tcPr><w:tcW w:w="2200" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F8FAFC"/></w:tcPr>
          <w:p><w:r><w:rPr><w:b/><w:sz w:val="19"/><w:color w:val="264164"/></w:rPr><w:t>3. Salida (Output)</w:t></w:r></w:p>
        </w:tc>
        <w:tc>
          <w:tcPr><w:tcW w:w="7200" w:type="dxa"/></w:tcPr>
          <w:p><w:r><w:rPr><w:sz w:val="19"/><w:color w:val="64748B"/></w:rPr><w:t>[ Ej. Envío inmediato de alerta a WhatsApp y correo + Guardado en tablero CRM ]</w:t></w:r></w:p>
        </w:tc>
      </w:tr>
    </w:tbl>

    <w:p><w:pPr><w:spacing w:after="160"/></w:pPr></w:p>

    <!-- 5. DATOS MUESTRA PARA SANDBOX -->
    <w:p>
      <w:pPr>
        <w:pBdr>
          <w:left w:val="single" w:sz="24" w:space="8" w:color="264164"/>
        </w:pBdr>
        <w:spacing w:before="240" w:after="120"/>
        <w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:b/>
          <w:sz w:val="24"/>
          <w:color w:val="264164"/>
        </w:rPr>
        <w:t xml:space="preserve"> 5. REQUERIMIENTO DE DATOS MUESTRA (SANDBOX)</w:t>
      </w:r>
    </w:p>

    <w:p>
      <w:r><w:t>Para proteger la privacidad y garantizar la rapidez, el prototipo se construye en un entorno Sandbox controlado con datos de prueba proporcionados por la empresa cliente:</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="300"/></w:pPr>
      <w:r><w:rPr><w:b/></w:rPr><w:t>• Volumen acordado: </w:t></w:r>
      <w:r><w:t>Entre 10 y 20 registros ficticios o representativos (NO se requiere base de datos masiva).</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="300"/></w:pPr>
      <w:r><w:rPr><w:b/></w:rPr><w:t>• Campos solicitados: </w:t></w:r>
      <w:r><w:rPr><w:color w:val="64748B"/></w:rPr><w:t>[ Ej. SKU/Código, Nombre Producto, Stock Inicial, Stock Mínimo Crítico, Teléfono Alerta ]</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="300"/><w:spacing w:after="200"/></w:pPr>
      <w:r><w:rPr><w:b/></w:rPr><w:t>• Fecha máxima de entrega de datos por el Cliente: </w:t></w:r>
      <w:r><w:rPr><w:color w:val="264164"/><w:b/></w:rPr><w:t>[ DD / MM / AAAA ] (Plazo: 48 horas post-reunión)</w:t></w:r>
    </w:p>

    <!-- 6. CRITERIOS DE ÉXITO -->
    <w:p>
      <w:pPr>
        <w:pBdr>
          <w:left w:val="single" w:sz="24" w:space="8" w:color="264164"/>
        </w:pBdr>
        <w:spacing w:before="240" w:after="120"/>
        <w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:b/>
          <w:sz w:val="24"/>
          <w:color w:val="264164"/>
        </w:rPr>
        <w:t xml:space="preserve"> 6. CRITERIOS DE ÉXITO DE LA DEMOSTRACIÓN (SEMANA 3)</w:t>
      </w:r>
    </w:p>

    <w:p>
      <w:r><w:t>La Prueba de Concepto se considerará exitosa y cumplida si en la sesión de la Semana 3 se demuestra en vivo:</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="400"/></w:pPr>
      <w:r><w:t>1. [   ] El flujo acordado se ejecuta de extremo a extremo sin error en el sandbox.</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="400"/></w:pPr>
      <w:r><w:t>2. [   ] Las notificaciones automáticas o disparadores se reciben en menos de 60 segundos.</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="400"/></w:pPr>
      <w:r><w:t>3. [   ] Los registros quedan organizados de forma clara e intuitiva para el equipo comercial u operativo.</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="400"/><w:spacing w:after="200"/></w:pPr>
      <w:r><w:t>4. [   ] M&amp;M Tech House entrega el documento técnico de arquitectura y recomendaciones de escalabilidad.</w:t></w:r>
    </w:p>

    <!-- 7. REGLAS DE JUEGO Y BLINDAJE -->
    <w:p>
      <w:pPr>
        <w:pBdr>
          <w:left w:val="single" w:sz="24" w:space="8" w:color="264164"/>
        </w:pBdr>
        <w:spacing w:before="240" w:after="120"/>
        <w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:b/>
          <w:sz w:val="24"/>
          <w:color w:val="264164"/>
        </w:rPr>
        <w:t xml:space="preserve"> 7. COMPROMISOS Y REGLAS DE JUEGO ("VALOR POR VALOR")</w:t>
      </w:r>
    </w:p>

    <w:p>
      <w:pPr><w:ind w:left="300"/></w:pPr>
      <w:r><w:rPr><w:b/><w:color w:val="264164"/></w:rPr><w:t>• Inversión Monetaria: </w:t></w:r>
      <w:r><w:t>$0 COP (Programa 100% gratuito de mentoría y prototipado).</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="300"/></w:pPr>
      <w:r><w:rPr><w:b/><w:color w:val="264164"/></w:rPr><w:t>• Asistencia y Puntualidad: </w:t></w:r>
      <w:r><w:t>El cliente se compromete a asistir con su tomador de decisión a las 3 sesiones agendadas de 60 minutos.</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="300"/></w:pPr>
      <w:r><w:rPr><w:b/><w:color w:val="264164"/></w:rPr><w:t>• Blindaje Técnico: </w:t></w:r>
      <w:r><w:t>La PoC es un prototipo demostrativo. No incluye conexión a servidores productivos del cliente, ni software comercial final, ni soporte continuado no remunerado.</w:t></w:r>
    </w:p>
    <w:p>
      <w:pPr><w:ind w:left="300"/><w:spacing w:after="200"/></w:pPr>
      <w:r><w:rPr><w:b/><w:color w:val="264164"/></w:rPr><w:t>• Testimonio y Graduación: </w:t></w:r>
      <w:r><w:t>Al concluir la Semana 3, el cliente entregará un testimonio honesto sobre el acompañamiento recibido.</w:t></w:r>
    </w:p>

    <!-- 8. AGENDAMIENTO SEMANA 2 -->
    <w:p>
      <w:pPr>
        <w:pBdr>
          <w:left w:val="single" w:sz="24" w:space="8" w:color="264164"/>
        </w:pBdr>
        <w:spacing w:before="240" w:after="120"/>
        <w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:b/>
          <w:sz w:val="24"/>
          <w:color w:val="264164"/>
        </w:rPr>
        <w:t xml:space="preserve"> 8. PRÓXIMA SESIÓN ACORDADA (SEMANA 2)</w:t>
      </w:r>
    </w:p>

    <w:p>
      <w:pPr><w:ind w:left="300"/><w:spacing w:after="240"/></w:pPr>
      <w:r><w:rPr><w:b/><w:color w:val="264164"/></w:rPr><w:t>Fecha y Hora Sesión Semana 2 (Arquitectura &amp; Sandbox): </w:t></w:r>
      <w:r><w:rPr><w:b/></w:rPr><w:t>Día: ____________________  Hora: ____________________</w:t></w:r>
    </w:p>

    <!-- 9. FIRMAS -->
    <w:p>
      <w:pPr>
        <w:spacing w:before="360" w:after="200"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:b/>
          <w:sz w:val="20"/>
          <w:color w:val="264164"/>
        </w:rPr>
        <w:t>EN CONSTANCIA DE LO ACORDADO Y COMPROMISO DE INICIO:</w:t>
      </w:r>
    </w:p>

    <!-- Signatures Table -->
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="9400" w:type="dxa"/>
        <w:tblBorders>
          <w:top w:val="none"/>
          <w:left w:val="none"/>
          <w:bottom w:val="none"/>
          <w:right w:val="none"/>
          <w:insideH w:val="none"/>
          <w:insideV w:val="none"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tr>
        <!-- Client Column -->
        <w:tc>
          <w:tcPr><w:tcW w:w="4500" w:type="dxa"/></w:tcPr>
          <w:p>
            <w:r><w:t>_____________________________________________</w:t></w:r>
          </w:p>
          <w:p>
            <w:r><w:rPr><w:b/><w:sz w:val="20"/><w:color w:val="264164"/></w:rPr><w:t>POR LA EMPRESA CLIENTE</w:t></w:r>
          </w:p>
          <w:p>
            <w:r><w:rPr><w:sz w:val="18"/><w:color w:val="64748B"/></w:rPr><w:t>Nombre: ___________________________________</w:t></w:r>
          </w:p>
          <w:p>
            <w:r><w:rPr><w:sz w:val="18"/><w:color w:val="64748B"/></w:rPr><w:t>C.C. / Cargo: _______________________________</w:t></w:r>
          </w:p>
        </w:tc>
        <!-- Space Column -->
        <w:tc>
          <w:tcPr><w:tcW w:w="400" w:type="dxa"/></w:tcPr>
          <w:p/>
        </w:tc>
        <!-- M&M Column -->
        <w:tc>
          <w:tcPr><w:tcW w:w="4500" w:type="dxa"/></w:tcPr>
          <w:p>
            <w:r><w:t>_____________________________________________</w:t></w:r>
          </w:p>
          <w:p>
            <w:r><w:rPr><w:b/><w:sz w:val="20"/><w:color w:val="264164"/></w:rPr><w:t>POR M&amp;M TECH HOUSE S.A.S.</w:t></w:r>
          </w:p>
          <w:p>
            <w:r><w:rPr><w:sz w:val="18"/><w:color w:val="64748B"/></w:rPr><w:t>Líder de Ingeniería de Software</w:t></w:r>
          </w:p>
          <w:p>
            <w:r><w:rPr><w:sz w:val="18"/><w:color w:val="64748B"/></w:rPr><w:t>info@mmtechhouse.co  |  +57 301 247 1864</w:t></w:r>
          </w:p>
        </w:tc>
      </w:tr>
    </w:tbl>

    <!-- Page Setup: Margins (approx 2cm) -->
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="720" w:footer="720" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

  zip.addFile('word/document.xml', documentXml);

  return zip.generateBuffer();
}

// Generate the docx file
const docxBuffer = generateDocx();
const docxPath = path.join(__dirname, 'Acta_Sesion_1_Diagnostico_PoC_MM_Tech_House.docx');
const publicDocxPath = path.join(__dirname, 'public', 'Acta_Sesion_1_Diagnostico_PoC_MM_Tech_House.docx');

fs.writeFileSync(docxPath, docxBuffer);
fs.writeFileSync(publicDocxPath, docxBuffer);

console.log('DOCX generado exitosamente:');
console.log(' - ' + docxPath);
console.log(' - ' + publicDocxPath);
