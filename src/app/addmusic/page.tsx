"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Box, TextField, Button, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import { RootState } from "../store/store";
import { addSong } from "../store/songsSlice";

type SongForm = {
  title: string;
  singer: string;
  album: string;
  year: number;
  audioFile?: File;
  albumCover?: File;
};

export default function AddSongPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const user = useSelector((s: RootState) => s.auth.user);
  const { register, handleSubmit, reset } = useForm<SongForm>();

  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | undefined>(undefined);

  const [albumCoverFile, setAlbumCoverFile] = useState<File | null>(null);
  const [albumCoverUrl, setAlbumCoverUrl] = useState<string | undefined>(undefined);

  const handleAudioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setAudioFile(file);
    setAudioUrl(file ? URL.createObjectURL(file) : undefined);
  };

  const handleAlbumCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setAlbumCoverFile(file);
    setAlbumCoverUrl(file ? URL.createObjectURL(file) : undefined);
  };

  const onSubmit = (data: SongForm) => {
    if (!user) {
      alert("You must be logged in to add songs");
      router.push("/login");
      return;
    }

    const song = {
      id: uuidv4(),
      userId: user.id,
      ...data,
      audioUrl: audioUrl ?? undefined,
      albumCoverUrl: albumCoverUrl ?? undefined,
    };

    dispatch(addSong(song));
    alert("Song added successfully!");
    reset();
    setAudioFile(null);
    setAudioUrl(undefined);
    setAlbumCoverFile(null);
    setAlbumCoverUrl(undefined);
    router.push("/music");
  };

  return (
    <Box className="card" sx={{ maxWidth: 480, mx: "auto" }}>
      <Typography variant="h5" gutterBottom>
        Add New Song
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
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

        {/* Audio File input */}
        <TextField
          label="Audio File"
          type="file"
          fullWidth
          margin="normal"
          InputLabelProps={{ shrink: true }}
          inputProps={{ accept: "audio/*" }}
          onChange={handleAudioChange}
        />
        {audioUrl && (
          <audio
            controls
            src={audioUrl}
            style={{ width: "100%", marginBottom: "16px" }}
          />
        )}

        {/* Album Cover input */}
        <TextField
          label="Album Cover"
          type="file"
          fullWidth
          margin="normal"
          InputLabelProps={{ shrink: true }}
          inputProps={{ accept: "image/*" }}
          onChange={handleAlbumCoverChange}
        />
        {albumCoverUrl && (
          <Box sx={{ mt: 1, mb: 2 }}>
            <img
              src={albumCoverUrl}
              alt="Album Cover Preview"
              style={{ width: "100%", maxHeight: 300, objectFit: "cover", borderRadius: 8 }}
            />
          </Box>
        )}

        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Save Song
        </Button>
      </form>
    </Box>
  );
}
