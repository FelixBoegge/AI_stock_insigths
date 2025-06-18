"use client";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useProfiles } from "@/hooks/data/use-profiles";
import { Skeleton } from "@/components/ui/skeleton";

import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Identicon } from "@/components/ui/identicon";
import {
  Clock,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { companyDomains } from "@/constants";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useStock } from "@/hooks/data/use-stocks";

export default function Dashboard() {
  const { data } = useSession();
  const userId = data?.user.id;
  const {
    data: profiles,
    isLoading,
    isError,
  } = useProfiles(data?.user.id ?? "");
  const { data: favourites } = useStock(userId ?? "");
  const { toast } = useToast();
  useEffect(() => {
    if (isError) {
      toast({
        title: "Error",
        description: "Failed to load profiles. Please try again later.",
        variant: "destructive",
      });
    }
  }, [isError, toast]);

  const riskColor = {
    low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    medium:
      "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  };

  const timeColor = {
    short:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    medium:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
    long: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300",
  };

  const timeHorizon = {
    short: "Short-term",
    medium: "Mid-term",
    long: "Long-term",
  };

    const router = useRouter();

  return (
    <div className="to-muted text-foreground">
      <div className="container mx-auto px-6 py-12">
        {/* Header Section */}
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="mb-4 text-5xl font-bold capitalize text-primary">
            Welcome, {data?.user.email.split("@")[0]}.
          </h1>
          <p className="text-2xl text-muted-foreground">
            This is your dashboard. Manage your profiles and view your favorite
            stocks effortlessly.
          </p>
        </motion.div>

        {/* Content Section */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Profile Management */}
          <motion.div
            className="rounded-lg bg-card p-6 shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="mb-6 text-center text-2xl font-semibold text-primary">
              Manage Your Profiles
            </h2>
            <ScrollArea className="max-h-[100dvh] min-h-[200px] overflow-y-auto">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <Skeleton key={index} className="mb-4 h-20 w-full" />
                ))
              ) : isError || !profiles || profiles.length === 0 ? (
                <p className="text-center text-muted-foreground">
                  {isError ? "Failed to load profiles." : "No profiles found."}
                </p>
              ) : (
                profiles.map((profile, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="relative mb-4 w-full overflow-hidden border-none bg-card transition-shadow hover:bg-muted hover:shadow-lg">
                      {/* Angled Opaque Identicon Background */}

                      <Identicon
                        seed={`${profile.profile_name}-${profile.risk_appetite}-${profile.id}`}
                        size={58}
                        className="absolute bottom-10 right-1 z-10 -rotate-12 scale-[2.5] transform opacity-40"
                      />

                      <CardHeader className="">
                        <CardTitle className="z-10 text-xl text-foreground">
                          {profile.profile_name}
                        </CardTitle>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex flex-wrap gap-2">
                            <Badge
                              variant="outline"
                              className={cn(
                                "font-normal capitalize",
                                riskColor[profile.risk_appetite],
                              )}
                            >
                              <TrendingUp className="mr-1 h-3 w-3" />
                              {profile.risk_appetite}
                            </Badge>
                            <Badge
                              variant="outline"
                              className={cn(
                                "font-normal",
                                timeColor[profile.investment_time_horizon],
                              )}
                            >
                              <Clock className="mr-1 h-3 w-3" />
                              {timeHorizon[profile.investment_time_horizon]}
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="z-10">
                        <p className="text-muted-foreground">
                          View and manage your profile settings.
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              )}
            </ScrollArea>
          </motion.div>

          {/* Favorite Stocks */}
          <motion.div
            className="rounded-lg bg-card p-6 shadow-lg"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="mb-6 text-center text-2xl font-semibold text-primary">
              View Your Favourite Stocks
            </h2>
            <ScrollArea className="max-h-[100dvh] min-h-[200px] overflow-y-auto">
              {favourites?.map((stock, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="relative mb-4 w-full overflow-hidden border-none bg-card transition-shadow hover:bg-muted hover:shadow-lg cursor-pointer" onClick={() => router.push(`/stocks/${stock.short_version.toLowerCase()}`)}>
                    {/* Angled Opaque Logo Background */}
                    <Image
                      src={`https://cdn.simpleicons.org/${stock.name.split(" ")[0].toLowerCase().endsWith(',') ? stock.name.split(" ")[0].toLowerCase().slice(0, -1) : stock.name.split(" ")[0].toLowerCase()}/fff`}
                      alt={`${stock.short_version} logo`}
                      width={58}
                      height={58}
                      className="absolute bottom-2 right-5 z-10 -rotate-12 scale-[2] transform opacity-20 mix-blend-difference"
                    />

                    <CardHeader className="">
                      <CardTitle className="z-10 text-xl text-foreground">
                        {stock.name} ({stock.short_version})
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="z-10">
                      <p className="text-muted-foreground">
                        View stock details and performance
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </ScrollArea>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
