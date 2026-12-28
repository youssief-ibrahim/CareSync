export interface IDoctor {
  id: number;
  fullName: string;
  bio: string;
  pictureUrl: string | null;
  yearsOfExperience: number;
  consultationFee: number;
  isAvailable: boolean;
  specialtyId: number;
  specialtyName: string;
  departmentId: number;
  departmentName: string;
}