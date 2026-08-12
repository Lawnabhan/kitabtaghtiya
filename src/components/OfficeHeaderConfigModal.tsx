import React from 'react';
import { LawOfficeHeader } from '../types';
import { Settings, X, Scale, Upload, Check } from 'lucide-react';

interface OfficeHeaderConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  header: LawOfficeHeader;
  onChangeHeader: (updated: LawOfficeHeader) => void;
}

export const OfficeHeaderConfigModal: React.FC<OfficeHeaderConfigModalProps> = ({
  isOpen,
  onClose,
  header,
  onChangeHeader
}) => {
  if (!isOpen) return null;

  const handleFieldChange = (field: keyof LawOfficeHeader, value: any) => {
    onChangeHeader({
      ...header,
      [field]: value
    });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleFieldChange('logoUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in duration-200">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-800 text-amber-400 flex items-center justify-center border border-slate-700">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">إعداد ترويسة مكتب المحاماة (الهيدر الرسمية)</h2>
              <p className="text-xs text-slate-400">
                تحديد شعار وبيانات المكتب لتظهر أعلى الاستدعاء مع خيارات الختم والبار كود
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

        {/* Modal Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 bg-slate-50/50">
          
          {/* Enable Header Toggle */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-900">إظهار ترويسة مكتب المحاماة في الأعلى</h3>
              <p className="text-[11px] text-slate-500">
                عند التفعيل، سيظهر اسم مكتبك، مسمك المهني، الشعار، وهاتفك أعلى الاستدعاء
              </p>
            </div>

            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={header.enabled}
                onChange={(e) => handleFieldChange('enabled', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
            </label>
          </div>

          {header.enabled && (
            <div className="space-y-4">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Office Name AR */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    اسم المحامي / المكتب (بالعربية):
                  </label>
                  <input
                    type="text"
                    value={header.officeName}
                    onChange={(e) => handleFieldChange('officeName', e.target.value)}
                    placeholder="مثال: المحامي محمد نبهان"
                    className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 font-medium"
                  />
                </div>

                {/* Office Name EN */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    اسم المحامي / المكتب (الترجمة الإنجليزية):
                  </label>
                  <input
                    type="text"
                    value={header.officeNameEn || ''}
                    onChange={(e) => handleFieldChange('officeNameEn', e.target.value)}
                    placeholder="مثال: Advocate Mohammad Nabhan"
                    className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 font-medium dir-ltr"
                  />
                </div>

                {/* Professional Title AR */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    المسمى المهني (بالعربية):
                  </label>
                  <input
                    type="text"
                    value={header.lawyerTitle}
                    onChange={(e) => handleFieldChange('lawyerTitle', e.target.value)}
                    placeholder="مثال: المحامي والمستشار القانوني"
                    className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 font-medium"
                  />
                </div>

                {/* Professional Title EN */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    المسمى المهني (بالإنجليزية):
                  </label>
                  <input
                    type="text"
                    value={header.lawyerTitleEn || ''}
                    onChange={(e) => handleFieldChange('lawyerTitleEn', e.target.value)}
                    placeholder="مثال: Attorney & Legal Consultant"
                    className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 font-medium dir-ltr"
                  />
                </div>

                {/* Bar Association Reg No */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    رقم التسجيل بنقابة المحامين:
                  </label>
                  <input
                    type="text"
                    value={header.barAssociationNo}
                    onChange={(e) => handleFieldChange('barAssociationNo', e.target.value)}
                    placeholder="مثال: 19820"
                    className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 font-medium"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    رقم الهاتف / الواتساب:
                  </label>
                  <input
                    type="text"
                    value={header.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="مثال: +962 7 9000 0000"
                    className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 font-medium dir-ltr text-right"
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    عنوان المحامي / المكتب (للترويسة السفلية):
                  </label>
                  <input
                    type="text"
                    value={header.address}
                    onChange={(e) => handleFieldChange('address', e.target.value)}
                    placeholder="مثال: عمان - الشميساني - مجمع قصر العدل"
                    className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 font-medium"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    البريد الإلكتروني:
                  </label>
                  <input
                    type="email"
                    value={header.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="LawNabhan@gmail.com"
                    className="w-full text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 font-medium dir-ltr text-right"
                  />
                </div>
              </div>

              {/* Logo Upload Section */}
              <div className="bg-white p-4 rounded-xl border border-slate-200">
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  شعار المكتب (Logo):
                </label>
                
                <div className="flex items-center gap-4">
                  {header.logoUrl ? (
                    <div className="relative group">
                      <img
                        src={header.logoUrl}
                        alt="Logo"
                        className="w-16 h-16 object-contain border border-slate-200 rounded-lg p-1 bg-slate-50"
                      />
                      <button
                        onClick={() => handleFieldChange('logoUrl', null)}
                        className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 text-xs shadow-md"
                        title="حذف الشعار"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <div className="w-16 h-16 rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center text-slate-400">
                      <Scale className="w-8 h-8 text-amber-700" />
                    </div>
                  )}

                  <div className="flex-1">
                    <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold border border-slate-300 transition-colors">
                      <Upload className="w-4 h-4 text-slate-600" />
                      <span>رفع شعار خاص بالمكتب</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </label>
                    <p className="text-[10px] text-slate-400 mt-1">
                      يفضل رفع صورة بفرغ شفاف (PNG/JPG). في حال عدم الرفع سيتم إظهار أيقونة العدالة الرسمية.
                    </p>
                  </div>
                </div>
              </div>

              {/* Stamp Box & QR Toggles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="bg-white p-3 rounded-xl border border-slate-200 flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={header.showStampBox}
                    onChange={(e) => handleFieldChange('showStampBox', e.target.checked)}
                    className="w-4 h-4 text-amber-600 rounded focus:ring-amber-500"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">إظهار مربع الختم والتوقيع</span>
                    <span className="text-[10px] text-slate-500">إضافة إطار مخصص لختم المحامي أسفل الاستدعاء</span>
                  </div>
                </label>

                <label className="bg-white p-3 rounded-xl border border-slate-200 flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={header.showQr}
                    onChange={(e) => handleFieldChange('showQr', e.target.checked)}
                    className="w-4 h-4 text-amber-600 rounded focus:ring-amber-500"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">إظهار رمز QR للتحقق</span>
                    <span className="text-[10px] text-slate-500">عرض كود استجابة سريعة رمزي أسفل المستند</span>
                  </div>
                </label>
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            حفظ وإغلاق
          </button>
        </div>

      </div>
    </div>
  );
};
