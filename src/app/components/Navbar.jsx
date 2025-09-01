"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-4 left-1/2 z-50 -translate-x-1/2 transition-all duration-300
        w-[min(1150px,90vw)] flex items-center justify-between px-6 py-4
        rounded-full border border-gray-200 bg-background 
        ${scrolled ? "shadow-lg backdrop-blur-md" : "shadow-none"}`}
    >
      {/* Left side: Logo always visible */}
      <div className="flex items-center ">
        <Image src="/logo.svg" alt="BlogMatee Logo" width={50} height={50} />
        <span className="text-lg font-bold text-foreground">BlogMatee</span>
      </div>

      {/* Desktop navigation */}
      <nav className="hidden md:flex items-center space-x-8 font-medium text-foreground text-base">
        <Link href="#" className="hover:text-primary transition">
          How it works
        </Link>
        <Link href="#" className="hover:text-primary transition">
          Features
        </Link>
        <Link href="#" className="hover:text-primary transition">
          Pricing
        </Link>
        <Link href="#" className="hover:text-primary transition">
          Blog
        </Link>
      </nav>

      {/* Right side: Desktop buttons + Mobile menu */}
      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center gap-3">
          <Button
            variant="outline"
            className="rounded-full py-3 px-4 text-base font-medium border flex items-center gap-2 hover:border-primary/40"
          >
            <Image
              src="/google.svg"
              alt="Google"
              width={20}
              height={20}
              className="inline-block"
            />
            Join with Google
          </Button>
          <Button className="rounded-full px-4 bg-primary text-primary-foreground hover:bg-[color:var(--primary)]">
            Start for Free →
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full md:hidden"
            >
              <Menu className="h-12 w-12" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-80 bg-background px-6 py-6 flex flex-col"
          >
            <div className="flex items-center gap-1 mb-8">
              <Image
                src="/logo.svg"
                alt="BlogMatee Logo"
                width={32}
                height={32}
              />
              <span className="text-xl font-bold text-gray-900 tracking-wide">
                BlogMatee
              </span>
            </div>

            <nav className="flex flex-col gap-6 text-lg text-foreground mb-8">
              <Link
                href="#"
                onClick={() => setOpen(false)}
                className="hover:text-primary transition"
              >
                How it works
              </Link>
              <Link
                href="#"
                onClick={() => setOpen(false)}
                className="hover:text-primary transition"
              >
                Features
              </Link>
              <Link
                href="#"
                onClick={() => setOpen(false)}
                className="hover:text-primary transition"
              >
                Pricing
              </Link>
              <Link
                href="#"
                onClick={() => setOpen(false)}
                className="hover:text-primary transition"
              >
                Blog
              </Link>
            </nav>
            <div className="mt-auto mb-4 flex flex-col gap-y-4">
              <Button
                variant="outline"
                className="rounded-full py-3 px-4 text-base font-medium border flex items-center gap-2 transition hover:border-primary"
              >
                <Image
                  src="/google.svg"
                  alt="Google"
                  width={20}
                  height={20}
                  className="inline-block"
                />
                Join with Google
              </Button>
              <Button className="rounded-full py-3 px-4 text-base font-semibold bg-primary text-primary-foreground shadow hover:bg-primary/90 transition">
                Start for Free →
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
