"use client";
import React, { useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteSong } from "../../store/songsSlice";
import {
  Box,
  Typography,
  IconButton,
  Button,
  TextField,
  Select,
  MenuItem,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Link from "next/link";
import { RootState } from "../../store/store";

export default function SongList() {
  const user = useSelector((s: RootState) => s.auth.user);
  const songs = useSelector((s: RootState) => s.songs.songs);
  const dispatch = useDispatch();

  const [query, setQuery] = useState("");
  const [singerFilter, setSingerFilter] = useState("");
  const [alphaFilter, setAlphaFilter] = useState("");
  const [yearFrom, setYearFrom] = useState<number | undefined>();
  const [yearTo, setYearTo] = useState<number | undefined>();

  const userSongs = useMemo(() => {
    return songs.filter((s) => s.userId === user?.id);
  }, [songs, user?.id]);

  const singers = useMemo(() => {
    return Array.from(new Set(userSongs.map((s) => s.singer))).sort();
  }, [userSongs]);

  const filtered = useMemo(() => {
    const copy = [...userSongs]; 
    return copy
      .filter((s) => {
        if (
          query &&
          !s.title.toLowerCase().includes(query.toLowerCase()) &&
          !s.album?.toLowerCase().includes(query.toLowerCase())
        )
          return false;
        if (singerFilter && s.singer !== singerFilter) return false;
        if (alphaFilter && !s.title.toLowerCase().startsWith(alphaFilter.toLowerCase()))
          return false;
        if (yearFrom && s.year < yearFrom) return false;
        if (yearTo && s.year > yearTo) return false;
        return true;
      })
      .sort((a, b) => a.title.localeCompare(b.title));
  }, [userSongs, query, singerFilter, alphaFilter, yearFrom, yearTo]);

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">My Songs</Typography>
        <Link href="/songs/add" passHref>
          <Button variant="contained">Add New Song</Button>
        </Link>
      </Box>

      <Box display="flex" gap={2} mb={2} flexWrap="wrap">
        <TextField
          label="Search title or album"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Select
          value={singerFilter}
          displayEmpty
          onChange={(e) => setSingerFilter(e.target.value as string)}
        >
          <MenuItem value="">All Singers</MenuItem>
          {singers.map((s) => (
            <MenuItem key={s} value={s}>
              {s}
            </MenuItem>
          ))}
        </Select>
        <Select
          value={alphaFilter}
          displayEmpty
          onChange={(e) => setAlphaFilter(e.target.value as string)}
        >
          <MenuItem value="">A..Z</MenuItem>
          {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => (
            <MenuItem key={letter} value={letter}>
              {letter}
            </MenuItem>
          ))}
        </Select>
        <TextField
          label="Year from"
          type="number"
          value={yearFrom ?? ""}
          onChange={(e) =>
            setYearFrom(e.target.value ? Number(e.target.value) : undefined)
          }
        />
        <TextField
          label="Year to"
          type="number"
          value={yearTo ?? ""}
          onChange={(e) =>
            setYearTo(e.target.value ? Number(e.target.value) : undefined)
          }
        />
      </Box>

      <Box
        display="grid"
        gridTemplateColumns="repeat(auto-fit, minmax(260px, 1fr))"
        gap={2}
      >
        {filtered.length === 0 && (
          <Typography color="text.secondary">No songs found.</Typography>
        )}
        {filtered.map((song) => (
          <Box key={song.id} className="card">
            <Typography variant="h6">{song.title}</Typography>
            <Typography variant="body2">
              {song.singer} • {song.year}
            </Typography>
            <Box mt={1} display="flex" gap={1}>
              <IconButton aria-label="play" onClick={() => {}}>
                <PlayArrowIcon />
              </IconButton>
              <Link href={`/songs/${song.id}/edit`}>
                <IconButton>
                  <EditIcon />
                </IconButton>
              </Link>
              <IconButton
                onClick={() => {
                  if (confirm("Delete song?")) dispatch(deleteSong(song.id));
                }}
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
