import { clientFetch } from "@/lib/api";
import { liftForAdminSchema, type UpdateLiftStatusRequest } from "./types";

export const updateLiftStatus = (id: number, body: UpdateLiftStatusRequest) =>
  clientFetch(`/admin/lifts/${id}/status`, liftForAdminSchema, {
    method: "PATCH",
    body: JSON.stringify(body),
  });
