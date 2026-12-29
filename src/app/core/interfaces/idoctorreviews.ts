import { IDoctorReview } from './idoctorreview';

export interface IDoctorReviews {
  averageRating: number;
  totalReviews: number;
  reviews: IDoctorReview[];
}