import { PetitionData, LawOfficeHeader } from '../types';

/**
 * Generates an editable Microsoft Word document (.doc) with complete RTL Arabic layout,
 * office header, petition details, signature block, and custom styling.
 */
export const downloadPetitionWord = (data: PetitionData, header: LawOfficeHeader): boolean => {
  try {
    const officeName = header.enabled && header.officeName ? header.officeName : 'مكتب المحاماة';
    const officeNameEn = header.enabled && header.officeNameEn ? header.officeNameEn : '';
    const lawyerTitle = header.enabled && header.lawyerTitle ? header.lawyerTitle : 'المحامي والمستشار القانوني';
    const lawyerTitleEn = header.enabled && header.lawyerTitleEn ? header.lawyerTitleEn : '';
    const phone = header.enabled && header.phone ? header.phone : '';
    const email = header.enabled && header.email ? header.email : '';
    const address = header.enabled && header.address ? header.address : '';

    const courtName = data.courtName || '...........................................';
    const applicantName = data.applicantName || '...........................................';
    const lawyerName = data.lawyerName || '...........................................';
    const caseNumber = data.caseNumber || '...........................................';
    const targetEntity = data.targetEntity || '...........................................';
    const requestedDoc = data.requestedDoc || '...........................................';
    const purpose = data.purpose || '...........................................';
    const legalReason = data.legalReason || '...........................................';
    const date = data.date || new Date().toLocaleDateString('ar-JO');

    const htmlContent = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8">
<title>استدعاء محكمة - ${applicantName}</title>
<!--[if gte mso 9]>
<xml>
 <w:WordDocument>
  <w:View>Print</w:View>
  <w:Zoom>100</w:Zoom>
  <w:DoNotOptimizeForBrowser/>
 </w:WordDocument>
</xml>
<![endif]-->
<style>
  @page Section1 {
    size: 210mm 297mm;
    margin: 15mm 18mm 15mm 18mm;
    mso-header-margin: 25pt;
    mso-footer-margin: 25pt;
    mso-paper-source: 0;
  }
  div.Section1 { page: Section1; }
  
  body {
    font-family: 'Traditional Arabic', 'Amiri', 'Segoe UI', Tahoma, Arial, sans-serif;
    direction: rtl;
    text-align: right;
    font-size: 18pt;
    line-height: 1.8;
    color: #000000;
    background-color: #ffffff;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 12px;
  }

  .header-table {
    width: 100%;
    border-bottom: 2.5pt solid #1e3a8a;
    padding-bottom: 8px;
    margin-bottom: 18px;
  }

  .header-left {
    text-align: left;
    direction: ltr;
    font-family: 'Segoe UI', 'Arial', sans-serif;
  }

  .header-right {
    text-align: right;
    direction: rtl;
  }

  .office-title {
    font-size: 20pt;
    font-weight: bold;
    color: #0f172a;
  }

  .office-sub {
    font-size: 13.5pt;
    color: #b45309;
    font-weight: bold;
  }

  .court-heading {
    text-align: center;
    font-size: 22pt;
    font-weight: bold;
    margin-top: 15px;
    margin-bottom: 20px;
    padding: 6px 0;
    border-bottom: 2pt solid #000000;
  }

  .info-table {
    width: 100%;
    margin-bottom: 18px;
  }

  .info-table td {
    padding: 5px 4px;
    vertical-align: top;
    font-size: 18pt;
  }

  .info-label {
    font-weight: bold;
    color: #000000;
    width: 155px;
    white-space: nowrap;
  }

  .subject-box {
    border-right: 5pt solid #1e3a8a;
    border-top: 1pt solid #cbd5e1;
    border-bottom: 1pt solid #cbd5e1;
    border-left: 1pt solid #cbd5e1;
    background-color: #f8fafc;
    padding: 12px 16px;
    margin-top: 15px;
    margin-bottom: 20px;
    font-size: 18pt;
    line-height: 1.8;
  }

  .section-title {
    font-size: 20pt;
    font-weight: bold;
    margin-top: 18px;
    margin-bottom: 10px;
    text-decoration: underline;
  }

  .request-paragraph {
    font-size: 18pt;
    line-height: 1.9;
    text-align: justify;
    text-justify: inter-word;
    margin-bottom: 20px;
  }

  .closing-text {
    text-align: center;
    font-size: 20pt;
    font-weight: bold;
    margin-top: 25px;
    margin-bottom: 25px;
  }

  .signature-table {
    width: 100%;
    margin-top: 25px;
    margin-bottom: 15px;
  }

  .footer-line {
    border-top: 1pt solid #cbd5e1;
    margin-top: 25px;
    padding-top: 8px;
    font-size: 12pt;
    color: #334155;
    text-align: center;
  }
</style>
</head>
<body>
<div class="Section1" dir="rtl">

  ${
    header.enabled
      ? `
  <!-- Header Table -->
  <table class="header-table">
    <tr>
      <td class="header-right" style="width: 50%;">
        <div class="office-title">${officeName}</div>
        <div class="office-sub">${lawyerTitle}</div>
      </td>
      <td class="header-left" style="width: 50%;">
        <div class="office-title" style="font-size: 13pt;">${officeNameEn}</div>
        <div class="office-sub" style="font-size: 10pt;">${lawyerTitleEn}</div>
      </td>
    </tr>
  </table>
  `
      : ''
  }

  <!-- Court Heading -->
  <div class="court-heading">
    لدى محكمة ${courtName} الموقرة
  </div>

  <!-- Info Block -->
  <table class="info-table">
    <tr>
      <td class="info-label">المستدعي:</td>
      <td style="font-weight: bold;">${applicantName}</td>
    </tr>
    <tr>
      <td class="info-label">وكيله المحامي:</td>
      <td style="font-weight: bold;">${lawyerName}</td>
    </tr>
    <tr>
      <td class="info-label">رقم القضية:</td>
      <td style="font-weight: bold; direction: ltr; text-align: right;">${caseNumber}</td>
    </tr>
  </table>

  <!-- Subject Box -->
  <div class="subject-box">
    <strong>الموضوع:</strong> طلب تسطير كتاب إلى (${targetEntity}) للحصول على (${requestedDoc}) لتقديمها (${purpose}) في القضية ذات الرقم أعلاه.
  </div>

  <!-- Section Title -->
  <div class="section-title">
    الـطـلـب:
  </div>

  <!-- Request Body Paragraph -->
  <div class="request-paragraph">
    التمس من المحكمة الموقرة التكرم بالتوجيه لتسطير كتاب رسمي موجه إلى (<strong>${targetEntity}</strong>) للإيعاز لهم بتزويد وكيل المستدعي بـ (<strong>${requestedDoc}</strong>) لتقديمها كبينة دفاعية منتجة ومؤثرة في هذه القضية؛ حيث إن الغاية والسبب القانوني المبرر من هذا الطلب هو (<strong>${legalReason}</strong>)، ملتمساً إجابة الطلب وتزويدي بكتاب التغطية اللازم، مع فائق الاحترام.
  </div>

  <!-- Closing -->
  <div class="closing-text">
    واقبلوا فائق الاحترام والتقدير،،
  </div>

  <!-- Date & Signature Table -->
  <table class="signature-table">
    <tr>
      <td style="width: 40%; vertical-align: top; text-align: right; font-size: 16pt;">
        <strong>التاريخ:</strong> ${date}
      </td>
      <td style="width: 60%; vertical-align: top; text-align: left; font-size: 17pt;">
        <strong>وكيل المستدعي المحامي:</strong> ${lawyerName}<br><br>
        <strong>التوقيع والختم:</strong> .............................
      </td>
    </tr>
  </table>

  ${
    header.enabled
      ? `
  <!-- Footer Info -->
  <div class="footer-line">
    ${address ? `العنوان: ${address} | ` : ''}
    ${phone ? `الهاتف: ${phone} | ` : ''}
    ${email ? `البريد الإلكتروني: ${email}` : ''}
  </div>
  `
      : ''
  }

</div>
</body>
</html>`;

    const blob = new Blob(['\ufeff' + htmlContent], {
      type: 'application/msword;charset=utf-8'
    });

    const cleanApplicant = (data.applicantName || 'مقدم_الطلب').replace(/[^\w\u0600-\u06FF]+/g, '_');
    const filename = `استدعاء_محكمة_${cleanApplicant}.doc`;

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    return true;
  } catch (error) {
    console.error('Error downloading Word file:', error);
    return false;
  }
};
