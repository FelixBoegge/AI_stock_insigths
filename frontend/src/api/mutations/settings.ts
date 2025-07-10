import { z } from "zod";
import api from "../axios";
import { SettingsObject } from "@/types/entities";
import { MessageObjType } from "@/types/entities";
import { settingsMessageSchema } from "@/schemas/settings";
import { passwordFormSchema } from "@/schemas/settings";

type SettingsMessageType = z.infer<typeof settingsMessageSchema>;
type PasswordFormType = z.infer<typeof passwordFormSchema>;

export async function deleteCurrentUser(): Promise<void> {
  const response = await api.delete(`/user-detail/`);
  return response.data;
}

export async function changePassword(
  form: PasswordFormType,
): Promise<MessageObjType> {
    console.log("Changing password for current user with form:", form);
  const response = await api.patch(`/change-password/`, form);
  return response.data;
}