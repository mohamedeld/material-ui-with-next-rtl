"use client";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
} from "@mui/material";
import { useTranslations } from "next-intl";
import SpeedIcon from "@mui/icons-material/Speed";
import LanguageIcon from "@mui/icons-material/Language";
import TranslateIcon from "@mui/icons-material/Translate";
import DevicesIcon from "@mui/icons-material/Devices";

export default function Features() {
  const t = useTranslations("Features");

  const features = [
    {
      icon: <SpeedIcon sx={{ fontSize: 40 }} />,
      title: t("feature1.title"),
      description: t("feature1.description"),
    },
    {
      icon: <LanguageIcon sx={{ fontSize: 40 }} />,
      title: t("feature2.title"),
      description: t("feature2.description"),
    },
    {
      icon: <TranslateIcon sx={{ fontSize: 40 }} />,
      title: t("feature3.title"),
      description: t("feature3.description"),
    },
    {
      icon: <DevicesIcon sx={{ fontSize: 40 }} />,
      title: t("feature4.title"),
      description: t("feature4.description"),
    },
  ];

  return (
    <Box id="features" sx={{ py: 12, bgcolor: "background.default" }}>
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          component="h2"
          textAlign="center"
          gutterBottom
          sx={{ mb: 2 }}
        >
          {t("title")}
        </Typography>
        <Typography
          variant="h5"
          component="p"
          textAlign="center"
          color="text.secondary"
          sx={{ mb: 8, maxWidth: 600, mx: "auto" }}
        >
          {t("subtitle")}
        </Typography>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Card
                sx={{
                  height: "100%",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: 4,
                  },
                }}
              >
                <CardContent sx={{ p: 4, textAlign: "center" }}>
                  <Box
                    sx={{
                      color: "primary.main",
                      mb: 2,
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" component="h3" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
