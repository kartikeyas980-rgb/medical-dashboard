export interface MedicalRecord {
  id: string;
  userId: string;
  title: string;
  type: string;
  fileUrl: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Prescription {
  id: string;
  userId: string;
  doctorName: string;
  medications: any[];
  instructions: string;
  createdAt: Date;
  expiryDate: Date;
}
