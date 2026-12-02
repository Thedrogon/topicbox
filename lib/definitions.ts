import * as z from 'zod'

export const SignupFormSchema = z
    .object({
        name: z
            .string()
            .min(2, { error: 'Name must be at least 2 characters long.' })
            .trim(),
        email: z.email({ error: 'Please enter a valid email.' }).trim(),
        password: z
            .string()
            .min(8, { error: 'Be at least 8 characters long' })
            .regex(/[a-zA-Z]/, { error: 'Contain at least one letter.' })
            .regex(/[0-9]/, { error: 'Contain at least one number.' })
            .regex(/[^a-zA-Z0-9]/, {
                error: 'Contain at least one special character.',
            })
            .trim(),
        'confirm-password': z
            .string()
            .min(1, { error: 'Please confirm your password.' })
            .trim(),
    })
    .refine((data) => data.password === data['confirm-password'], {
        error: 'Passwords do not match.',
        path: ['confirm-password'],
    })

export type FormState =
    | {
          errors?: {
              name?: string[]
              email?: string[]
              password?: string[]
              'confirm-password'?: string[]
          }
          message?: string
      }
    | undefined
