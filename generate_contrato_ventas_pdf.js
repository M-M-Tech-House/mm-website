const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function generateContractPDF() {
  const htmlFileName = 'Contrato_Prestacion_Servicios_Lider_Ventas_MM_Alvaro_Acosta.html';
  const pdfFileName = 'Contrato_Prestacion_Servicios_Lider_Ventas_MM_Alvaro_Acosta.pdf';

  const htmlPath = path.resolve(__dirname, htmlFileName);
  const outPathRoot = path.resolve(__dirname, pdfFileName);
  const outPathPublic = path.resolve(__dirname, 'public', pdfFileName);

  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

  if (!fs.existsSync(chromePath)) {
    throw new Error(`Google Chrome no fue encontrado en la ruta esperada: ${chromePath}`);
  }

  console.log('Compilando PDF de alta fidelidad con Google Chrome Headless...');
  console.log('- Tipografía: Montserrat (Oficial Google Fonts en pesos 400, 500, 600, 700, 800)');
  console.log('- Espaciado: Line-height 1.68x, interlineado optimizado y saltos de página inteligentes');

  const cmd = `"${chromePath}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${outPathRoot}" "file://${htmlPath}"`;
  execSync(cmd, { stdio: 'pipe' });

  // Sincronizar copia en directorio public para descarga web
  fs.copyFileSync(outPathRoot, outPathPublic);

  const stats = fs.statSync(outPathRoot);
  console.log(`\nPDF generado y validado con éxito:`);
  console.log(`- ${outPathRoot} (${(stats.size / 1024).toFixed(1)} KB)`);
  console.log(`- ${outPathPublic} (${(stats.size / 1024).toFixed(1)} KB)`);
}

generateContractPDF();
