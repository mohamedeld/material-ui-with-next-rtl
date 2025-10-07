"use client";
import { Container, Typography, Button, Box, Grid } from "@mui/material";
import { useTranslations } from "next-intl";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <Box
      sx={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        py: 12,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography
              variant="h1"
              component="h1"
              gutterBottom
              sx={{
                fontWeight: "bold",
                fontSize: { xs: "2.5rem", md: "3.5rem" },
              }}
            >
              {t("title")}
            </Typography>
            <Typography
              variant="h5"
              component="p"
              gutterBottom
              sx={{
                mb: 4,
                opacity: 0.9,
                fontSize: { xs: "1.1rem", md: "1.25rem" },
              }}
            >
              {t("subtitle")}
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Button
                variant="contained"
                size="large"
                sx={{
                  bgcolor: "white",
                  color: "primary.main",
                  "&:hover": {
                    bgcolor: "grey.100",
                  },
                  px: 4,
                  py: 1.5,
                }}
              >
                {t("cta")}
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<PlayArrowIcon />}
                sx={{
                  borderColor: "white",
                  color: "white",
                  "&:hover": {
                    borderColor: "grey.300",
                    bgcolor: "rgba(255,255,255,0.1)",
                  },
                  px: 4,
                  py: 1.5,
                }}
              >
                {t("demo")}
              </Button>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                width: "100%",
                height: 400,
                bgcolor: "rgba(255,255,255,0.1)",
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography variant="h6" sx={{ opacity: 0.8 }}>
                Hero Image/Illustration
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
