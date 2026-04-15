import { z } from 'zod'

export const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Bitte Namen angeben.'),
  email: z.email('Bitte gültige E-Mail angeben.'),
  phone: z.string().trim().max(40).optional().or(z.literal('')),
  message: z.string().trim().min(10, 'Bitte Nachricht mit mindestens 10 Zeichen angeben.'),
  source: z.string().trim().startsWith('/', 'Quelle muss eine Route sein.'),
  kind: z.enum(['contact', 'valuation']),
  property: z.string().optional(),
  propertyType: z.enum(['Wohnung', 'Haus', 'Grundstück']).optional(),
  city: z.string().trim().min(2).max(80).optional(),
  website: z.literal('').optional(),
}).superRefine((data, ctx) => { if (data.kind === 'valuation' && (!data.propertyType || !data.city)) ctx.addIssue({ code: 'custom', message: 'Immobilientyp und Stadt sind erforderlich.' }) })

export type InquiryInput = z.infer<typeof inquirySchema>




