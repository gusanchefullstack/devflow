"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

const Theme = () => {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle light and dark mode">
      {/* Icons swap via the .dark class, so server and client render the same markup */}
      <Sun className="size-5 text-primary-500 dark:hidden" />
      <Moon className="hidden size-5 text-primary-500 dark:block" />
    </Button>
  );
};

export default Theme;
