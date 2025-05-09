import { ScrollArea } from "@/components/ui/scroll-area"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Dashboard() {
  return (
    <div className="flex h-screen">
      {/* Left side with welcome text */}
      <div className="flex flex-col justify-center w-1/2">
        <div className="bg-transparent text-5xl text-primary text-center">Welcome, Sruti.</div>
        <div className="bg-transparent text-3xl text-center">This is your dashboard.</div>
      </div>

      {/* Right side with scroll areas */}
      <div className="flex flex-col gap-4 w-1/3 p-4">
        {/* Scroll area for profile management */}
        <div className="rounded-md border-2 p-4">
          <p className="mb-3 text-center text-2xl hover:text-primary hover:cursor-pointer">Manage Profiles</p>
          <ScrollArea className="h-[300px] w-full"></ScrollArea>
        </div>

        {/* Scroll area for favourite stocks */}
        <div className="rounded-md border-2 p-4"></div>
          <p className="mb-3 text-center text-2xl hover:text-primary hover:cursor-pointer">View Favourite Stocks</p>
          <ScrollArea className="h-[300px] w-full"></ScrollArea>
        </div>
      </div>
  );
}
