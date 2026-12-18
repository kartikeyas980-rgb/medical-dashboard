import { z } from 'zod';

export const signUpSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  role: z.enum(['USER', 'DOCTOR', 'ADMIN']),
});

export const signInSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string(),
});

export const appointmentSchema = z.object({
  doctorId: z.string(),
  appointmentDate: z.date(),
  reason: z.string().min(10, 'Please provide a valid reason'),
});

export const prescriptionSchema = z.object({
  medications: z.array(z.object({
    name: z.string(),
    dosage: z.string(),
    frequency: z.string(),
  })),
  instructions: z.string(),
  expiryDate: z.date(),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type AppointmentInput = z.infer<typeof appointmentSchema>;
export type PrescriptionInput = z.infer<typeof prescriptionSchema>;
