
import React from "react";
import { Box, Typography, Paper } from "@mui/material";

export default function AuthLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#071024",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Roboto, sans-serif",
      }}
    >
      <Paper
        elevation={4}
        sx={{
          width: 400,
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h5"
          mb={3}
          align="center"
          fontWeight={600}
          color="primary"
        >
          {title}
        </Typography>
        {children}
      </Paper>
    </Box>
  );
}
