export interface PetitionData {
  courtName: string;       // اسم المحكمة الموقرة (مثل: محكمة أمن الدولة الموقرة)
  applicantName: string;   // اسم المستدعي (مثل: زياد خالد محمد الشمري)
  lawyerName: string;      // اسم وكيل المستدعي (مثل: محمد نبهان)
  caseNumber: string;      // رقم القضية (مثل: 1982 / 2026 (التحقيقية رقم 19882 / 2025 / ن))
  targetEntity: string;    // اسم الجهة المطلوب مشروحات منها (مثل: إدارة المعلومات الجنائية الموقرة)
  purpose: string;         // الغاية العامة من المشروحات (مثل: لتقديمها كبينة في القضية ذات الرقم أعلاه)
  requestedDoc: string;    // اسم الورقة/المستند المطلوب (مثل: شهادة عدم محكومية رسمية تفيد بخلو السجل الجرمي...)
  legalReason: string;     // السبب القانوني والغاية المرجوة (مثل: إثبات السيرة الحسنة للمستدعي ونفي صفة الاحتراف...)
  date: string;            // تاريخ تقديم الاستدعاء
  referenceNo: string;     // رقم المرجع / الإشارة الداخلية
  notes?: string;          // ملاحظات أو مرفقات إضافة
}

export interface LawOfficeHeader {
  enabled: boolean;          // إظهار الترويسة الرسمية
  officeName: string;        // اسم مكتب المحاماة / المحامي بالعربية
  officeNameEn: string;      // اسم المحامي / المكتب باللغة الإنجليزية
  lawyerTitle: string;       // المسمى المهني بالعربية (المحامي والمستشار القانوني)
  lawyerTitleEn: string;     // المسمى المهني باللغة الإنجليزية (Attorney at Law)
  phone: string;             // رقم الهاتف / الواتساب
  email: string;             // البريد الإلكتروني
  address: string;           // عنوان المكتب (المدينة، الشارع، المجمع)
  barAssociationNo: string;  // رقم التسجيل بنقابة المحامين
  logoUrl: string | null;    // رابط شعار المكتب
  showQr: boolean;           // إظهار كود QR للتحقق
  showStampBox: boolean;     // إظهار مربع الختم والتوقيع
  accentColor: string;       // لون الترويسة الرئيسي
}

export interface PresetTemplate {
  id: string;
  title: string;
  category: string;
  icon: string;
  description: string;
  data: Partial<PetitionData>;
}

export interface SavedPetition {
  id: string;
  savedAt: string;
  title: string;
  data: PetitionData;
  header: LawOfficeHeader;
}
