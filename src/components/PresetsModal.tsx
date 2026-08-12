import React from 'react';
import { LEGAL_PRESETS } from '../data/presets';
import { PresetTemplate, PetitionData } from '../types';
import { 
  BookOpen, 
  X, 
  ShieldAlert, 
  Building2, 
  Car, 
  Users, 
  Landmark, 
  FileText, 
  Briefcase, 
  ArrowLeft 
} from 'lucide-react';

interface PresetsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPreset: (presetData: Partial<PetitionData>) => void;
}

export const PresetsModal: React.FC<PresetsModalProps> = ({
  isOpen,
  onClose,
  onSelectPreset
}) => {
  if (!isOpen) return null;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-red-600" />;
      case 'Building2': return <Building2 className="w-5 h-5 text-amber-600" />;
      case 'Car': return <Car className="w-5 h-5 text-blue-600" />;
      case 'Users': return <Users className="w-5 h-5 text-emerald-600" />;
      case 'Landmark': return <Landmark className="w-5 h-5 text-purple-600" />;
      case 'FileText': return <FileText className="w-5 h-5 text-rose-600" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-cyan-600" />;
      default: return <BookOpen className="w-5 h-5 text-amber-600" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in duration-200">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">اختر من القوالب القانونية الجاهزة</h2>
              <p className="text-xs text-slate-400">
                نماذج استدعاءات مجهزة للجهات الرسمية (إدارة المعلومات الجنائية، الأراضي، السير، البنوك)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - Grid of Presets */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LEGAL_PRESETS.map((preset: PresetTemplate) => (
              <div
                key={preset.id}
                onClick={() => {
                  onSelectPreset(preset.data);
                  onClose();
                }}
                className="group bg-white rounded-xl border border-slate-200 p-4 hover:border-amber-500 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                      {preset.category}
                    </span>
                    <div className="p-2 rounded-lg bg-slate-50 group-hover:bg-amber-50 transition-colors">
                      {getIcon(preset.icon)}
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-700 transition-colors mb-1">
                    {preset.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {preset.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-amber-700 group-hover:text-amber-800">
                  <span>تطبيق هذا القالب</span>
                  <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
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
