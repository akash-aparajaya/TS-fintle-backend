import { Users } from "@prisma/client";

export interface JwtPayload {
  userId: string;
}

export interface RegisterInput {
  tenant_name: string;
  name: string;
  email: string;
  password: string;
  phone_number: string;
  address?: string;
  gst_number?: string;
  currency?: string;
  plan: string;
  logo_url?: string;
  timezone?: string;

}

export interface LoginInput {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: Users;
  accessToken: string;
  refreshToken: string;
}
