export interface IUpdateDoctor {
  fullName: string;
  fullNameAr: string;
  email: string;
  bioAr: string;
  bioEn: string;
  yearsOfExperience: number;
  consultationFee: number;
  isAvailable: boolean;
  specialtyId: number;
  pictureUrl?: string | null;
}