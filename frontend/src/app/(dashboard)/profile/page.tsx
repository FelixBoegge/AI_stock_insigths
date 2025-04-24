import { ProfileManager } from "@/components/profiles/profile-manager";
import React from "react";

export default function Profile() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-2xl font-semibold">Investment Profiles</h2>
        <p className="text-muted-foreground">
          Manage your investment risk profiles and preferences for different
          markets.
        </p>
      </div>

      <ProfileManager />
    </div>
  );
}
