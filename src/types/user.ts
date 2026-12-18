export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'DOCTOR' | 'ADMIN';
  phone?: string;
  address?: string;
  dob?: Date;
}

export interface DoctorProfile {
  id: string;
  userId: string;
  specialization: string;
  licenseNumber: string;
  bio?: string;
  rating: number;
  isVerified: boolean;
}
