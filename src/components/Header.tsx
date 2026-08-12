import React from 'react';
import { 
  FileText, 
  Printer, 
  Download, 
  Sparkles, 
  BookOpen, 
  Settings, 
  FolderClock, 
  Copy,
  Check,
  Eye,
  EyeOff,
  Scale,
  Crown,
  ShieldCheck
} from 'lucide-react';

interface HeaderProps {
  onOpenPresets: () => void;
  onOpenAIAssist: () => void;
  onOpenHeaderConfig: () => void;
  onOpenSaved: () => void;
  onPrint: () => void;
  onDownloadWord: () => void;
  onDownloadPDF?: () => void;
  onCopyText: () => void;
  copied: boolean;
  highlightBlanks: boolean;
  onToggleHighlightBlanks: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenPresets,
  onOpenAIAssist,
  onOpenHeaderConfig,
  onOpenSaved,
  onPrint,
  onDownloadWord,
  onCopyText,
  copied,
  highlightBlanks,
  onToggleHighlightBlanks
}) => {
  return (
    <header className="no-print bg-slate-950 border-b border-amber-500/20 text-slate-100 sticky top-0 z-40 shadow-2xl backdrop-blur-md bg-opacity-95">
      {/* Top Royal Sheen Line */}
      <div className="h-1 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Logo & Application Title with Jordanian Royal Legal Emblem */}
          <div className="flex items-center gap-3.5 w-full lg:w-auto justify-between lg:justify-start">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-500/20 border border-amber-300/40">
                  <Scale className="w-6 h-6 text-slate-950" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-slate-950 border border-amber-400 flex items-center justify-center text-amber-400">
                  <Crown className="w-2.5 h-2.5" />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base sm:text-lg font-black text-white tracking-tight leading-tight">
                    تحويل استدعاءات وطلب كتب تغطية من المحكمة بطريقة سهلة
                  </h1>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold text-amber-300 bg-amber-950/80 border border-amber-500/40 px-2 py-0.5 rounded-full shadow-xs">
                    <ShieldCheck className="w-3 h-3 text-amber-400" />
                    المملكة الأردنية الهاشمية
                  </span>
                </div>

                <p className="text-xs text-amber-400/90 font-semibold flex items-center gap-1.5 mt-0.5">
                  <span className="text-amber-300 font-bold">✨ إهداء من مجموعة فرسان العدالة لكل الزملاء</span>
                  <span className="hidden md:inline text-slate-600">|</span>
                  <span className="text-slate-300 font-medium hidden md:inline">إعداد وتصميم المحاميان محمد نبهان وبراءة النسور</span>
                </p>
              </div>
            </div>

            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={onOpenSaved}
                className="p-2 text-slate-300 hover:text-amber-400 bg-slate-900 rounded-lg border border-slate-800"
                title="الأرشيف والمحفوظات"
              >
                <FolderClock className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Action Navigation Bar */}
          <div className="flex items-center flex-wrap gap-2 w-full lg:w-auto justify-center lg:justify-end">
            
            {/* Presets Button */}
            <button
              onClick={onOpenPresets}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-amber-500/40 flex items-center gap-1.5 transition-all shadow-sm group"
              title="اختيار من القوالب الجاهزة حسب الجهة المطلوب المشروحات منها"
            >
              <BookOpen className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">القوالب الجاهزة</span>
              <span className="sm:hidden">القوالب</span>
            </button>

            {/* AI Assistant Button */}
            <button
              onClick={onOpenAIAssist}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-950/90 hover:bg-indigo-900/90 text-indigo-200 border border-indigo-700/60 flex items-center gap-1.5 transition-all shadow-sm group"
              title="مساعد الذكاء الاصطناعي لتحسين الصياغة القانونية"
            >
              <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse group-hover:scale-110 transition-transform" />
              <span>مساعد الصياغة</span>
            </button>

            {/* Header / Office Config Button */}
            <button
              onClick={onOpenHeaderConfig}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 flex items-center gap-1.5 transition-all shadow-sm"
              title="إعداد ترويسة وشعار مكتب المحاماة"
            >
              <Settings className="w-4 h-4 text-slate-400" />
              <span className="hidden sm:inline">إعداد الترويسة</span>
            </button>

            {/* Saved Petitions Archive Button */}
            <button
              onClick={onOpenSaved}
              className="hidden lg:flex px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 items-center gap-1.5 transition-all shadow-sm"
              title="الاستدعاءات المحفوظة والأرشيف"
            >
              <FolderClock className="w-4 h-4 text-slate-400" />
              <span>المحفوظات</span>
            </button>

            <div className="h-5 w-px bg-slate-800 mx-1 hidden sm:block"></div>

            {/* Blank Highlighter Toggle */}
            <button
              onClick={onToggleHighlightBlanks}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all flex items-center gap-1.5 ${
                highlightBlanks
                  ? 'bg-amber-950/80 text-amber-300 border-amber-600/80 shadow-xs'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
              title="تمييز الفراغات والنصوص المستبدلة في المعاينة"
            >
              {highlightBlanks ? <Eye className="w-3.5 h-3.5 text-amber-400" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span className="hidden md:inline">تمييز الفراغات</span>
            </button>

            {/* Copy Text Button */}
            <button
              onClick={onCopyText}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 flex items-center gap-1.5 transition-all"
              title="نسخ نص الاستدعاء كمتن نصي"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden lg:inline">{copied ? 'تم النسخ' : 'نسخ النص'}</span>
            </button>

            {/* Direct Print Button */}
            <button
              onClick={onPrint}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-800 hover:bg-emerald-700 text-white flex items-center gap-1.5 transition-all shadow-md shadow-emerald-950/50 border border-emerald-600/40"
              title="طباعة مباشرة عبر طباعة المتصفح (A4)"
            >
              <Printer className="w-4 h-4" />
              <span>طباعة</span>
            </button>

            {/* Word Export Download Button (Prominent & Glowing) */}
            <button
              onClick={onDownloadWord}
              className="px-4 py-1.5 rounded-lg text-xs font-extrabold bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 hover:from-blue-600 hover:to-indigo-500 text-white flex items-center gap-2 transition-all shadow-lg shadow-blue-950/60 border border-blue-400/30 transform hover:-translate-y-0.5 active:translate-y-0"
              title="تحميل الاستدعاء بصيغة ملف وورد قابلة للتعديل (.doc / Word)"
            >
              <Download className="w-4 h-4 text-amber-300" />
              <span>تحميل وورد (Word)</span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
