"use client";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { useTranslations } from "next-intl";
import CheckIcon from "@mui/icons-material/Check";

export default function Pricing() {
  const t = useTranslations("Pricing");

  const plans = [
    {
      name: t("basic.name"),
      price: t("basic.price"),
      features: t("basic.features"),
      popular: false,
    },
    {
      name: t("pro.name"),
      price: t("pro.price"),
      features: t("pro.features"),
      popular: true,
    },
    {
      name: t("enterprise.name"),
      price: t("enterprise.price"),
      features: t("enterprise.features"),
      popular: false,
    },
  ];

  return (
    <Box id="pricing" sx={{ py: 12 }}>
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

        <Grid container spacing={4} alignItems="flex-end">
          {plans?.map((plan, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  position: "relative",
                  border: plan.popular ? "2px solid" : "1px solid",
                  borderColor: plan.popular ? "primary.main" : "divider",
                  transform: plan.popular ? "scale(1.05)" : "scale(1)",
                }}
              >
                {plan.popular && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: -12,
                      left: "50%",
                      transform: "translateX(-50%)",
                      bgcolor: "primary.main",
                      color: "white",
                      px: 2,
                      py: 0.5,
                      borderRadius: 2,
                      fontSize: "0.875rem",
                      fontWeight: "bold",
                    }}
                  >
                    Most Popular
                  </Box>
                )}
                <CardContent sx={{ p: 4, textAlign: "center" }}>
                  <Typography variant="h5" component="h3" gutterBottom>
                    {plan.name}
                  </Typography>
                  <Typography
                    variant="h3"
                    component="div"
                    gutterBottom
                    sx={{ my: 2 }}
                  >
                    {plan.price}
                    <Typography
                      variant="h6"
                      component="span"
                      color="text.secondary"
                    >
                      /month
                    </Typography>
                  </Typography>

                  <Button
                    variant={plan.popular ? "contained" : "outlined"}
                    fullWidth
                    size="large"
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
