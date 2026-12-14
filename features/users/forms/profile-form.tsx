"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Field } from "@/components/ui/field";
import { WorkingOverlay } from "@/components/ui/working-overlay";
import { useCloseModal } from "@/hooks/use-close-modal";
import { errorMessage } from "@/lib/api";
import { updateMe } from "../api";
import { genderSchema, type UpdateUserRequest, type User } from "../types";

export function ProfileForm({ user }: { user: User }) {
  const router = useRouter();
  const close = useCloseModal();
  const uid = useId();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const saved = {
    username: user.username,
    gender: user.gender ?? "",
    bodyWeight: user.bodyWeight?.toString() ?? "",
    height: user.height?.toString() ?? "",
    dateOfBirth: user.dateOfBirth?.slice(0, 10) ?? "",
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const username = String(form.get("username")).trim();
    const gender = genderSchema.safeParse(form.get("gender")).data;
    const bodyWeight = String(form.get("bodyWeight"));
    const height = String(form.get("height"));
    const dateOfBirth = String(form.get("dateOfBirth"));

    const changes: UpdateUserRequest = {};
    if (username !== saved.username) changes.username = username;
    if (gender && gender !== saved.gender) changes.gender = gender;
    if (bodyWeight !== saved.bodyWeight)
      changes.bodyWeight = Number(bodyWeight);
    // Go clears height and dateOfBirth when it gets null.
    if (height !== saved.height) {
      changes.height = height === "" ? null : Number(height);
    }
    if (dateOfBirth !== saved.dateOfBirth) {
      changes.dateOfBirth = dateOfBirth === "" ? null : dateOfBirth;
    }

    if (Object.keys(changes).length === 0) {
      close();
      return;
    }

    setPending(true);
    setError("");
    try {
      await updateMe(changes);
      close();
      toast.success("Profile saved");
      router.refresh();
    } catch (err) {
      setError(errorMessage(err));
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field
        id={`${uid}username`}
        name="username"
        label="Username"
        maxLength={20}
        defaultValue={saved.username}
      />
      <div>
        <label htmlFor={`${uid}gender`} className="text-sm text-muted">
          Gender
        </label>
        <select
          id={`${uid}gender`}
          name="gender"
          required
          defaultValue={saved.gender}
          className="mt-2 min-h-12 w-full min-w-0 rounded-lg border border-border bg-background px-4 text-base appearance-none"
        >
          <option value="" disabled>
            Select
          </option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </div>
      <Field
        id={`${uid}bodyWeight`}
        name="bodyWeight"
        label="Body weight (kg)"
        type="number"
        inputMode="decimal"
        min={1}
        max={999}
        step={0.1}
        defaultValue={saved.bodyWeight}
      />
      <Field
        id={`${uid}height`}
        name="height"
        label="Height (cm, optional)"
        type="number"
        inputMode="decimal"
        min={1}
        max={999}
        step={0.1}
        required={false}
        defaultValue={saved.height}
      />
      <Field
        id={`${uid}dateOfBirth`}
        name="dateOfBirth"
        label="Date of birth (optional)"
        type="date"
        min="1900-01-01"
        required={false}
        defaultValue={saved.dateOfBirth}
      />
      {error && (
        <p role="alert" className="text-sm text-danger sm:col-span-2">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="flex min-h-12 w-full items-center justify-center rounded-xl bg-accent px-4 font-semibold text-background disabled:opacity-60 sm:col-span-2"
      >
        Save profile
      </button>
      {pending && <WorkingOverlay label="Saving" />}
    </form>
  );
}
