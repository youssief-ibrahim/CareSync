export interface IDoctorReview {
  id: number;
  doctorId: number;
  doctorName: string;
  patientId: number;
  patientName: string;
  rating: number;
  comment: string | null;
  createdAt: string;
}