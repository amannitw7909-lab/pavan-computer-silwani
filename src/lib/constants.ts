export const SITE = {
  seoTitle: 'Pavan Computer Silwani',
  fullName: 'Pavan Computer and Online Work',
  tagline: 'सरकारी नौकरी, एडमिशन, स्कॉलरशिप और MP Online सेवाओं की सही जानकारी',
  description:
    'Pavan Computer Silwani (Singhai Market, Silwani) — नई सरकारी नौकरी, एडमिशन, स्कॉलरशिप, किसान/MSP, सरकारी योजना, प्रवेश पत्र, रिज़ल्ट और MP Online सेवाओं के लिए दस्तावेज़ व आवेदन केंद्र।',
  address: 'Pavan Computer, Singhai Market, Silwani',
  streetAddress: 'Singhai Market',
  locality: 'Silwani',
  region: 'Madhya Pradesh',
  country: 'IN',
  timings: 'प्रतिदिन सुबह 9:00 से रात 8:00 बजे तक',
  openHourIST: 9,
  closeHourIST: 20,
  mapsUrl: 'https://maps.app.goo.gl/pAFU4wf2XQ1oGLyo8?g_st=ii',
  whatsappChannelUrl: 'https://whatsapp.com/channel/0029VafSnIqHVvTeGsVQyP0O',
  whatsappChannelLabel: 'PAVAN COMPUTER AND ONLINE WORK',
  instagramUrl: 'https://instagram.com/pavan.computer.silwani',
  instagramHandle: '@pavan.computer.silwani',
} as const;

export const CATEGORIES = [
  'नौकरी',
  'एडमिशन',
  'स्कॉलरशिप',
  'किसान/MSP',
  'सरकारी योजना',
  'general-updates',
] as const;

export type UpdateCategory = (typeof CATEGORIES)[number];

export const CATEGORY_STYLE_MAP: Record<
  UpdateCategory,
  { label: string; badge: string; dot: string }
> = {
  'नौकरी': {
    label: 'नौकरी',
    badge: 'bg-blue-100 text-blue-900 border-blue-200',
    dot: 'bg-blue-700',
  },
  'एडमिशन': {
    label: 'एडमिशन',
    badge: 'bg-indigo-100 text-indigo-900 border-indigo-200',
    dot: 'bg-indigo-700',
  },
  'स्कॉलरशिप': {
    label: 'स्कॉलरशिप',
    badge: 'bg-amber-100 text-amber-900 border-amber-300',
    dot: 'bg-amber-600',
  },
  'किसान/MSP': {
    label: 'किसान/MSP',
    badge: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    dot: 'bg-emerald-700',
  },
  'सरकारी योजना': {
    label: 'सरकारी योजना',
    badge: 'bg-orange-100 text-orange-900 border-orange-200',
    dot: 'bg-orange-600',
  },
  'general-updates': {
    label: 'सामान्य अपडेट',
    badge: 'bg-slate-100 text-slate-800 border-slate-300',
    dot: 'bg-slate-600',
  },
};

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
