import { z } from 'zod'

export const quoteSchema = z.object({
  text: z
    .string()
    .min(1, 'Quote text is required')
    .max(500, 'Quote must be 500 characters or less'),
  movieTitle: z
    .string()
    .min(1, 'Movie title is required')
    .max(200, 'Movie title must be 200 characters or less'),
  year: z
    .number({ invalid_type_error: 'Year must be a number' })
    .min(1888, 'Year must be 1888 or later')
    .max(new Date().getFullYear() + 5, 'Year is too far in the future'),
  character: z
    .string()
    .max(100, 'Character name must be 100 characters or less')
    .optional()
    .or(z.literal('')),
  moodTag: z.enum(['motivating', 'hilarious', 'heartbreaking', 'iconic'], {
    errorMap: () => ({ message: 'Please select a mood tag' }),
  }),
})

export type QuoteFormValues = z.infer<typeof quoteSchema>
