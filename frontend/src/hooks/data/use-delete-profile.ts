import { deleteProfile } from "@/api/mutations/profiles";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteProfile() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, { userId: string; profileId: string }>({
    mutationFn: ({ userId, profileId }) => deleteProfile(userId, profileId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["userProfiles"],
      });
    },
  });
}
