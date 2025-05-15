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
import { useProfiles } from "@/hooks/data/use-profiles";
import { useDeleteProfile } from "@/hooks/data/use-delete-profile";
import { useCreateProfile } from "@/hooks/data/use-create-profile";
import { useUpdateProfile } from "@/hooks/data/use-update-profile";

export function ProfileManager() {
  // const [profiles, setProfiles] = useState<ProfileObjType[]>(mockProfiles);
  const { data: profiles } = useProfiles(
    "00000000-0000-0000-0000-000000000000",
  );
  const { mutate: deleteProfile, isError: deleteError } = useDeleteProfile();
  const { mutate: createProfile, isError: createError } = useCreateProfile();
  const { mutate: updateProfile, isError: updateError } = useUpdateProfile();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<
    ProfileObjType | undefined
  >();
  const [deleteProfileId, setDeleteProfileId] = useState<{
    userId: string;
    profileId: string;
  } | null>(null);
  const { toast } = useToast();

  const handleAddProfile = () => {
    setEditingProfile(undefined);
    setIsFormOpen(true);
  };

  const handleEditProfile = (profile: ProfileObjType) => {
    setEditingProfile(profile);
    setIsFormOpen(true);
  };

  const handleDeleteProfile = (userId: string, profileId: string) => {
    setDeleteProfileId({ userId, profileId });
  };

  const confirmDelete = () => {
    if (!deleteProfileId) return;
    deleteProfile(deleteProfileId);
    toast({
      title: "Profile deleted",
      description: "The investment profile has been removed.",
    });
    setDeleteProfileId(null);
  };

  const handleFormSubmit = (values: z.infer<typeof profileFormSchema>) => {
    if (editingProfile) {
      updateProfile({ profileId: editingProfile.id, form: values });
      if (!updateError) {
        toast({
          title: "Profile updated",
          description: "Your investment profile has been updated successfully.",
        });
      } else {
        toast({
          title: "Unable to update profile",
          description: "Your investment profile was not updated. Try again",
        });
      }
    } else {
      createProfile({ userId: values.user, form: values });
      if (!createError) {
        toast({
          title: "Profile created",
          description:
            "Your new investment profile has been created successfully.",
        });
      } else {
        toast({
          title: "Unable to create profile",
          description: "Your new investment profile was not created. Try again",
        });
      }
    }
  };
  if (profiles)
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
          user="00000000-0000-0000-0000-000000000000"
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
