"use client";
import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import MusicNoteIcon from "@mui/icons-material/MusicNote";

interface PlayerProps {
  open: boolean;
  url?: string;
  onClose: () => void;
}

export default function Player({ open, url, onClose }: PlayerProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 3,
          p: 2,
          background:
            "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontWeight: 600,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <MusicNoteIcon color="primary" />
          <Typography variant="h6">Now Playing</Typography>
        </Box>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 3,
          py: 3,
        }}
      >
        {url ? (
          <audio
            controls
            style={{
              width: "100%",
              borderRadius: 10,
              outline: "none",
              boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
            }}
            src={url}
          />
        ) : (
          <Typography variant="body1" color="textSecondary">
            No audio URL provided
          </Typography>
        )}
      </DialogContent>
    </Dialog>
  );
}
