import React from 'react';
import { PetitionData, LawOfficeHeader } from '../types';
import { 
  Building, 
  User, 
  Briefcase, 
  Hash, 
  Building2, 
  FileCheck2, 
  Scale, 
  Calendar, 
  Sparkles,
  RotateCcw,
  BookOpen,
  Phone,
  Mail,
  MapPin,
  Globe,
  Globe2
} from 'lucide-react';

interface PetitionFormProps {
  data: PetitionData;
  onChange: (field: keyof PetitionData, value: string) => void;
  header: LawOfficeHeader;
  onChangeHeader: (header: LawOfficeHeader) => void;
  onOpenAIAssist: () => void;
  onOpenPresets: () => void;
  onResetForm: () => void;
}

export const PetitionForm: React.FC<PetitionFormProps> = ({
  data,
  onChange,
  header,
  onChangeHeader,
  onOpenAIAssist,
  onOpenPresets,
  onResetForm,
}) => {
  const handleHeaderChange = (field: keyof LawOfficeHeader, value: string) => {
    onChangeHeader({
      ...header,
      [field]: value
    });
    // Sync lawyerName in petition data if officeName changed
    if (field === 'officeName') {
      onChange('lawyerName', value);
    }
  };

  return (
    <div className="no-print bg-slate-900/90 text-slate-100 rounded-2xl border border-amber-500/20 backdrop-blur-md shadow-2xl p-5 sm:p-6 space-y-6">
      
      {/* Form Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-base font-black text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-amber-400" />
            بيانات الاستدعاء والترويسة الرسمية
          </h2>
          <p className="text-xs text-slate-400 mt-0.5 font-medium">
            تنعكس البيانات أدناه فوراً على ترويسة أعلى/أسفل الصفحة والصياغة القانونية.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPresets}
            className="text-xs text-amber-300 bg-amber-950/80 hover:bg-amber-900 border border-amber-500/40 px-2.5 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all shadow-xs"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            قوالب جاهزة
          </button>
          
          <button
            type="button"
            onClick={onResetForm}
            className="text-xs text-slate-400 hover:text-white hover:bg-slate-800 p-1.5 rounded-lg transition-colors border border-slate-800"
            title="إعادة تعيين الحقول"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Section 0: بيانات المحامي والترويسة الثنائية (أعلى التطبيق) */}
      <div className="space-y-4 bg-slate-950/80 p-4 rounded-xl border border-slate-800">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-amber-400" />
            بيانات المحامي والترويسة (أعلى وأسفل الصفحة)
          </h3>

          <div className="flex items-center gap-1 text-[11px] font-extrabold text-amber-300 bg-amber-950/90 px-2.5 py-0.5 rounded-full border border-amber-500/30">
            <span>عربي / English</span>
          </div>
        </div>

        {/* Lawyer Names & Centered Scales of Justice Preview */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center bg-slate-900/90 p-3 rounded-xl border border-slate-800 shadow-2xs">

          {/* Lawyer Name Arabic */}
          <div className="md:col-span-5 space-y-1">
            <label className="block text-[11px] font-bold text-slate-200 flex items-center gap-1">
              <Briefcase className="w-3.5 h-3.5 text-amber-400" />
              اسم المحامي (باللغة العربية):
            </label>
            <input
              type="text"
              value={header.officeName}
              onChange={(e) => handleHeaderChange('officeName', e.target.value)}
              placeholder=""
              className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-bold focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500"
            />
            <span className="text-[10px] text-amber-400/90 font-semibold block">
              💡 إرشاد: ضع اسم المحامي أو مكتب المحاماة كما يظهر برأس الورقة (مثال: المحامي محمد نبهان).
            </span>
          </div>

          {/* Scale of Justice Badge (In Center) */}
          <div className="md:col-span-2 flex flex-col items-center justify-center py-1 border-y md:border-y-0 md:border-x border-slate-800 my-1 md:my-0">
            <div className="w-9 h-9 rounded-full bg-amber-950/80 border border-amber-400/80 flex items-center justify-center text-amber-400 shadow-xs">
              <Scale className="w-5 h-5 text-amber-400" />
            </div>
            <span className="text-[9px] font-extrabold text-amber-400 mt-0.5 uppercase tracking-tight">ميزان العدالة</span>
          </div>

          {/* Lawyer Name English Translation */}
          <div className="md:col-span-5 space-y-1 dir-ltr text-right">
            <label className="block text-[11px] font-bold text-slate-200 flex items-center justify-end gap-1 dir-rtl">
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              اسم المحامي (الترجمة الإنجليزية):
            </label>
            <input
              type="text"
              value={header.officeNameEn || ''}
              onChange={(e) => handleHeaderChange('officeNameEn', e.target.value)}
              placeholder=""
              className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-bold focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500 dir-ltr"
            />
            <span className="text-[10px] text-amber-400/90 font-semibold block dir-rtl text-right">
              💡 إرشاد: ضع الاسم المترجم للجهة الإنجليزية من الترويسة العليا (مثال: Advocate Mohammad Nabhan).
            </span>
          </div>

        </div>

        {/* Lawyer Phone, Email, Address */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          
          {/* Phone */}
          <div>
            <label className="block text-[11px] font-bold text-slate-200 mb-1 flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              رقم الهاتف:
            </label>
            <input
              type="text"
              value={header.phone}
              onChange={(e) => handleHeaderChange('phone', e.target.value)}
              placeholder=""
              className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-bold dir-ltr text-right focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500"
            />
            <span className="text-[10px] text-slate-400 mt-0.5 block font-medium">
              💡 إرشاد: رقم التواصل المباشر المطبوع بأسفل الورقة (مثال: 0790000000).
            </span>
          </div>

          {/* Email */}
          <div>
            <label className="block text-[11px] font-bold text-slate-200 mb-1 flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              البريد الإلكتروني:
            </label>
            <input
              type="email"
              value={header.email}
              onChange={(e) => handleHeaderChange('email', e.target.value)}
              placeholder=""
              className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-bold dir-ltr text-right focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500"
            />
            <span className="text-[10px] text-slate-400 mt-0.5 block font-medium">
              💡 إرشاد: البريد الإلكتروني الرسمي المعتمد للمكتب (مثال: LawNabhan@gmail.com).
            </span>
          </div>

          {/* Address for Bottom Footer */}
          <div>
            <label className="block text-[11px] font-bold text-slate-200 mb-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              عنوان المكتب (للترويسة السفلية):
            </label>
            <input
              type="text"
              value={header.address}
              onChange={(e) => handleHeaderChange('address', e.target.value)}
              placeholder=""
              className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-bold focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500"
            />
            <span className="text-[10px] text-slate-400 mt-0.5 block font-medium">
              💡 إرشاد: المدينة والشارع أو المنطقة الجغرافية لمكتب المحاماة (مثال: عمان - الأردن).
            </span>
          </div>

        </div>
      </div>

      {/* Section 1: بيانات المحكمة والأطراف */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-wider text-amber-400 bg-slate-950/80 px-3 py-1.5 rounded-lg border-r-2 border-amber-500 flex items-center justify-between">
          <span>1. بيانات المحكمة وأطراف الدعوى</span>
          <span className="text-[10px] text-amber-400/80 font-bold">الجهة القضائية والموكل</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* اسم المحكمة */}
          <div>
            <label className="block text-xs font-bold text-slate-200 mb-1 flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-amber-400" />
              اسم المحكمة الموقرة:
            </label>
            <input
              type="text"
              value={data.courtName}
              onChange={(e) => onChange('courtName', e.target.value)}
              placeholder=""
              className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500 transition-all font-bold"
            />
            <span className="text-[10px] text-amber-400/90 font-semibold mt-0.5 block">
              💡 إرشاد: ضع اسم المحكمة المرفوع إليها الاستدعاء (مثال: محكمة بداية حقوق عمان الموقرة / محكمة صلح جزاء عمان).
            </span>
          </div>

          {/* رقم القضية */}
          <div>
            <label className="block text-xs font-bold text-slate-200 mb-1 flex items-center gap-1.5">
              <Hash className="w-3.5 h-3.5 text-amber-400" />
              رقم القضية / الرقم التحقيقي:
            </label>
            <input
              type="text"
              value={data.caseNumber}
              onChange={(e) => onChange('caseNumber', e.target.value)}
              placeholder=""
              className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500 transition-all font-bold dir-ltr text-right"
            />
            <span className="text-[10px] text-amber-400/90 font-semibold mt-0.5 block">
              💡 إرشاد: ضع رقم القضية المنظورة حالياً مع السنة (مثال: 1982 / 2026 أو التحقيقية رقم 154 / 2026 / ن).
            </span>
          </div>

          {/* اسم المستدعي */}
          <div>
            <label className="block text-xs font-bold text-slate-200 mb-1 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-amber-400" />
              اسم المستدعي (الموكل):
            </label>
            <input
              type="text"
              value={data.applicantName}
              onChange={(e) => onChange('applicantName', e.target.value)}
              placeholder=""
              className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500 transition-all font-bold"
            />
            <span className="text-[10px] text-amber-400/90 font-semibold mt-0.5 block">
              💡 إرشاد: ضع الاسم الكامل للشخص أو اسم الشركة المستدعية التي يمثلها المحامي الوكيل (مثال: زياد خالد محمد الشمري).
            </span>
          </div>

          {/* اسم وكيله المحامي */}
          <div>
            <label className="block text-xs font-bold text-slate-200 mb-1 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-amber-400" />
              اسم وكيله المحامي:
            </label>
            <input
              type="text"
              value={data.lawyerName}
              onChange={(e) => onChange('lawyerName', e.target.value)}
              placeholder=""
              className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500 transition-all font-bold"
            />
            <span className="text-[10px] text-amber-400/90 font-semibold mt-0.5 block">
              💡 إرشاد: ضع اسم المحامي الموكل بتقديم هذا الطلب (مثال: المحامي محمد نبهان).
            </span>
          </div>

        </div>
      </div>

      {/* Section 2: الجهة والمشروحات والغاية */}
      <div className="space-y-4 pt-2 border-t border-slate-800">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black uppercase tracking-wider text-amber-400 bg-slate-950/80 px-3 py-1.5 rounded-lg border-r-2 border-amber-500 flex items-center gap-2">
            <Building2 className="w-3.5 h-3.5 text-amber-400" />
            2. الجهة المطلوب التسطير إليها والمشروحات
          </h3>

          <button
            type="button"
            onClick={onOpenAIAssist}
            className="text-xs text-indigo-300 bg-indigo-950/90 hover:bg-indigo-900 border border-indigo-700/60 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            تحسين بالذكاء الاصطناعي
          </button>
        </div>

        <div className="space-y-4">
          
          {/* اسم الجهة المطلوب مشروحات منها */}
          <div>
            <label className="block text-xs font-bold text-slate-200 mb-1">
              اسم الجهة المطلوب التسطير إليها / المشروحات منها:
            </label>
            <input
              type="text"
              value={data.targetEntity}
              onChange={(e) => onChange('targetEntity', e.target.value)}
              placeholder=""
              className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500 transition-all font-bold"
            />
            <p className="text-[10px] text-amber-400/90 font-semibold mt-0.5">
              💡 إرشاد: ضع الدائرة أو المؤسسة الحكومية المطلوب توجيه كتاب المحكمة إليها (مثال: إدارة المعلومات الجنائية الموقرة / دائرة الأراضي والمساحة).
            </p>
          </div>

          {/* اسم الورقة/المستند المطلوب */}
          <div>
            <label className="block text-xs font-bold text-slate-200 mb-1 flex items-center justify-between">
              <span>اسم الورقة/المستند المطلوب بالتفصيل:</span>
              <span className="text-[10px] text-amber-400 font-extrabold">المشروحات اللازمة</span>
            </label>
            <textarea
              rows={2}
              value={data.requestedDoc}
              onChange={(e) => onChange('requestedDoc', e.target.value)}
              placeholder=""
              className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500 transition-all font-bold leading-relaxed"
            />
            <p className="text-[10px] text-amber-400/90 font-semibold mt-0.5">
              💡 إرشاد: اكتب بالتحديد اسم الوثيقة أو القيد أو البيان المطلوب من تلك الجهة (مثال: شهادة عدم محكومية رسمية تفيد بخلو السجل الجرمي للمستدعي).
            </p>
          </div>

          {/* الغاية العامة من المشروحات */}
          <div>
            <label className="block text-xs font-bold text-slate-200 mb-1">
              الغاية العامة لتقديمها بالدعوى (موضوع الطلب):
            </label>
            <input
              type="text"
              value={data.purpose}
              onChange={(e) => onChange('purpose', e.target.value)}
              placeholder=""
              className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500 transition-all font-bold"
            />
            <p className="text-[10px] text-amber-400/90 font-semibold mt-0.5">
              💡 إرشاد: اكتب ملخص السبب المباشر الذي سيظهر في فقرة (الموضوع) بطلب التسطير (مثال: لتقديمها كبينة دفاعية منتجة في القضية ذات الرقم أعلاه).
            </p>
          </div>

          {/* السبب القانوني والغاية المرجوة تفصيلاً */}
          <div>
            <label className="block text-xs font-bold text-slate-200 mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1">
                <FileCheck2 className="w-3.5 h-3.5 text-amber-400" />
                السبب القانوني والغاية المرجوة من المشروحات:
              </span>
              <button
                type="button"
                onClick={onOpenAIAssist}
                className="text-[10px] text-indigo-400 hover:underline flex items-center gap-1 font-bold"
              >
                <Sparkles className="w-3 h-3 text-indigo-400" />
                صياغة قانونية مقترحة
              </button>
            </label>
            <textarea
              rows={3}
              value={data.legalReason}
              onChange={(e) => onChange('legalReason', e.target.value)}
              placeholder=""
              className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500 transition-all font-bold leading-relaxed"
            />
            <p className="text-[10px] text-amber-400/90 font-semibold mt-1">
              💡 إرشاد: ضع التبرير القانوني والغاية الدفاعية أو الإثباتية الجوهرية (مثال: إثبات السيرة الحسنة للمستدعي ونفي صفة الاحتراف أو السوابق الجرمية).
            </p>
          </div>

        </div>
      </div>

      {/* Section 3: التاريخ والرقم الإشاري */}
      <div className="pt-2 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-200 mb-1 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            تاريخ تقديم الاستدعاء:
          </label>
          <input
            type="text"
            value={data.date}
            onChange={(e) => onChange('date', e.target.value)}
            placeholder=""
            className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500 transition-all font-bold"
          />
          <span className="text-[10px] text-amber-400/90 font-semibold mt-0.5 block">
            💡 إرشاد: ضع تاريخ تقديم الاستدعاء وتسديد رسمه لدى قلم المحكمة (مثال: 2026/07/27).
          </span>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-200 mb-1 flex items-center gap-1.5">
            <Hash className="w-3.5 h-3.5 text-amber-400" />
            رقم الإشارة / الصادر المكاتبي (اختياري):
          </label>
          <input
            type="text"
            value={data.referenceNo}
            onChange={(e) => onChange('referenceNo', e.target.value)}
            placeholder=""
            className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 focus:ring-2 focus:ring-amber-500/80 focus:border-amber-500 transition-all font-bold"
          />
          <span className="text-[10px] text-amber-400/90 font-semibold mt-0.5 block">
            💡 إرشاد: الرقم الإشاري أو الصادر الخاص بأرشيف مكتب المحاماة (مثال: ص/142/2026 - يمكن تركه فارغاً).
          </span>
        </div>
      </div>

    </div>
  );
};
