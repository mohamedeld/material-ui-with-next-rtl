"use client";
import { Container, Typography, Box, Link } from "@mui/material";
import Grid from "@mui/material/Grid";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "primary.main",
        color: "white",
        py: 6,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>
              Your Company
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
              {t("description")}
            </Typography>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography variant="h6" gutterBottom>
              {t("links")}
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Link href="#" color="inherit" underline="hover">
                Home
              </Link>
              <Link href="#features" color="inherit" underline="hover">
                Features
              </Link>
              <Link href="#pricing" color="inherit" underline="hover">
                Pricing
              </Link>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography variant="h6" gutterBottom>
              {t("contact")}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Email: info@example.com
              <br />
              Phone: +1 (555) 123-4567
            </Typography>
          </Grid>
        </Grid>
        <Box
          sx={{
            borderTop: "1px solid",
            borderColor: "primary.light",
            mt: 4,
            pt: 4,
            textAlign: "center",
          }}
        >
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            © 2025 Your Company. {t("rights")}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
