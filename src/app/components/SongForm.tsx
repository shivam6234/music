"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { Box, TextField, Button } from "@mui/material";

type SongFormData = {
  title: string;
  singer: string;
  album?: string;
  year: number;
  duration?: string; // input is string
  audioUrl?: string;
  genre?: string;
};

type Props = {
  initial?: Partial<SongFormData>;
  onSubmit: (data: SongFormData) => void;
};

export default function SongForm({ initial = {}, onSubmit }: Props) {
  const { register, handleSubmit, reset } = useForm<SongFormData>({
    defaultValues: initial,
  });

  const handle = (data: SongFormData) => {
    onSubmit(data);
    reset();
  };

  return (
    <Box component="form" onSubmit={handleSubmit(handle)}>
      <TextField
        label="Title"
        fullWidth
        margin="normal"
        {...register("title", { required: true })}
      />
      <TextField
        label="Singer"
        fullWidth
        margin="normal"
        {...register("singer", { required: true })}
      />
      <TextField
        label="Album"
        fullWidth
        margin="normal"
        {...register("album")}
      />
      <TextField
        label="Year"
        type="number"
        fullWidth
        margin="normal"
        {...register("year", { required: true, valueAsNumber: true })}
      />
      
     
      <Button variant="contained" type="submit" sx={{ mt: 2 }}>
        Save Song
      </Button>
    </Box>
  );
}
