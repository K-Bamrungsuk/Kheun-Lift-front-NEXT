import { z } from "zod";
import { clientFetch } from "@/lib/api";

const post = (path: string, body?: object) =>
  clientFetch(path, z.unknown(), { method: "POST", body: body && JSON.stringify(body) });

export const login = (email: string, password: string) => post("/auth/login", { email, password });

export const register = (email: string) => post("/auth/register", { email });

export const verifyRegistration = (body: {
  email: string;
  otp: string;
  password: string;
  termsAccepted: boolean;
}) => post("/auth/register/verify", body);

export const forgotPassword = (email: string) => post("/auth/password/forgot", { email });

export const resetPassword = (body: { email: string; otp: string; password: string }) =>
  post("/auth/password/reset", body);

export const logout = () => post("/auth/logout");
