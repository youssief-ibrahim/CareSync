import { IUpdateDoctor } from './iupdatedoctor';

export interface ICreateDoctor extends IUpdateDoctor {
  password: string;
  confirmPassword: string;
}