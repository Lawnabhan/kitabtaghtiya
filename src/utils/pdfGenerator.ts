import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

/**
 * Direct print function using native browser printing with printable clean styles.
 */
export const printPetitionDocument = () => {
  window.print();
};

/**
 * Generates an A4 PDF from the rendered petition document element.
 */
export const downloadPetitionPDF = async (
  elementId: string,
  filename: string = 'استدعاء_محكمة.pdf'
): Promise<boolean> => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id ${elementId} not found.`);
    return false;
  }

  const sanitizeCssString = (str: string) => {
    return str
      .replace(/oklab\s*\([^)]*\)/gi, '#000000')
      .replace(/oklch\s*\([^)]*\)/gi, '#000000')
      .replace(/lab\s*\([^)]*\)/gi, '#000000')
      .replace(/lch\s*\([^)]*\)/gi, '#000000');
  };

  const originalStyleTexts = new Map<HTMLStyleElement, string>();
  const originalInlineStyles = new Map<Element, string>();

  try {
    // 1. Temporarily sanitize all <style> elements in main document before html2canvas parses document.styleSheets
    const styleEls = Array.from(document.querySelectorAll('style'));
    styleEls.forEach((styleTag) => {
      if (
        styleTag.textContent &&
        (styleTag.textContent.includes('oklab') ||
          styleTag.textContent.includes('oklch') ||
          styleTag.textContent.includes('lab(') ||
          styleTag.textContent.includes('lch('))
      ) {
        originalStyleTexts.set(styleTag, styleTag.textContent);
        styleTag.textContent = sanitizeCssString(styleTag.textContent);
      }
    });

    // 2. Temporarily sanitize any inline element styles containing oklab / oklch
    const allEls = Array.from(document.querySelectorAll('*'));
    allEls.forEach((el) => {
      const inlineStyle = el.getAttribute('style');
      if (
        inlineStyle &&
        (inlineStyle.includes('oklab') ||
          inlineStyle.includes('oklch') ||
          inlineStyle.includes('lab(') ||
          inlineStyle.includes('lch('))
      ) {
        originalInlineStyles.set(el, inlineStyle);
        el.setAttribute('style', sanitizeCssString(inlineStyle));
      }
    });

    // 3. Render element using html2canvas with optimal settings
    const canvas = await html2canvas(element, {
      scale: 2, // High DPI rendering for crisp Arabic text without exceeding memory limits
      useCORS: true,
      allowTaint: false, // Prevent canvas taints that break canvas.toDataURL()
      backgroundColor: '#ffffff',
      logging: false,
      scrollX: 0,
      scrollY: 0,
      onclone: (clonedDoc) => {
        const clonedEl = clonedDoc.getElementById(elementId);
        if (clonedEl) {
          clonedEl.style.boxShadow = 'none';
          clonedEl.style.transform = 'none';
          clonedEl.style.margin = '0';
          clonedEl.style.width = '210mm';
          clonedEl.style.backgroundColor = '#ffffff';
          clonedEl.style.color = '#000000';
        }
      },
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.95);

    // Standard A4 dimensions in mm (210 x 297)
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pdfWidth = pdf.internal.pageSize.getWidth(); // 210
    const pdfHeight = pdf.internal.pageSize.getHeight(); // 297

    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    if (imgHeight <= pdfHeight) {
      pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);
    } else {
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft >= 5) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }
    }

    pdf.save(filename);
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    return false;
  } finally {
    // 4. Restore original style contents and inline styles in main document
    originalStyleTexts.forEach((originalText, styleTag) => {
      styleTag.textContent = originalText;
    });
    originalInlineStyles.forEach((originalStyle, el) => {
      el.setAttribute('style', originalStyle);
    });
  }
};

/**
 * Copy clean petition text to clipboard
 */
export const copyPetitionToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy text:', err);
    return false;
  }
};

