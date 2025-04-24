"use client";
import { useState } from "react";
import { ProfileCard } from "./profile-card";
import { AddProfileButton } from "./add-profile-button";
import { mockProfiles } from "@/lib/mock-data";
import { v4 as uuidv4 } from "uuid";
import { useToast } from "@/hooks/use-toast";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { ProfileObjType } from "@/types/entites";
import { z } from "zod";
import { profileFormSchema } from "@/schemas";
import { ProfileForm } from "./profile-form";

export function ProfileManager() {
  const [profiles, setProfiles] = useState<ProfileObjType[]>(mockProfiles);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<
    ProfileObjType | undefined
  >();
  const [deleteProfileId, setDeleteProfileId] = useState<string | null>(null);
  const { toast } = useToast();

  const handleAddProfile = () => {
    setEditingProfile(undefined);
    setIsFormOpen(true);
  };

  const handleEditProfile = (profile: ProfileObjType) => {
    setEditingProfile(profile);
    setIsFormOpen(true);
  };

  const handleDeleteProfile = (profileId: string) => {
    setDeleteProfileId(profileId);
  };

  const confirmDelete = () => {
    if (!deleteProfileId) return;

    setProfiles(profiles.filter((p) => p.id !== deleteProfileId));
    toast({
      title: "Profile deleted",
      description: "The investment profile has been removed.",
    });
    setDeleteProfileId(null);
  };

  const handleFormSubmit = (values: z.infer<typeof profileFormSchema>) => {
    const now = new Date().toISOString();

    if (editingProfile) {
      // Update existing profile
      setProfiles(
        profiles.map((p) =>
          p.id === editingProfile.id ? { ...p, ...values, updated_at: now } : p,
        ),
      );

      toast({
        title: "Profile updated",
        description: "Your investment profile has been updated successfully.",
      });
    } else {
      // Create new profile
      const newProfile: ProfileObjType = {
        id: `profile-${uuidv4()}`,
        user_id: "user-1", // Use a static user ID for demo
        ...values,
        created_at: now,
        updated_at: now,
      };

      setProfiles([...profiles, newProfile]);

      toast({
        title: "Profile created",
        description:
          "Your new investment profile has been created successfully.",
      });
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {profiles.map((profile) => (
            <motion.div
              key={profile.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              transition={{ duration: 0.3 }}
              layout
            >
              <ProfileCard
                profile={profile}
                onEdit={handleEditProfile}
                onDelete={handleDeleteProfile}
              />
            </motion.div>
          ))}
        </AnimatePresence>

        <AddProfileButton onClick={handleAddProfile} />
      </div>

      <ProfileForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        profile={editingProfile}
        onSubmit={handleFormSubmit}
      />

      <AlertDialog
        open={!!deleteProfileId}
        onOpenChange={(open: boolean) => !open && setDeleteProfileId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this investment profile and all of
              its data. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
