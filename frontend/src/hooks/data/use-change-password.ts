import { useMutation, useQueryClient } from "@tanstack/react-query";
import { passwordFormSchema } from "@/schemas/settings";
import { settingsMessageSchema } from "@/schemas/settings";
import { SettingsObject } from "@/types/entities";
import { MessageObjType } from "@/types/entities";
import { z } from "zod";
import { changePassword } from "@/api/mutations/settings";

export function useChangePassword() {
  const queryClient = useQueryClient();
  return useMutation<
    MessageObjType,
    Error,
    { form: z.infer<typeof passwordFormSchema> }
    >({
        mutationFn: ({ form }) => changePassword(form),
        onSuccess: () => {
            // 
        },
    });
}