/**
 * بيانات لا تُنشر إلا بعد تأكيد الشركة. أي حقل فارغ لا يظهر في الموقع ولا في البيانات المنظمة.
 */
export type Testimonial = { name: string; role?: string; text: string; sourceUrl?: string };

export const COMPANY: {
  foundedYear?: string;
  crNumber?: string;
  vatNumber?: string;
  licenseNumber?: string;
  /** روابط الحسابات الرسمية وملف Google Business Profile */
  officialProfiles: string[];
  /** آراء عملاء حقيقية فقط، مع رابط المصدر إن وجد */
  testimonials: Testimonial[];
} = {
  foundedYear: undefined,
  crNumber: undefined,
  vatNumber: undefined,
  licenseNumber: undefined,
  officialProfiles: [],
  testimonials: [],
};

export const legalRecords = [
  { label: "السجل التجاري", value: COMPANY.crNumber },
  { label: "الرقم الضريبي", value: COMPANY.vatNumber },
  { label: "رقم الترخيص", value: COMPANY.licenseNumber },
].filter((record): record is { label: string; value: string } => Boolean(record.value));
