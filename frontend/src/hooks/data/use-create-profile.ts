import { createProfile } from "@/api/mutations/profiles";
import { profileFormSchema } from "@/schemas";
import { ProfileObjType } from "@/types/entities";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";

export function useCreateProfile() {
  const queryClient = useQueryClient();
  return useMutation<
    ProfileObjType,
    Error,
    { userId: string; form: z.infer<typeof profileFormSchema> }
  >({
    mutationFn: ({ userId, form }) => createProfile(userId, form),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["userProfiles"],
      });
    },
  });
}
