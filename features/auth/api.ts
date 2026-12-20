import { z } from "zod";
import { clientFetch } from "@/lib/api";

const post = (path: string, body?: object) =>
  clientFetch(path, z.unknown(), { method: "POST", body: body && JSON.stringify(body) });

export const login = (email: string, password: string) => post("/auth/login", { email, password });

export const register = (body: { username: string; email: string; password: string }) =>
  post("/auth/register", body);

export const forgotPassword = (email: string) => post("/auth/password/forgot", { email });

export const resetPassword = (body: { email: string; code: string; password: string }) =>
  post("/auth/password/reset", body);

export const logout = () => post("/auth/logout");
