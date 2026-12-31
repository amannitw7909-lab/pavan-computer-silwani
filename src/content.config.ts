import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const UPDATE_CATEGORIES = [
  'नौकरी',
  'एडमिशन',
  'स्कॉलरशिप',
  'किसान/MSP',
  'सरकारी योजना',
  'general-updates',
] as const;

export const ADMIT_RESULT_TYPES = ['प्रवेश पत्र', 'रिज़ल्ट'] as const;

// YAML dates may parse as Date objects (UTC midnight) or strings like "2027-01-20".
// Normalize both to a pure "YYYY-MM-DD" calendar string with zero timezone drift.
const isoDateField = z
  .union([z.string(), z.date()])
  .transform((value) => {
    if (value instanceof Date) {
      const y = value.getUTCFullYear();
      const m = String(value.getUTCMonth() + 1).padStart(2, '0');
      const d = String(value.getUTCDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }
    const trimmed = value.trim();
    const match = trimmed.match(/^(\d{4}-\d{2}-\d{2})/);
    return match ? match[1] : trimmed;
  })
  .refine((val) => /^\d{4}-\d{2}-\d{2}$/.test(val), {
    message: 'Date must be in YYYY-MM-DD format',
  });

// Accept either list of strings (preferred for mobile CMS) or newline/comma string.
const documentListField = z
  .union([z.array(z.string()), z.string()])
  .transform((val) => {
    if (Array.isArray(val)) {
      return val.map((item) => item.trim()).filter(Boolean);
    }
    return val
      .split(/\r?\n/)
      .map((line) => line.replace(/^[-*•]\s*/, '').trim())
      .filter(Boolean);
  });

const optionalIsoDateField = z.preprocess(
  (val) => {
    if (val === null || val === undefined) return undefined;
    if (typeof val === 'string' && val.trim() === '') return undefined;
    return val;
  },
  isoDateField.optional(),
);

const optionalTextField = z
  .union([z.string(), z.null()])
  .optional()
  .transform((val) => {
    if (!val) return undefined;
    const trimmed = val.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  });

const optionalDocumentListField = z.preprocess(
  (val) => (val === null || val === undefined || val === '' ? [] : val),
  documentListField.default([]),
);

const optionalUrlField = z
  .union([z.string(), z.null()])
  .optional()
  .transform((val) => {
    if (!val) return undefined;
    const trimmed = val.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  });

const updates = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/updates' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(UPDATE_CATEGORIES),
      lastDate: optionalIsoDateField,
      urgent: z.boolean().default(false),
      shortInfo: z.string(),
      eligibility: optionalTextField,
      documents: optionalDocumentListField,
      officialLink: optionalUrlField,
      poster: z.preprocess(
        (val) => (val === '' || val === null ? undefined : val),
        image().optional(),
      ),
      publishDate: optionalIsoDateField,
    }),
});

const admitResults = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/admit-results' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      type: z.enum(ADMIT_RESULT_TYPES),
      publishDate: isoDateField,
      documents: documentListField,
      officialLink: optionalUrlField,
      poster: z.preprocess(
        (val) => (val === '' || val === null ? undefined : val),
        image().optional(),
      ),
    }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/services' }),
  schema: z.object({
    name: z.string(),
    shortDesc: z.string(),
    documents: documentListField,
    order: z.number().default(99),
    icon: z.string().default('document'),
  }),
});

export const collections = {
  updates,
  'admit-results': admitResults,
  services,
};
