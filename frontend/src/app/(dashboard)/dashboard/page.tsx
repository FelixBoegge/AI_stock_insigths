"use client"
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function Dashboard() {
  return (
    <div className="to-muted text-foreground">
      <div className="container mx-auto py-12 px-6">
        {/* Header Section */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-[5rem] font-bold text-primary mb-4">Welcome, Sruti.</h1>
          <p className="text-2xl text-muted-foreground">
            This is your dashboard. Manage your profiles and view your favorite stocks effortlessly.
          </p>
        </motion.div>

        {/* Content Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Profile Management */}
          <motion.div
            className="rounded-lg shadow-lg bg-card p-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl font-semibold text-center text-primary mb-6 hover:cursor-pointer">
              Manage Your Profiles
            </h2>
            <ScrollArea className="max-h-[calc(100dvh-40rem)] overflow-y-auto">
              {["AAPL", "GOOG", "Profile 1", "a", "a", "a", "a"].map((profile, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    className="w-full mb-4 hover:shadow-md transition-shadow bg-card hover:bg-muted"
                  >
                    <CardHeader className="flex flex-col items-center">
                      <CardTitle className="text-xl text-foreground">{profile}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-muted-foreground">View and manage your profile settings.</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </ScrollArea>
          </motion.div>

          {/* Favorite Stocks */}
          <motion.div
            className="rounded-lg shadow-lg bg-card p-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl font-semibold text-center text-primary mb-6 hover:cursor-pointer">
              View Your Favourite Stocks
            </h2>
            <ScrollArea className="max-h-[calc(100dvh-40rem)] overflow-y-auto">
              {["AAPL", "GOOG", "AAPL"].map((stock, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    className="w-full mb-4 hover:shadow-md transition-shadow bg-card hover:bg-muted"
                  >
                    <CardHeader className="flex flex-col items-center">
                      <CardTitle className="text-xl text-foreground">{stock}</CardTitle>
                    </CardHeader>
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
