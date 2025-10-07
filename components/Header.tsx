"use client";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  IconButton,
  useScrollTrigger,
  Slide,
} from "@mui/material";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";

interface Props {
  window?: () => Window;
  children: React.ReactElement;
}

function HideOnScroll(props: Props) {
  const { children, window } = props;
  const trigger = useScrollTrigger({
    target: window ? window() : undefined,
  });

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

export default function Header() {
  const t = useTranslations("Header");
  const params = useParams();
  const locale = params.locale as string;

  const navItems = [
    { key: "home", href: `/${locale}` },
    { key: "features", href: `/${locale}#features` },
    { key: "pricing", href: `/${locale}#pricing` },
    { key: "contact", href: `/${locale}#contact` },
  ];

  return (
    <HideOnScroll>
      <AppBar position="sticky">
        <Toolbar>
          <Container
            maxWidth="lg"
            sx={{ display: "flex", alignItems: "center" }}
          >
            <Typography
              variant="h6"
              component="div"
              sx={{ flexGrow: 1, fontWeight: "bold" }}
            >
              Logo
            </Typography>

            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                gap: 2,
                alignItems: "center",
              }}
            >
              {navItems.map((item) => (
                <Button
                  key={item.key}
                  color="inherit"
                  component={Link}
                  href={item.href}
                >
                  {t(item.key)}
                </Button>
              ))}
            </Box>

            <Box sx={{ display: "flex", gap: 1, alignItems: "center", ml: 2 }}>
              <Button color="inherit" variant="outlined">
                {t("login")}
              </Button>
              <Button color="primary" variant="contained">
                {t("signup")}
              </Button>
              <LanguageSwitcher currentLocale={locale} />
            </Box>
          </Container>
        </Toolbar>
      </AppBar>
    </HideOnScroll>
  );
}
