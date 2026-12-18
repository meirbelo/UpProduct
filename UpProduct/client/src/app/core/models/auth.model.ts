export type UserRole = 'TESTER' | 'BRAND';

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  brandName?: string;
}
export interface LoginRequest {
  email:string,
  password: string;
}