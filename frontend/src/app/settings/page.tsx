"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useDeleteUser } from "@/hooks/data/use-delete-user";
import { useChangePassword } from "@/hooks/data/use-change-password";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const { toast } = useToast();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { mutate: deleteUser, isError: deleteError } = useDeleteUser();
  const { mutate: changePassword } = useChangePassword();
  const router = useRouter();
  const [showPopup, setShowPopup] = useState(false);

  const handleDeleteAccount = () => {
    deleteUser();
    router.push(`/`);
    toast({
      title: "Account deleted",
      description: "Your account has been permanently deleted.",
      variant: "destructive",
    });
  };

  const showPopupTrue = () => {
    setShowPopup(true)
  }

  const showPopupFalse = () => {
    setShowPopup(false)
  }

  const handleChangePassword = async () => {
    if (newPassword !== confirmPassword) {
      toast({
        title: "Password mismatch",
        description: "New password and confirmation do not match.",
        variant: "destructive",
      });
      return;
    }

    try {
      changePassword({
        form: {
          old_password: currentPassword,
          new_password: newPassword,
        },
      });
      console.log("Changing password:", {
        currentPassword,
        newPassword,
      });

      toast({
        title: "Password updated",
        description: "Your password has been successfully changed.",
      });

      // Clear the fields
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      toast({
        title: "Error",
        description: "There was a problem changing your password.",
        variant: "destructive",
      });
    }
  };

  return (
    <div>
    <div className="to-muted text-foreground">
      <div className="container mx-auto px-6 py-12">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="mb-4 text-4xl font-bold text-primary">Settings</h1>
          <p className="text-muted-foreground">Manage your account settings.</p>
        </motion.div>

        <motion.div
          className="max-w-xl mx-auto space-y-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Change Password Card */}
          <Card className="bg-card shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl">Change Password</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input
                  id="currentPassword"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="newPassword">New Password</Label>
                <Input
                  id="newPassword"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              <Button className="w-full" onClick={handleChangePassword}>
                Update Password
              </Button>
            </CardContent>
          </Card>

          {/* Delete Account Card */}
          <Card className="bg-card shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-red-600">
                Delete Account
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">
                This action is irreversible. Your account and all associated data will be permanently removed.
              </p>
              <Button
                variant="destructive"
                onClick={showPopupTrue}
                className="w-full"
              >
                Delete My Account
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
    {showPopup && <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"/>}
        {showPopup && <div className="fixed inset-0 flex justify-center items-center z-50">
          <center>
                  <div className="flex justify-center items-center w-128 h-64 rounded-2xl overflow-hidden">
                      <div className="border-2 border-primary bg-black pb-4 rounded-2xl overflow-hidden">
                          <header className = "flex justify-center bg-primary text-black pt-1 pb-1 text-lg">Delete Account</header>
          
                          <div className = "flex justify-center p-4"><center className = "space-y-2"><p>Are you sure?</p></center></div>
          
                          <center><Button onClick={handleDeleteAccount}>Confirm</Button></center>
                          <center><Button onClick={showPopupFalse} variant="destructive">Cancel</Button></center>
                      </div>
                  </div>
                  </center>
        </div>}
    </div>
  );
}
