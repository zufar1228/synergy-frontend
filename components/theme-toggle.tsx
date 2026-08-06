/**
 * @file theme-toggle.tsx
 * @purpose Theme switcher button (light/dark/system)
 * @usedBy SiteHeader
 * @deps next-themes, DropdownMenu UI
 * @exports ThemeToggle
 * @sideEffects Toggles theme preference
 */

// frontend/components/theme-toggle.tsx
"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { ThemeSwitcher } from "@/components/ui/shadcn-io/theme-switcher";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [mounted, setMounted] = React.useState(false);
  const { theme, setTheme } = useTheme();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-8 w-[72px] rounded-base border-2 border-border" />;
  }

  return (
    <Button
      variant="neutral"
      size="sm"
      className="h-8 px-1"
      aria-label="Toggle tema"
      asChild
    >
      <div>
        <ThemeSwitcher
          value={theme as "light" | "dark" | "system"}
          onChange={setTheme}
        />
      </div>
    </Button>
  );
}
