export interface ICreateOrUpdateDoctorReview {
  doctorId?: number | null;
  rating: number;
  comment?: string | null;
}