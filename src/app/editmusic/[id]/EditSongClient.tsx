"use client";

import React from "react";
import { useRouter, useParams } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { Box, Typography } from "@mui/material";
import { RootState } from "@/app/store/store";
import { Song } from "@/app/types";
import { updateSong } from "@/app/store/songsSlice";
import SongForm from "@/app/components/SongForm";

type SongFormData = {
  title: string;
  singer: string;
  album?: string;
  year: number;
  duration?: string;
  audioUrl?: string;
};

export default function EditSongClient() {
  const router = useRouter();
  const { id } = useParams();
  const dispatch = useDispatch();
  const songs = useSelector((s: RootState) => s.songs.songs);

  const song = songs.find((s) => s.id === id);

  if (!song) return <Typography>Song not found</Typography>;

  const handleSubmit = (data: SongFormData) => {
    const updatedSong: Song = {
      ...song,
      ...data,
      duration: data.duration ? Number(data.duration) : undefined,
    };

    dispatch(updateSong(updatedSong));
    alert("Song updated successfully!");
    router.push("/music");
  };

  return (
    <Box className="card" sx={{ maxWidth: 700, mx: "auto", mt: 4 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Edit Song
      </Typography>
      <SongForm
        initial={{
          title: song.title,
          singer: song.singer,
          album: song.album,
          year: song.year,
          duration: song.duration ? String(song.duration) : "",
          audioUrl: song.audioUrl,
        }}
        onSubmit={handleSubmit}
      />
    </Box>
  );
}
