"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Phone, Recycle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
          className="fixed inset-0 z-40 bg-cream flex flex-col"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-4 h-[70px] border-b-4 border-dark">
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center gap-2 font-headline text-xl font-bold text-dark"
            >
              <Recycle className="h-6 w-6 text-green" />
              Trash Pandas
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="flex items-center justify-center h-10 w-10 text-dark"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col items-center justify-center flex-1 gap-6">
            {siteConfig.nav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "text-2xl font-headline text-dark transition-colors",
                    isActive ? "font-bold text-green" : "hover:text-green"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Bottom section */}
          <div className="flex flex-col items-center gap-4 px-4 pb-10">
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-2 font-body text-lg font-semibold text-dark hover:text-green transition-colors"
            >
              <Phone className="h-5 w-5" />
              {siteConfig.phone}
            </a>
            <Button variant="primary" href="/contact" className="w-full max-w-xs text-center">
              Junk be gone
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
