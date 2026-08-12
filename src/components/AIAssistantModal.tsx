import React, { useState } from 'react';
import { PetitionData } from '../types';
import { Sparkles, X, Check, Loader2, ArrowLeft } from 'lucide-react';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: PetitionData;
  onApplyReason: (suggestedText: string) => void;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  data,
  onApplyReason
}) => {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerateSuggestions = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/legal-ai/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courtName: data.courtName,
          caseNumber: data.caseNumber,
          targetEntity: data.targetEntity,
          requestedDoc: data.requestedDoc,
          legalReason: data.legalReason
        })
      });

      const json = await res.json();
      if (res.ok && json.suggestions && Array.isArray(json.suggestions)) {
        setSuggestions(json.suggestions);
      } else {
        setError(json.error || 'تعذر الحصول على صياغات مقترحة. يرجى المحاولة لاحقاً.');
      }
    } catch (err: any) {
      console.error(err);
      setError('حدث خطأ في الاتصال بخدمة الذكاء الاصطناعي.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in duration-200">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-indigo-950 to-slate-900 text-white flex items-center justify-between border-b border-indigo-900">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
              <Sparkles className="w-5 h-5 text-indigo-300" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">المساعد الذكي للصياغة القانونية</h2>
              <p className="text-xs text-indigo-200">
                تحسين وتأطير السبب القانوني والغاية من المشروحات بصياغة القضائية المعتمدة
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800/80 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 bg-slate-50/50">
          
          {/* Context Overview */}
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 text-xs space-y-1.5">
            <span className="font-bold text-indigo-900 block">معطيات الاستدعاء الحالية:</span>
            <div className="grid grid-cols-2 gap-2 text-slate-600 font-medium text-[11px]">
              <div>• المحكمة: <span className="text-slate-900">{data.courtName || 'غير محددة'}</span></div>
              <div>• الجهة: <span className="text-slate-900">{data.targetEntity || 'غير محددة'}</span></div>
              <div className="col-span-2">• المستند: <span className="text-slate-900">{data.requestedDoc || 'غير محدد'}</span></div>
            </div>
          </div>

          {/* Trigger Generate Button */}
          {suggestions.length === 0 && !loading && (
            <div className="text-center py-6 space-y-4">
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                اضغط على الزر أدناه ليقوم الذكاء الاصطناعي بتحليل طلبك وصياغة فقرات قانونية محكمة ورصينة تُبرر للمحكمة الغاية الجوهرية من طلب المشروحات كبينة دفاعية منتجة.
              </p>
              
              <button
                onClick={handleGenerateSuggestions}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition-all inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-indigo-200 animate-pulse" />
                <span>توليد صياغات قانونية محكمة</span>
              </button>
            </div>
          )}

          {/* Loading Indicator */}
          {loading && (
            <div className="text-center py-8 space-y-3">
              <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mx-auto" />
              <p className="text-xs font-semibold text-slate-700">جاري صياغة النص القانوني وفق الأصول القضائية...</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium">
              {error}
            </div>
          )}

          {/* Suggestions List */}
          {suggestions.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-800 flex items-center justify-between">
                <span>الصياغات القانونية المقترحة:</span>
                <button
                  onClick={handleGenerateSuggestions}
                  className="text-[10px] text-indigo-600 hover:underline flex items-center gap-1 font-medium"
                >
                  <Sparkles className="w-3 h-3" />
                  إعادة التوليد
                </button>
              </h3>

              {suggestions.map((sug, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-xl border border-slate-200 hover:border-indigo-400 hover:shadow-md transition-all space-y-3"
                >
                  <p className="text-xs text-slate-800 font-medium leading-relaxed justify-text text-justify">
                    {sug}
                  </p>

                  <div className="flex justify-end pt-2 border-t border-slate-100">
                    <button
                      onClick={() => {
                        onApplyReason(sug);
                        onClose();
                      }}
                      className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 rounded-lg text-xs font-bold transition-all flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5 text-indigo-600" />
                      اعتماد هذا النص في الاستدعاء
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-lg transition-colors"
          >
            إغلاق
          </button>
        </div>

      </div>
    </div>
  );
};
