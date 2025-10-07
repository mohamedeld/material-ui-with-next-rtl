"use client";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { getTheme } from "@/lib/theme";
import { NextIntlClientProvider } from "next-intl";
import { useParams } from "next/navigation";

interface ProvidersProps {
  children: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  messages: any;
}

export function Providers({ children, messages }: ProvidersProps) {
  const params = useParams();
  const locale = params.locale as string;
  const direction = locale === "ar" ? "rtl" : "ltr";
  const theme = getTheme(direction);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div dir={direction}>{children}</div>
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}
