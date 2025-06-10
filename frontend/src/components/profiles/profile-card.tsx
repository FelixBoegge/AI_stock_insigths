"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Globe, TrendingUp, X } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { ProfileObjType } from "@/types/entities";
import { Identicon } from "../ui/identicon";

interface ProfileCardProps {
  profile: ProfileObjType;
  onEdit: (profile: ProfileObjType) => void;
  onDelete: (userId: string, profileId: string) => void;
}

export function ProfileCard({ profile, onEdit, onDelete }: ProfileCardProps) {
   const riskColor = {
    low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    medium:
      "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  }[profile.risk_appetite];

  const timeColor = {
    short:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    medium:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
    long: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300",
  }[profile.investment_time_horizon];

  const timeHorizon = {
    short: "Short-term",
    medium: "Mid-term",
    long: "Long-term",
  }[profile.investment_time_horizon];

  const formattedDate = format(new Date(profile.updated_at), "MMM d, yyyy");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      <Card className="flex h-full flex-col transition-all duration-200 hover:shadow-md">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <Identicon
             seed={`${profile.profile_name}-${profile.risk_appetite}-${profile.id}`}
                size={48}
                className="rounded-lg"
              />
              <div>
                <CardTitle className="text-lg">
                  {profile.profile_name}
                </CardTitle>
                <CardDescription className="mt-1 flex items-center">
                  <Globe className="mr-1 h-3.5 w-3.5 text-muted-foreground" />
                  {profile.location}
                </CardDescription>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(profile.user, profile.id)}
              className="h-8 w-8 rounded-full opacity-70 hover:bg-destructive/10 hover:text-destructive hover:opacity-100"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Badge
                variant="outline"
                className={cn("font-normal capitalize", riskColor)}
              >
                <TrendingUp className="mr-1 h-3 w-3" />
                {profile.risk_appetite}
              </Badge>
              <Badge variant="outline" className={cn("font-normal", timeColor)}>
                <Clock className="mr-1 h-3 w-3" />
                {timeHorizon}
              </Badge>
            </div>

            <div>
              <h4 className="mb-1 text-sm font-medium text-muted-foreground">
                Preferences
              </h4>
              <p className="text-sm">
                {profile.esg_preferences.length === 0
                  ? "N/A"
                  : profile.esg_preferences}
              </p>
            </div>

            <div>
              <h4 className="mb-1 text-sm font-medium text-muted-foreground">
                Stock Types
              </h4>
              <p className="text-sm">
                {profile.stock_types.length === 0 ? "N/A" : profile.stock_types}
              </p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex items-center justify-between border-t py-2">
          <span className="text-xs text-muted-foreground">
            Updated {formattedDate}
          </span>
          <Button variant="outline" size="sm" onClick={() => onEdit(profile)}>
            Edit Profile
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
