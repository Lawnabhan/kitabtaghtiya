import React, { useState, useEffect } from 'react';
import { PetitionData, LawOfficeHeader, SavedPetition } from './types';
import { Header } from './components/Header';
import { PetitionForm } from './components/PetitionForm';
import { PetitionPreview } from './components/PetitionPreview';
import { PresetsModal } from './components/PresetsModal';
import { OfficeHeaderConfigModal } from './components/OfficeHeaderConfigModal';
import { AIAssistantModal } from './components/AIAssistantModal';
import { SavedPetitionsModal } from './components/SavedPetitionsModal';
import { printPetitionDocument, copyPetitionToClipboard } from './utils/pdfGenerator';
import { downloadPetitionWord } from './utils/wordExporter';
import { LEGAL_PRESETS } from './data/presets';
import { CheckCircle2, FileText, AlertCircle, Sparkles } from 'lucide-react';

const INITIAL_PETITION: PetitionData = {
  courtName: '',
  applicantName: '',
  lawyerName: 'محمد نبهان',
  caseNumber: '',
  targetEntity: '',
  purpose: '',
  requestedDoc: '',
  legalReason: '',
  date: new Date().toISOString().split('T')[0].replace(/-/g, '/'),
  referenceNo: ''
};

const INITIAL_HEADER: LawOfficeHeader = {
  enabled: true,
  officeName: 'المحامي محمد نبهان',
  officeNameEn: 'Advocate Mohammad Nabhan',
  lawyerTitle: 'المحامي والمستشار القانوني',
  lawyerTitleEn: 'Attorney & Legal Consultant',
  phone: '+962 7 9000 0000',
  email: 'LawNabhan@gmail.com',
  address: 'عمان - الشميساني - مجمع قصر العدل',
  barAssociationNo: '19820',
  logoUrl: null,
  showQr: true,
  showStampBox: true,
  accentColor: '#d97706'
};

export default function App() {
  const [data, setData] = useState<PetitionData>(INITIAL_PETITION);
  const [header, setHeader] = useState<LawOfficeHeader>(INITIAL_HEADER);
  const [highlightBlanks, setHighlightBlanks] = useState<boolean>(true);
  
  // Modals state
  const [isPresetsOpen, setIsPresetsOpen] = useState(false);
  const [isAIAssistOpen, setIsAIAssistOpen] = useState(false);
  const [isHeaderConfigOpen, setIsHeaderConfigOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);

  // Saved History List
  const [savedList, setSavedList] = useState<SavedPetition[]>([]);
  
  // Toast state
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Load saved history on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('saved_court_petitions');
      if (stored) {
        setSavedList(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load saved petitions:', e);
    }
  }, []);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleFieldChange = (field: keyof PetitionData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSelectPreset = (presetData: Partial<PetitionData>) => {
    setData((prev) => ({
      ...prev,
      ...presetData
    }));
    showToast('تم تطبيق القالب بنجاح!');
  };

  const handleResetForm = () => {
    setData(INITIAL_PETITION);
    showToast('تمت إعادة الحقول للنموذج الأولي', 'info');
  };

  const handlePrint = () => {
    printPetitionDocument();
  };

  const handleDownloadWord = () => {
    const success = downloadPetitionWord(data, header);
    if (success) {
      showToast('تم تحميل المستند بصيغة وورد (Word) بنجاح!');
    } else {
      showToast('تعذر تحميل الملف بصيغة وورد', 'info');
    }
  };

  const handleCopyText = async () => {
    const rawText = `لدى محكمة ${data.courtName || '[اسم المحكمة]'} الموقرة

المستدعي: ${data.applicantName || '[اسم المستدعي]'}
وكيله المحامي: ${data.lawyerName || '[اسم الوكيل]'}

رقم القضية: ${data.caseNumber || '[رقم القضية]'}

الموضوع: طلب تسطير كتاب إلى ${data.targetEntity || '[الجهة المطلوب مشروحات منها]'} للحصول على مشروحات من قبلهم لتقديمها ${data.purpose || '[الغاية من المشروحات]'} في القضية ذات الرقم أعلاه.

الطلب:
التمس من المحكمة الموقرة تحويل استدعائي هذا إلى (${data.targetEntity || '[اسم الجهة المطلوب مشروحات منها]'}) وذلك للإيعاز لهم بتزويدي بالمشروحات اللازمة وهي (${data.requestedDoc || '[اسم الورقة المطلوبة]'}) لتقديمها كبينة دفاعية منتجة في هذه القضية موضوع استدعائي هذا؛ حيث إن الغاية المرجوة من هذه المشروحات هي ${data.legalReason || '[السبب القانوني للمشروحات / الغاية المرجوة]'}، ملتمساً إجابة طلبي وتزويدي بكتاب التغطية لهذا الاستدعاء.

مع الاحترام والتقدير،،

وكيل المستدعي المحامي ${data.lawyerName || '[اسم المحامي]'}`;

    const ok = await copyPetitionToClipboard(rawText);
    if (ok) {
      setCopied(true);
      showToast('تم نسخ نص الاستدعاء إلى الحافظة!');
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSaveCurrent = () => {
    const newEntry: SavedPetition = {
      id: Date.now().toString(),
      savedAt: new Date().toLocaleDateString('ar-JO', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      title: `${data.applicantName || 'استدعاء'} - ${data.targetEntity || 'جهة رسمية'}`,
      data: { ...data },
      header: { ...header }
    };

    const updated = [newEntry, ...savedList];
    setSavedList(updated);
    try {
      localStorage.setItem('saved_court_petitions', JSON.stringify(updated));
      showToast('تم حفظ الاستدعاء في الأرشيف!');
    } catch (e) {
      console.error('Save error:', e);
    }
  };

  const handleDeleteSaved = (id: string) => {
    const updated = savedList.filter((item) => item.id !== id);
    setSavedList(updated);
    try {
      localStorage.setItem('saved_court_petitions', JSON.stringify(updated));
      showToast('تم حذف المستند من الأرشيف', 'info');
    } catch (e) {
      console.error('Delete error:', e);
    }
  };

  const handleLoadSaved = (saved: SavedPetition) => {
    setData(saved.data);
    if (saved.header) {
      setHeader(saved.header);
    }
    showToast('تم تحميل الاستدعاء المحدد!');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans dir-rtl antialiased flex flex-col relative overflow-x-hidden selection:bg-amber-500 selection:text-slate-950">
      
      {/* High-Tech Ambient Glow Effects */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(30,58,138,0.25),rgba(255,255,255,0))]"></div>
      <div className="fixed top-1/4 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="fixed bottom-10 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Navigation Header */}
      <Header
        onOpenPresets={() => setIsPresetsOpen(true)}
        onOpenAIAssist={() => setIsAIAssistOpen(true)}
        onOpenHeaderConfig={() => setIsHeaderConfigOpen(true)}
        onOpenSaved={() => setIsSavedOpen(true)}
        onPrint={handlePrint}
        onDownloadWord={handleDownloadWord}
        onCopyText={handleCopyText}
        copied={copied}
        highlightBlanks={highlightBlanks}
        onToggleHighlightBlanks={() => setHighlightBlanks(!highlightBlanks)}
      />

      {/* Main Workspace Layout */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left / Form Controls (5 columns on desktop) */}
        <div className="lg:col-span-5 space-y-6">
          <PetitionForm
            data={data}
            onChange={handleFieldChange}
            header={header}
            onChangeHeader={setHeader}
            onOpenAIAssist={() => setIsAIAssistOpen(true)}
            onOpenPresets={() => setIsPresetsOpen(true)}
            onResetForm={handleResetForm}
          />
        </div>

        {/* Right / Live Document Preview (7 columns on desktop) */}
        <div className="lg:col-span-7 flex flex-col items-center justify-start space-y-3 sticky top-20">
          <div className="w-full flex items-center justify-between no-print px-2">
            <span className="text-xs font-bold text-amber-400 flex items-center gap-2 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800 shadow-xs">
              <FileText className="w-4 h-4 text-amber-400" />
              معاينة المستند القضائي الرسمية (ورقة A4)
            </span>
            <span className="text-[11px] text-emerald-400 font-semibold bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800/80 flex items-center gap-1.5 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              تحديث صياغة مباشر
            </span>
          </div>

          <PetitionPreview
            data={data}
            header={header}
            highlightBlanks={highlightBlanks}
          />
        </div>

      </main>

      {/* Dedication Footer */}
      <footer className="no-print relative z-10 bg-slate-950/90 border-t border-amber-500/20 text-slate-300 py-4 px-4 text-center mt-auto shadow-inner backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium">
          <p className="text-amber-400 font-bold flex items-center gap-1.5 text-sm">
            ✨ إهداء من مجموعة فرسان العدالة لكل الزملاء
          </p>
          <p className="text-slate-300 flex items-center gap-2">
            <span>إعداد وتصميم:</span>
            <span className="text-amber-300 font-extrabold bg-slate-900 px-3 py-1 rounded-lg border border-amber-500/30 shadow-md">
              المحاميان محمد نبهان و براءة النسور
            </span>
          </p>
        </div>
      </footer>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-2.5 text-xs font-bold animate-in slide-in-from-bottom-5 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Modals */}
      <PresetsModal
        isOpen={isPresetsOpen}
        onClose={() => setIsPresetsOpen(false)}
        onSelectPreset={handleSelectPreset}
      />

      <OfficeHeaderConfigModal
        isOpen={isHeaderConfigOpen}
        onClose={() => setIsHeaderConfigOpen(false)}
        header={header}
        onChangeHeader={setHeader}
      />

      <AIAssistantModal
        isOpen={isAIAssistOpen}
        onClose={() => setIsAIAssistOpen(false)}
        data={data}
        onApplyReason={(text) => handleFieldChange('legalReason', text)}
      />

      <SavedPetitionsModal
        isOpen={isSavedOpen}
        onClose={() => setIsSavedOpen(false)}
        savedList={savedList}
        onLoadSaved={handleLoadSaved}
        onDeleteSaved={handleDeleteSaved}
        onSaveCurrent={handleSaveCurrent}
      />

    </div>
  );
}
