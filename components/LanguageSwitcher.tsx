"use client";
import { Button, Menu, MenuItem } from "@mui/material";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { locales } from "@/i18n/config";

interface LanguageSwitcherProps {
  currentLocale: string;
}

export default function LanguageSwitcher({
  currentLocale,
}: LanguageSwitcherProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const router = useRouter();
  const params = useParams();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const switchLanguage = (newLocale: string) => {
    const currentPath = window.location.pathname;
    const newPath = currentPath.replace(`/${currentLocale}`, `/${newLocale}`);
    router.push(newPath);
    handleClose();
  };

  const languageNames: Record<string, string> = {
    en: "English",
    ar: "العربية",
  };

  return (
    <div>
      <Button onClick={handleClick} color="inherit" sx={{ minWidth: "auto" }}>
        {languageNames[currentLocale] || currentLocale}
      </Button>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        {locales.map((locale) => (
          <MenuItem
            key={locale}
            onClick={() => switchLanguage(locale)}
            selected={locale === currentLocale}
          >
            {languageNames[locale]}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}
