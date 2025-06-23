import { updateProfile } from "@/api/mutations/profiles";
import { profileFormSchema } from "@/schemas";
import { ProfileObjType } from "@/types/entities";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation<
    ProfileObjType,
    Error,
    { profileId: string; form: z.infer<typeof profileFormSchema> }
  >({
    mutationFn: ({ profileId, form }) => updateProfile(profileId, form),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["userProfiles"],
      });
    },
  });
}
