"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import Image from "next/image";
import FDM_logo from "@/assets/FDM_Logo_Green.png";
import Logo from "./logo";
import { ModeToggle } from "./ui/mode-toggle";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <div className="bg-blackCurrant w-full shadow-lg">
      <nav className="container relative z-20 mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Logo />
        </Link>

        {/* Navigation Links (Visible for logged-in users) */}
        {isLoggedIn && (
          <ul className="hidden items-center space-x-6 md:flex">
            <li>
              <Link
                href="/dashboard"
                className="text-coconutWhite hover:bg-coconutWhite hover:text-blackCurrant rounded-lg px-3 py-2 text-xl font-medium transition"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                href="/chat"
                className="text-coconutWhite hover:bg-coconutWhite hover:text-blackCurrant rounded-lg px-3 py-2 text-xl font-medium transition"
              >
                Chat
              </Link>
            </li>
            <li>
              <Link
                href="/stocks"
                className="text-coconutWhite hover:bg-coconutWhite hover:text-blackCurrant rounded-lg px-3 py-2 text-xl font-medium transition"
              >
                Stocks
              </Link>
            </li>
            <li>
              <Link
                href="/lms/my_learning"
                className="text-coconutWhite hover:bg-coconutWhite hover:text-blackCurrant rounded-lg px-3 py-2 text-xl font-medium transition"
              >
                My Learning
              </Link>
            </li>
            <li>
              <Link
                href="/lms/consultantname/my_library"
                className="text-coconutWhite hover:bg-coconutWhite hover:text-blackCurrant rounded-lg px-3 py-2 text-xl font-medium transition"
              >
                My Library
              </Link>
            </li>
            <li>
              <Link
                href="/profile"
                className="text-coconutWhite hover:bg-coconutWhite hover:text-blackCurrant rounded-lg px-3 py-2 text-xl font-medium transition"
              >
                Profile
              </Link>
            </li>
          </ul>
        )}

        <ModeToggle />
      </nav>
    </div>
  );
};

export default Navbar;
