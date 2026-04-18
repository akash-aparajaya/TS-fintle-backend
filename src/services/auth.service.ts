// ======================================================
// Auth Service (Business Logic)
// ======================================================

import { prisma } from "../config/db";
import bcrypt from "bcryptjs";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/token";
import { RegisterInput, LoginInput, LoginResponse } from "../types/auth.types";
import { Users, Tenant } from "@prisma/client";

// REGISTER
// export const registerService = async (data: RegisterInput): Promise<Users> => {
//   const { email, password, name } = data;

//   const existingUser = await prisma.users.findUnique({
//     where: { email },
//   });

//   if (existingUser) throw new Error("email already exists");

//   const hashedPassword = await bcrypt.hash(password, 10);

//   return prisma.users.create({
//     data: { email, password: hashedPassword, name },
//   });
// };

export const registerService = async (data: RegisterInput): Promise<any> => {
  const existingUser = await prisma.users.findUnique({
    where: { email: data?.email },
  });
  if (existingUser) throw new Error("Email already exists");

  const hashedPassword = await bcrypt.hash(data?.password as string, 10);

  const result = await prisma.$transaction(async (tx) => {
    const tenant = await tx.tenant.create({
      data: {
        tenant_name: data?.tenant_name,
        email: data?.email,
        phone_number: data?.phone_number,
        address: data?.address,
        gst_number: data?.gst_number,
        currency: data?.currency,
        timezone: data?.timezone,
        plan: data?.plan,
        logo_url: data?.logo_url,
      },
    });

    const user = await tx.users.create({
      data: {
        name: data?.name,
        phone_number: data?.phone_number,
        email: data?.email,
        password: hashedPassword,
        role: "admin",
        tenantId: tenant.id,
      },
    });

    return { tenant, user };
  });

  return { message: "Registered successfully" };
};

// LOGIN
export const loginService = async (
  data: LoginInput,
): Promise<LoginResponse> => {
  const { email, password } = data;

  const user = await prisma.users.findUnique({
    where: { email: email },
  });

  if (!user) throw new Error("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");

  return {
    user,
    accessToken: generateAccessToken({ userId: user.id }),
    refreshToken: generateRefreshToken({ userId: user.id }),
  };
};

// REFRESH
export const refreshService = async (token: string): Promise<string> => {
  const decoded = verifyRefreshToken(token);
  return generateAccessToken({
    userId: decoded.userId,
  });
};
