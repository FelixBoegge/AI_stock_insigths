import { z } from "zod";
import api from "../axios";
import { profileFormSchema } from "@/schemas";
import { ProfileObjType } from "@/types/entities";

type ProfileFormType = z.infer<typeof profileFormSchema>;

export async function deleteProfile(
  userId: string,
  profileId: string,
): Promise<void> {
  const response = await api.delete(`/profile/edit-delete/${profileId}/`, {
    data: {
      user: userId,
    },
  });

  return response.data;
}

export async function createProfile(
  userId: string,
  form: ProfileFormType,
): Promise<ProfileObjType> {
  const response = await api.post(`/profile/${userId}/`, form);

  return response.data;
}

export async function updateProfile(
  profileId: string,
  form: ProfileFormType,
): Promise<ProfileObjType> {
  const repsonse = await api.put(`/profile/edit-delete/${profileId}/`, form);
  return repsonse.data;
}
