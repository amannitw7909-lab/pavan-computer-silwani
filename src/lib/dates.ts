const HINDI_MONTHS = [
  'जनवरी',
  'फ़रवरी',
  'मार्च',
  'अप्रैल',
  'मई',
  'जून',
  'जुलाई',
  'अगस्त',
  'सितंबर',
  'अक्टूबर',
  'नवंबर',
  'दिसंबर',
];

/**
 * Formats a pure YYYY-MM-DD calendar date string into readable Hindi,
 * e.g. "2027-01-25" -> "25 जनवरी 2027".
 */
export function formatHindiDate(isoDate: string): string {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate;
  const [, year, monthStr, dayStr] = match;
  const monthIdx = Number(monthStr) - 1;
  const day = Number(dayStr);
  const monthName = HINDI_MONTHS[monthIdx];
  if (!monthName) return isoDate;
  return `${day} ${monthName} ${year}`;
}

/**
 * Builds the exact branded WhatsApp share / copy text required by the spec.
 */
export function formatShareMessage(
  title: string,
  formattedLastDate: string,
  fullPostUrl: string,
): string {
  return `${title}
अंतिम तिथि: ${formattedLastDate}
पूरी जानकारी और दस्तावेज़: ${fullPostUrl}
आवेदन के लिए पधारें: Pavan Computer and Online Work, Silwani`;
}
