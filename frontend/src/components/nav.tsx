"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { Bell, Home, Search, User, Menu, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import Logo from "./logo";
import { ModeToggle } from "./ui/mode-toggle";
import { useSession } from "next-auth/react";
import LogoutButton from "./logout-button";

interface NavbarProps {
  notificationCount?: number;
}

const Navbar = ({ notificationCount = 0 }: NavbarProps) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();

  const { data } = useSession();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchValue.trim() !== "") {
      router.push(`/stocks/${searchValue.trim().toLowerCase()}`);
      setSearchValue("");
      setIsSearchFocused(false); // optional: remove focus ring
    }
  };

  if (data?.user)
    return (
      <nav className="fixed left-0 right-0 top-0 z-10 border-b bg-background">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          {/* Logo and Desktop Navigation */}
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="text-xl font-bold">
              <Logo />
            </Link>

            {/* Desktop Navigation Links */}
            {/* <div className="hidden items-center space-x-1 md:flex">
            <Link href="/dashboard">
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2"
              >
                <Home size={18} />
                <span>Home</span>
              </Button>
            </Link>
          </div> */}
          </div>

          {/* Search Bar
        <div
          className={`relative mx-4 hidden w-full max-w-md md:flex ${isSearchFocused ? "ring-2 ring-primary" : ""}`}
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search size={18} className="text-muted-foreground" />
          </div>
          <Input
            type="search"
            placeholder="Search Stocks..."
            className="w-full pl-10"
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
        </div> */}

          {/* Search Bar */}
          <div
            className={`relative mx-4 hidden w-full max-w-md md:flex ${isSearchFocused ? "ring-2 ring-primary" : ""}`}
          >
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search size={18} className="text-muted-foreground" />
            </div>
            <Input
              type="search"
              placeholder="Search Stocks..."
              className="w-full pl-10"
              value={searchValue}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
            />
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-2">
            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger className="hidden md:flex" asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell size={20} />
                  {notificationCount > 0 && (
                    <Badge className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center p-0 text-xs">
                      {notificationCount > 9 ? "9+" : notificationCount}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <div className="flex flex-col">
                    <span className="font-medium">Notifications</span>
                    {notificationCount === 0 ? (
                      <span className="text-sm text-muted-foreground">
                        No new notifications
                      </span>
                    ) : (
                      <span className="text-sm text-muted-foreground">
                        You have {notificationCount} new notifications
                      </span>
                    )}
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Profile */}
            <DropdownMenu>
              <DropdownMenuTrigger className="hidden md:flex" asChild>
                <Button variant="ghost" size="icon">
                  <User size={20} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Link href="/profile" className="flex flex-col">
                    <span className="font-medium capitalize">
                      {data?.user.email.split("@")[0]}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      View profiles
                    </span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/stocks" className="flex flex-col">
                    <span className="text-sm text-muted-foreground">
                      Manage favourite stocks
                    </span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/settings" className="flex flex-col">
                    <span className="text-sm text-muted-foreground">
                      Settings
                    </span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <LogoutButton
                    className="w-full cursor-pointer justify-start bg-transparent px-2 py-1.5 text-left shadow-none"
                    showConfirmation
                  />
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <ModeToggle className="mt-2 w-full" />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu size={20} />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right">
                  <div className="flex h-full flex-col">
                    <div className="mb-6 flex items-center justify-between">
                      <Logo />
                      <SheetClose asChild>
                        <Button variant="ghost" size="icon">
                          <X size={20} />
                          <span className="sr-only">Close</span>
                        </Button>
                      </SheetClose>
                    </div>

                    {/* Mobile Search */}
                    <div className="relative mb-6">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <Search size={18} className="text-muted-foreground" />
                      </div>
                      <Input
                        type="search"
                        placeholder="Search..."
                        className="w-full pl-10"
                      />
                    </div>

                    {/* Mobile Navigation */}
                    <div className="space-y-4">
                      <Link
                        href="/"
                        className="flex items-center gap-3 rounded-md px-2 py-2 hover:bg-accent"
                      >
                        <Home size={20} />
                        <span>Home</span>
                      </Link>
                      <Link
                        href="/profile"
                        className="flex items-center gap-3 rounded-md px-2 py-2 hover:bg-accent"
                      >
                        <User size={20} />
                        <span>Profiles</span>
                      </Link>
                      <Link
                        href="/stocks"
                        className="flex items-center gap-3 rounded-md px-2 py-2 hover:bg-accent"
                      >
                        <User size={20} />
                        <span>Favourite Stocks</span>
                      </Link>
                      <Link
                        href="/settings"
                        className="flex items-center gap-3 rounded-md px-2 py-2 hover:bg-accent"
                      >
                        <User size={20} />
                        <span>Settings</span>
                      </Link>
                      <Link
                        href="/notifications"
                        className="flex items-center gap-3 rounded-md px-2 py-2 hover:bg-accent"
                      >
                        <Bell size={20} />
                        <span>Notifications</span>
                        {notificationCount > 0 && (
                          <Badge>
                            {notificationCount > 9 ? "9+" : notificationCount}
                          </Badge>
                        )}
                      </Link>
                      <ModeToggle className="mt-2 w-full" />
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    );
};

export default Navbar;
