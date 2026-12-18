export interface Appointment {
  id: string;
  userId: string;
  doctorId: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  appointmentDate: Date;
  reason: string;
  notes?: string;
  createdAt: Date;
}

export interface Consultation {
  id: string;
  patientId: string;
  doctorId: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  consultationDate: Date;
  notes?: string;
  diagnosis?: string;
  createdAt: Date;
}
