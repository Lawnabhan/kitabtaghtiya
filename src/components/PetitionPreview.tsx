import React from 'react';
import { PetitionData, LawOfficeHeader } from '../types';
import { Scale, QrCode, MapPin, Mail, Phone } from 'lucide-react';

interface PetitionPreviewProps {
  data: PetitionData;
  header: LawOfficeHeader;
  highlightBlanks: boolean;
}

export const PetitionPreview: React.FC<PetitionPreviewProps> = ({
  data,
  header,
  highlightBlanks
}) => {
  // Helper to wrap blanks if highlightBlanks is on
  const renderBlank = (val: string, fallback: string) => {
    const text = val && val.trim() !== '' ? val : fallback;
    const isFallback = !val || val.trim() === '';

    if (highlightBlanks) {
      return (
        <span
          className={`px-1.5 py-0.5 rounded transition-all font-semibold ${
            isFallback
              ? 'bg-red-100 text-red-700 border border-red-300 underline font-bold'
              : 'bg-amber-100/90 text-amber-900 border-b-2 border-amber-500'
          }`}
        >
          {text}
        </span>
      );
    }

    return <span className="font-bold text-slate-900">{text}</span>;
  };

  return (
    <div className="w-full flex justify-center py-2 px-1">
      {/* High-Tech Royal Legal Terminal Frame */}
      <div className="w-full max-w-[220mm] bg-slate-950/90 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-amber-500/20 shadow-2xl relative overflow-hidden">
        
        {/* Top Decorative Metallic Bar */}
        <div className="w-full h-1 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600 mb-4 rounded-full"></div>

        {/* A4 Sheet Paper Container */}
        <div
          id="petition-document"
          className="print-sheet bg-white text-black shadow-2xl rounded-sm border border-slate-300/80 w-full max-w-[210mm] min-h-[297mm] p-[16mm] sm:p-[18mm] relative flex flex-col justify-between dir-rtl transition-all mx-auto"
          style={{
            fontFamily: "'Tajawal', 'Cairo', system-ui, -apple-system, sans-serif",
            boxSizing: 'border-box',
            backgroundColor: '#ffffff',
            color: '#000000',
            lineHeight: '1.8'
          }}
        >
        <div>
          {/* 1. Law Office Letterhead (ترويسة مكتب المحاماة الثنائية) if enabled */}
          {header.enabled && (
            <div className="border-b-2 border-black pb-3 mb-6">
              
              {/* Bilingual Header Grid */}
              <div className="grid grid-cols-12 items-center gap-2">
                
                {/* Right Side: Arabic Lawyer Info (5 cols) */}
                <div className="col-span-5 text-right space-y-1">
                  <h2 className="text-lg sm:text-xl font-black tracking-tight text-black leading-tight">
                    {header.officeName || 'المحامي محمد نبهان'}
                  </h2>
                  <p className="text-xs font-extrabold text-amber-900">
                    {header.lawyerTitle || 'المحامي والمستشار القانوني'}
                  </p>
                  {header.barAssociationNo && (
                    <p className="text-[11px] text-slate-800 font-sans font-medium">
                      نقابة المحامين: <span className="font-bold text-black">{header.barAssociationNo}</span>
                    </p>
                  )}
                </div>

                {/* Center: Scales of Justice Badge (ميزان العدالة بالمنتصف) (2 cols) */}
                <div className="col-span-2 flex flex-col items-center justify-center">
                  {header.logoUrl ? (
                    <img
                      src={header.logoUrl}
                      alt="شعار المكتب"
                      className="w-12 h-12 object-contain"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full border-2 border-black bg-white flex items-center justify-center text-black shadow-xs">
                      <Scale className="w-6 h-6 text-black" />
                    </div>
                  )}
                  <span className="text-[8px] font-extrabold text-black tracking-wider mt-1 uppercase font-sans">JUSTICE</span>
                </div>

                {/* Left Side: English Lawyer Info (5 cols) */}
                <div className="col-span-5 text-left space-y-1 font-sans dir-ltr">
                  <h2 className="text-xs sm:text-sm font-bold text-black tracking-tight leading-tight">
                    {header.officeNameEn || 'Advocate Mohammad Nabhan'}
                  </h2>
                  <p className="text-[10px] font-bold text-amber-900 uppercase tracking-wider">
                    {header.lawyerTitleEn || 'Attorney & Legal Consultant'}
                  </p>
                  <p className="text-[10px] text-slate-800 font-medium">
                    {header.phone || '+962 7 9000 0000'}
                  </p>
                </div>

              </div>

              {/* Decorative Header Divider Bar */}
              <div className="w-full h-0.5 bg-black mt-3"></div>
            </div>
          )}

          {/* If header disabled, show simple date line */}
          {!header.enabled && (
            <div className="flex justify-between items-center text-xs text-black border-b-2 border-black pb-2 mb-6 font-sans">
              <div>التاريخ: <span className="font-bold text-black">{data.date || '2026/07/27'}</span></div>
              {data.referenceNo && (
                <div>رقم المرجع: <span className="font-bold text-black">{data.referenceNo}</span></div>
              )}
            </div>
          )}

          {/* Date and Ref bar below header */}
          {header.enabled && (
            <div className="flex justify-between items-center text-xs text-black mb-6 font-sans border-b border-slate-300 pb-1">
              <div>التاريخ: <span className="font-bold text-black">{data.date || '2026/07/27'}</span></div>
              {data.referenceNo && (
                <div>المرجع المكاتبي: <span className="font-bold text-black">{data.referenceNo}</span></div>
              )}
            </div>
          )}

          {/* 2. Court Name - Full Line Centered */}
          <div className="text-center mb-8 py-2 border-b-2 border-black/80">
            <h1 className="text-xl md:text-2xl font-black text-black tracking-normal leading-relaxed">
              لدى محكمة {renderBlank(data.courtName, '[ضع اسم المحكمة هنا - مثال: محكمة بداية حقوق عمان]')} الموقرة
            </h1>
          </div>

          {/* 3. Case & Party Details - Individual Full Lines */}
          <div className="space-y-3 mb-8 text-base md:text-lg text-black font-semibold bg-slate-50/50 p-4 rounded-md border border-slate-300">
            {/* Line 1: المستدعي */}
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
              <span className="font-black text-black min-w-[130px] shrink-0 text-amber-950">المستدعي:</span>
              <span className="text-black font-bold">
                {renderBlank(data.applicantName, '[ضع اسم المستدعي كاملاً - مثال: زياد خالد الشمري]')}
              </span>
            </div>

            {/* Line 2: وكيله المحامي */}
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
              <span className="font-black text-black min-w-[130px] shrink-0 text-amber-950">وكيله المحامي:</span>
              <span className="text-black font-bold">
                {renderBlank(data.lawyerName, '[ضع اسم المحامي الوكيل - مثال: المحامي محمد نبهان]')}
              </span>
            </div>

            {/* Line 3: رقم القضية */}
            <div className="flex items-center gap-2">
              <span className="font-black text-black min-w-[130px] shrink-0 text-amber-950">رقم القضية:</span>
              <span className="text-black font-bold dir-ltr text-right">
                {renderBlank(data.caseNumber, '[ضع رقم القضية وسنتها - مثال: 1982 / 2026]')}
              </span>
            </div>
          </div>

          {/* 4. Subject Line Paragraph (الموضوع) */}
          <div className="mb-8 bg-white border-r-4 border-black border border-slate-300 p-4 rounded-l-md shadow-xs">
            <p className="text-base md:text-lg font-bold text-black leading-relaxed">
              <span className="text-black font-black underline ml-1 text-lg">الموضوع:</span>
              طلب تسطير كتاب إلى {renderBlank(data.targetEntity, '[ضع اسم الجهة المطلوب كتاب التغطية إليها - مثال: إدارة المعلومات الجنائية]')} للحصول على {renderBlank(data.requestedDoc, '[ضع المستند/المشروحات المطلوبة - مثال: شهادة عدم محكومية]')} لتقديمها {renderBlank(data.purpose, '[ضع الغاية من المشروحات - مثال: كبينة دفاعية منتجة]')} في القضية ذات الرقم أعلاه.
            </p>
          </div>

          {/* 5. Request Body Text Paragraph (الطلب) */}
          <div className="space-y-3 text-base md:text-lg text-black text-justify font-normal leading-loose mb-10">
            <h2 className="text-lg font-black text-black border-b-2 border-black pb-1 mb-3 inline-block">
              الطلب:
            </h2>

            <p className="indent-8 leading-loose text-base md:text-lg text-slate-950">
              التمس من المحكمة الموقرة التكرم بالتوجيه لتسطير كتاب رسمي موجه إلى ({renderBlank(data.targetEntity, '[ضع اسم الجهة المطلوب كتاب التغطية إليها - مثال: إدارة المعلومات الجنائية]')}) للإيعاز لهم بتزويد وكيل المستدعي بـ ({renderBlank(data.requestedDoc, '[ضع المستند/المشروحات المطلوبة - مثال: شهادة عدم محكومية]')}) لتقديمها كبينة دفاعية منتجة ومؤثرة في هذه القضية؛ حيث إن الغاية والسبب القانوني المبرر من هذا الطلب هو ({renderBlank(data.legalReason, '[ضع السبب والغاية القانونية المرجوة - مثال: إثبات السيرة الحسنة ونفي القيود الجرمية]')})، ملتمساً إجابة الطلب وتزويدي بكتاب التغطية اللازم، مع فائق الاحترام.
            </p>
          </div>

          {/* 6. Closing Courtesy - Centered Line */}
          <div className="my-8 text-center">
            <p className="text-lg md:text-xl font-black text-black tracking-wide">
              واقبلوا فائق الاحترام والتقدير،،
            </p>
          </div>

          {/* 7. Lawyer Signature Box - Bottom Left Aligned */}
          <div className="flex justify-between items-end mt-10 mb-4">
            {/* Stamp & Verification QR Box (Right Side) */}
            <div className="flex items-center gap-3">
              {header.showStampBox && (
                <div className="w-24 h-16 border-2 border-dashed border-black rounded-md flex flex-col items-center justify-center text-[9px] text-black font-bold p-1 text-center font-sans bg-white">
                  <span>موضع الختم الرسمي</span>
                  <span className="text-[8px] text-slate-700">ختم المحامي</span>
                </div>
              )}

              {header.showQr && (
                <div className="flex flex-col items-center justify-center text-[9px] text-black font-sans">
                  <div className="p-1 bg-white border border-black rounded-md">
                    <QrCode className="w-8 h-8 text-black" />
                  </div>
                  <span className="mt-0.5 text-[8px] text-black font-bold">رمز التحقق</span>
                </div>
              )}
            </div>

            {/* Lawyer Signature Block (Left Side) */}
            <div className="text-left space-y-1.5 font-sans dir-rtl min-w-[200px]">
              <p className="text-sm font-bold text-black">
                وكيل المستدعي المحامي:
              </p>
              <p className="text-base font-black text-black pr-2">
                {renderBlank(data.lawyerName, '[اسم المحامي الوكيل]')}
              </p>
              <div className="h-8 border-b-2 border-dotted border-black min-w-[160px] my-1"></div>
              <p className="text-xs text-slate-800 font-semibold">التوقيع: ................................</p>
            </div>
          </div>

        </div>

        {/* 7. Bottom Letterhead Footer (الترويسة السفلية) */}
        <div className="mt-8 pt-3 border-t-2 border-black font-sans">
          
          {/* Lawyer Info Footer Contacts Bar */}
          <div className="bg-white border border-black rounded-md p-2.5 mb-3 flex flex-wrap items-center justify-between text-xs text-black gap-2">
            
            {/* Address */}
            <div className="flex items-center gap-1.5 font-bold">
              <MapPin className="w-3.5 h-3.5 text-black shrink-0" />
              <span className="text-slate-700">العنوان:</span>
              <span className="text-black">{header.address || 'عمان - الأردن'}</span>
            </div>

            {/* Email */}
            <div className="flex items-center gap-1.5 font-bold dir-ltr">
              <Mail className="w-3.5 h-3.5 text-black shrink-0" />
              <span className="text-slate-700">Email:</span>
              <span className="text-black">{header.email || 'LawNabhan@gmail.com'}</span>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-1.5 font-bold dir-ltr">
              <Phone className="w-3.5 h-3.5 text-black shrink-0" />
              <span className="text-slate-700">Tel:</span>
              <span className="text-black">{header.phone || '+962 7 9000 0000'}</span>
            </div>

          </div>

          {/* Footer note line */}
          <div className="mt-2 pt-1 border-t border-slate-300 flex items-center justify-between text-[9px] text-black font-sans font-medium">
            <span>استدعاء قضائي - طلب تسطير كتاب مشروحات</span>
            <span>صفحة 1 من 1</span>
          </div>

        </div>

      </div>
    </div>
  </div>
  );
};
