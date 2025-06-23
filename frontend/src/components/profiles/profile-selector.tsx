"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Identicon } from "../ui/identicon";
import { ProfileObjType } from "@/types/entities";
import { mockProfiles } from "@/lib/mock-data";
import { useProfiles } from "@/hooks/data/use-profiles";
import { useSession } from "next-auth/react";

interface ProfileSelectorProps {
  selectedProfileId?: string;
  onProfileSelect: (profileId: string) => void;
}

export function ProfileSelector({
  selectedProfileId,
  onProfileSelect,
}: ProfileSelectorProps) {
  const { data } = useSession();
  const userId = data?.user.id ?? "";

  const { data: profiles } = useProfiles(userId);
  if (profiles)
    return (
      <Select value={selectedProfileId} onValueChange={onProfileSelect}>
        <SelectTrigger className="w-[200px] rounded-full">
          <SelectValue placeholder="Select a profile" />
        </SelectTrigger>
        <SelectContent>
          {profiles.map((profile) => (
            <SelectItem
              key={profile.id}
              value={profile.id}
              className="flex items-center gap-2 py-2"
            >
              <div className="flex items-center gap-2">
                <Identicon
                  seed={`${profile.profile_name}-${profile.risk_appetite}`}
                  size={24}
                  className="rounded"
                />
                <span className="max-w-[140px] truncate">
                  {profile.profile_name}
                </span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
}
