import { genderSchema, type UpdateUserRequest, type User } from "./types";

export const profileDefaults = (user: User) => ({
  username: user.username,
  gender: user.gender ?? "",
  bodyWeight: user.bodyWeight?.toString() ?? "",
  height: user.height?.toString() ?? "",
  dateOfBirth: user.dateOfBirth?.slice(0, 10) ?? "",
});

export function profileChanges(form: FormData, user: User) {
  const saved = profileDefaults(user);
  const username = String(form.get("username")).trim();
  const gender = genderSchema.safeParse(form.get("gender")).data;
  const bodyWeight = String(form.get("bodyWeight"));
  const height = String(form.get("height"));
  const dateOfBirth = String(form.get("dateOfBirth"));

  const changes: UpdateUserRequest = {};
  if (username !== saved.username) changes.username = username;
  if (gender && gender !== saved.gender) changes.gender = gender;
  if (bodyWeight !== saved.bodyWeight) changes.bodyWeight = Number(bodyWeight);
  // Go clears height and dateOfBirth when it gets null.
  if (height !== saved.height) {
    changes.height = height === "" ? null : Number(height);
  }
  if (dateOfBirth !== saved.dateOfBirth) {
    changes.dateOfBirth = dateOfBirth === "" ? null : dateOfBirth;
  }
  return changes;
}
