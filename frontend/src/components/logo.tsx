import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

export default function Logo({noMix}:{noMix ?: boolean}) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex flex-col items-center gap-1">
        <div className="text-4xl font-bold tracking-wider text-foreground">
          AISI
        </div>
        <div className="h-[3px] w-full max-w-[70px] rounded-full bg-gradient-to-r from-primary via-primary to-transparent" />
      </div>
      <div className="flex items-center gap-1 lg:items-start">
        <span className="text-[7px] md:text-sm">by</span>
        <Image
          src={"/fdm.png"}
          width={1000}
          height={400}
          alt="FDM logo"
          className={cn("w-[40px] md:w-[50px]",noMix ? "" : "mix-blend-screen" )}
        />
      </div>
    </div>
  );
}
