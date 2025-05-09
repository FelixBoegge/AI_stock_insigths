import { fetchUserProfiles } from "@/api/fetchers/profiles";
import { useQuery } from "@tanstack/react-query";

export function useProfiles(userId: string) {
  return useQuery({
    queryKey: ["userProfiles"],
    queryFn: () => fetchUserProfiles(userId),
    enabled: !!userId,
  });
}
