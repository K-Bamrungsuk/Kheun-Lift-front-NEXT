import { z } from "zod";
import { clientFetch } from "@/lib/api";
import { liftSchema, type CreateLiftRequest } from "./types";

export const createLift = (body: CreateLiftRequest) =>
  clientFetch("/lifts", z.unknown(), {
    method: "POST",
    body: JSON.stringify(body),
  });

export const updateLiftCaption = (id: number, caption: string) =>
  clientFetch(`/lifts/${id}`, liftSchema, {
    method: "PATCH",
    body: JSON.stringify({ caption }),
  });

export const deleteLift = (id: number) =>
  clientFetch(`/lifts/${id}`, z.unknown(), { method: "DELETE" });
