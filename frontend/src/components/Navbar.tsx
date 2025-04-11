"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import Image from "next/image";
import FDM_logo from "@/assets/FDM_Logo_Green.png";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <div className="w-full bg-blackCurrant shadow-lg">
      <nav className="relative z-20 flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image src={FDM_logo} alt="Logo" className="h-8 w-auto" />
        </Link>

        {/* Navigation Links (Visible for logged-in users) */}
        {isLoggedIn && (
          <ul className="hidden md:flex items-center space-x-6">
            <li>
              <Link
                href="/dashboard"
                className="text-coconutWhite text-xl font-medium rounded-lg px-3 py-2 transition hover:bg-coconutWhite hover:text-blackCurrant"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                href="/chat"
                className="text-coconutWhite text-xl font-medium rounded-lg px-3 py-2 transition hover:bg-coconutWhite hover:text-blackCurrant"
              >
                Chat
              </Link>
            </li>
            <li>
              <Link
                href="/stocks"
                className="text-coconutWhite text-xl font-medium rounded-lg px-3 py-2 transition hover:bg-coconutWhite hover:text-blackCurrant"
              >
                Stocks
              </Link>
            </li>
            <li>
              <Link
                href="/lms/my_learning"
                className="text-coconutWhite text-xl font-medium rounded-lg px-3 py-2 transition hover:bg-coconutWhite hover:text-blackCurrant"
              >
                My Learning
              </Link>
            </li>
            <li>
              <Link
                href="/comingsoon"
                className="text-coconutWhite text-xl font-medium rounded-lg px-3 py-2 transition hover:bg-coconutWhite hover:text-blackCurrant"
              >
                Coming Soon
              </Link>
            </li>
            <li>
              <Link
                href="/profile"
                className="text-coconutWhite text-xl font-medium rounded-lg px-3 py-2 transition hover:bg-coconutWhite hover:text-blackCurrant"
              >
                Profile
              </Link>
            </li>
          </ul>
        )}

        {/* TODO User Menu */}
        {/* {isLoggedIn && ( */}
          <DropdownMenu>
          <div className="relative translate-x-[-100px]">
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" className="p-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 448 512"
                  className="h-8 w-8 text-coconutWhite"
                >
                  <path
                    fill="#c5ff00"
                    d="M304 128a80 80 0 1 0 -160 0 80 80 0 1 0 160 0zM96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM49.3 464l349.5 0c-8.9-63.3-63.3-112-129-112l-91.4 0c-65.7 0-120.1 48.7-129 112zM0 482.3C0 383.8 79.8 304 178.3 304l91.4 0C368.2 304 448 383.8 448 482.3c0 16.4-13.3 29.7-29.7 29.7L29.7 512C13.3 512 0 498.7 0 482.3z"
                  />
                </svg>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-coolGrey">
              <DropdownMenuItem>
                <Link href="/comingsoon" className="w-full text-blackCurrant">
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/comingsoon" className="w-full text-blackCurrant">
                  Technical Support
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <button
                  onClick={() => {
                    // Handle logout logic
                    setIsLoggedIn(false);
                  }}
                  className="w-full text-left text-blackCurrant"
                >
                  Log Out
                </button>
              </DropdownMenuItem>
            </DropdownMenuContent>
            </div>
          </DropdownMenu>
      </nav>
    </div>
  );
};

export default Navbar;