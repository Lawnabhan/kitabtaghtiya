import React from 'react';
import { SavedPetition } from '../types';
import { FolderClock, X, Trash2, ArrowLeft, Download, Plus, Search } from 'lucide-react';

interface SavedPetitionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedList: SavedPetition[];
  onLoadSaved: (saved: SavedPetition) => void;
  onDeleteSaved: (id: string) => void;
  onSaveCurrent: () => void;
}

export const SavedPetitionsModal: React.FC<SavedPetitionsModalProps> = ({
  isOpen,
  onClose,
  savedList,
  onLoadSaved,
  onDeleteSaved,
  onSaveCurrent,
}) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  if (!isOpen) return null;

  const filteredList = savedList.filter((item) => {
    const term = searchTerm.toLowerCase();
    return (
      item.title.toLowerCase().includes(term) ||
      item.data.applicantName.toLowerCase().includes(term) ||
      item.data.courtName.toLowerCase().includes(term) ||
      item.data.targetEntity.toLowerCase().includes(term)
    );
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in duration-200">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-800 text-amber-400 flex items-center justify-center border border-slate-700">
              <FolderClock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">أرشيف الاستدعاءات المحفوظة</h2>
              <p className="text-xs text-slate-400">
                إدارة وحفظ مسودات الاستدعاءات القضائية لاسترجاعها وإعادة طباعتها في أي وقت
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

        {/* Modal Toolbar */}
        <div className="p-4 bg-slate-100 border-b border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-auto flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="بحث باسم المستدعي، المحكمة، أو الجهة..."
              className="w-full text-xs pr-9 pl-3 py-2 bg-white border border-slate-300 rounded-lg font-medium"
            />
          </div>

          <button
            onClick={() => {
              onSaveCurrent();
            }}
            className="w-full sm:w-auto px-4 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>حفظ الاستدعاء الحالي</span>
          </button>
        </div>

        {/* Modal Content - List */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3 bg-slate-50/50 flex-1">
          {filteredList.length === 0 ? (
            <div className="text-center py-10 text-slate-500 space-y-2">
              <FolderClock className="w-10 h-10 mx-auto text-slate-300" />
              <p className="text-xs font-semibold">لا توجد استدعاءات محفوظة حالياً.</p>
              <p className="text-[11px] text-slate-400">قم بحفظ استدعائك الحالي بالضغط على زر "حفظ الاستدعاء الحالي".</p>
            </div>
          ) : (
            filteredList.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded-xl border border-slate-200 hover:border-amber-400 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-bold text-slate-900">{item.title}</h3>
                    <span className="text-[10px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full dir-ltr">
                      {item.savedAt}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-600">
                    المستدعي: <span className="font-semibold text-slate-900">{item.data.applicantName || 'بدون اسم'}</span> | المحكمة: <span className="font-semibold text-slate-900">{item.data.courtName}</span>
                  </p>
                  
                  <p className="text-[11px] text-slate-500">
                    الجهة: <span className="font-semibold text-amber-800">{item.data.targetEntity}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100">
                  <button
                    onClick={() => {
                      onLoadSaved(item);
                      onClose();
                    }}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1"
                  >
                    <span>فتح وتعديل</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onDeleteSaved(item.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="حذف المسودة"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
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
