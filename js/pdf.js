// ─────────────────────────────────────────────
// pdf.js — PDF download functionality
// ─────────────────────────────────────────────

function printPDF() {
  // Uses the browser's native print dialog — produces a PDF with
  // real vector text (scherp bij inzoomen, klein bestand).
  // Kies "Save as PDF" / "Opslaan als PDF" in het dialoog.
  window.print();
}

async function generatePDF() {
  const btn = document.getElementById('downloadBtn');
  const originalHTML = btn.innerHTML;
  btn.classList.add('loading');
  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
    </svg>
    Genereren...
  `;

  document.body.classList.add('pdf-rendering');

  // html2pdf.bundle exposes jsPDF and html2canvas on window
  const JsPDFCtor =
    (window.jspdf && window.jspdf.jsPDF) ||
    window.jsPDF ||
    (window.html2pdf && window.html2pdf.jsPDF);
  if (!JsPDFCtor) {
    alert('jsPDF niet gevonden. Controleer je internetverbinding.');
    document.body.classList.remove('pdf-rendering');
    btn.classList.remove('loading');
    btn.innerHTML = originalHTML;
    return;
  }
  const pdf = new JsPDFCtor({
    unit: 'mm',
    format: 'a4',
    orientation: 'portrait',
    compress: true
  });
  const pages = document.querySelectorAll('#pdf-content .page');

  try {
    for (let i = 0; i < pages.length; i++) {
      const canvas = await html2canvas(pages[i], {
        scale: 1.5,
        useCORS: true,
        backgroundColor: '#FAF9F6',
        windowWidth: pages[i].scrollWidth,
        windowHeight: pages[i].scrollHeight
      });
      const imgData = canvas.toDataURL('image/jpeg', 0.72);
      if (i > 0) pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');

      btn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
        </svg>
        Pagina ${i + 1} / ${pages.length}
      `;
    }

    pdf.save('Review_Rapport_ORganized_Agensea_2026.pdf');

    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
      Gedownload!
    `;
  } catch (err) {
    console.error(err);
    alert('Er ging iets mis bij het genereren van de PDF: ' + err.message);
    btn.innerHTML = originalHTML;
  } finally {
    document.body.classList.remove('pdf-rendering');
    btn.classList.remove('loading');
    setTimeout(() => { btn.innerHTML = originalHTML; }, 2500);
  }
}
