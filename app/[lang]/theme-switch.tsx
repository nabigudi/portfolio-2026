"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function ThemeSwitch() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div
        className="h-8 w-[4.25rem] rounded-lg border border-input bg-transparent"
        aria-hidden
      />
    );
  }

  const current = theme === "system" ? resolvedTheme : theme;
  const value = current === "dark" ? "dark" : "light";

  return (
    <ToggleGroup
      variant="outline"
      size="sm"
      spacing={0}
      value={[value]}
      onValueChange={(next) => {
        const theme = next[next.length - 1];
        if (theme === "light" || theme === "dark") setTheme(theme);
      }}
      aria-label="Color theme"
    >
      <ToggleGroupItem value="light" aria-label="Light mode">
        <Sun className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="dark" aria-label="Dark mode">
        <Moon className="size-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
