import { ProfileObjType } from "@/types/entites";
import api from "../axios";

export async function fetchUserProfiles(
  userId: string,
): Promise<ProfileObjType[]> {
  const response = await api.get(`/profile/${userId}/`);
  return response.data;
}
