"use client";

import React, { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Box,
  Typography,
  IconButton,
  Button,
  TextField,
  Select,
  MenuItem,
  Card,
  CardContent,
  Paper,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { RootState } from "../store/store";
import { deleteSong } from "../store/songsSlice";
import Player from "../components/Player";

export default function MusicClient() {
  const user = useSelector((state: RootState) => state.auth.user);
  const songs = useSelector((state: RootState) => state.songs.songs);
  const dispatch = useDispatch();

  const [query, setQuery] = useState("");
  const [singerFilter, setSingerFilter] = useState("");
  const [alphaFilter, setAlphaFilter] = useState("");
  const [yearFrom, setYearFrom] = useState<number | undefined>();
  const [yearTo, setYearTo] = useState<number | undefined>();
  const [playerOpen, setPlayerOpen] = useState(false);
  const [currentUrl, setCurrentUrl] = useState<string | undefined>();

  const handlePlay = (url?: string) => {
    setCurrentUrl(url);
    setPlayerOpen(true);
  };
  const handleClosePlayer = () => {
    setPlayerOpen(false);
    setCurrentUrl(undefined);
  };

  const userSongs = useMemo(() => {
    if (!user) return [];
    return songs.filter((s) => s.userId === user.id);
  }, [songs, user]);

  const singers = useMemo(() => {
    return Array.from(new Set(userSongs.map((s) => s.singer))).sort();
  }, [userSongs]);

  const filtered = useMemo(() => {
    return userSongs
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

  const handleDelete = (id: string) => {
    if (confirm("Delete song?")) {
      dispatch(deleteSong(id));
    }
  };

  if (!user) {
    return (
      <Box textAlign="center" mt={10}>
        <Typography variant="h6">Please log in to view your songs.</Typography>
        <Link href="/login">
          <Button variant="contained" sx={{ mt: 2 }}>
            Go to Login
          </Button>
        </Link>
      </Box>
    );
  }

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    hover: { scale: 1.05, boxShadow: "0px 12px 25px rgba(0,0,0,0.2)" },
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>

      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap">
        <Typography variant="h5" sx={{ mb: { xs: 2, md: 0 }, fontWeight: 600 }}>My Music Library</Typography>
        <Link href="/addmusic" passHref>
          <Button variant="contained" color="primary" sx={{ borderRadius: 2, px: 3 }}>Add New Song</Button>
        </Link>
      </Box>


      <Paper sx={{ p: 2, mb: 3, display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center", boxShadow: 2 }}>
        <TextField
          label="Search title or album"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          size="small"
          sx={{ minWidth: 160 }}
        />
        <Select
          value={singerFilter}
          displayEmpty
          onChange={(e) => setSingerFilter(e.target.value as string)}
          size="small"
          sx={{ minWidth: 140 }}
        >
          <MenuItem value="">All Singers</MenuItem>
          {singers.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </Select>
        <Select
          value={alphaFilter}
          displayEmpty
          onChange={(e) => setAlphaFilter(e.target.value as string)}
          size="small"
          sx={{ minWidth: 100 }}
        >
          <MenuItem value="">A..Z</MenuItem>
          {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => <MenuItem key={letter} value={letter}>{letter}</MenuItem>)}
        </Select>
        <TextField
          label="Year from"
          type="number"
          value={yearFrom ?? ""}
          onChange={(e) => setYearFrom(e.target.value ? Number(e.target.value) : undefined)}
          size="small"
          sx={{ maxWidth: 100 }}
        />
        <TextField
          label="Year to"
          type="number"
          value={yearTo ?? ""}
          onChange={(e) => setYearTo(e.target.value ? Number(e.target.value) : undefined)}
          size="small"
          sx={{ maxWidth: 100 }}
        />
      </Paper>


      <motion.div
        className="song-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}
      >
        {filtered.length === 0 ? (
          <Typography color="text.secondary" sx={{ gridColumn: "1/-1", textAlign: "center" }}>No songs found.</Typography>
        ) : (
          filtered.map((song) => (
            <motion.div key={song.id} variants={cardVariants} whileHover="hover">
              <Card sx={{ borderRadius: 3, overflow: "hidden", cursor: "pointer", position: "relative" }}>
          
                {song.albumCoverUrl && (
                  <Box sx={{ position: "relative", height: 200 }}>
                    <Image src={song.albumCoverUrl} alt={song.album || song.title} fill style={{ objectFit: "cover" }} />
                    <Box sx={{
                      position: "absolute", top: 0, left: 0, width: "100%", height: "100%",
                      background: "linear-gradient(to top, rgba(0,0,0,0.5), rgba(0,0,0,0))"
                    }} />
                    <IconButton
                      onClick={() => handlePlay(song.audioUrl)}
                      sx={{
                        position: "absolute", bottom: 12, right: 12,
                        color: "white", bgcolor: "primary.main",
                        "&:hover": { bgcolor: "primary.dark", transform: "scale(1.2)" },
                        transition: "all 0.3s",
                        width: 50,
                        height: 50,
                      }}
                    >
                      <PlayArrowIcon fontSize="large" />
                    </IconButton>
                  </Box>
                )}
                <CardContent>
                  <Typography variant="h6" noWrap sx={{ fontWeight: 600 }}>{song.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{song.singer} • {song.year}</Typography>
                  <Box mt={1} display="flex" gap={1} flexWrap="wrap">
                    <Link href={`/editmusic/${song.id}`} passHref>
                      <Button size="small" color="info" variant="outlined" startIcon={<EditIcon />} sx={{ borderRadius: 2 }}>Edit</Button>
                    </Link>
                    <Button size="small" color="error" variant="outlined" startIcon={<DeleteIcon />} sx={{ borderRadius: 2 }} onClick={() => handleDelete(song.id)}>Delete</Button>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </motion.div>

      <Player open={playerOpen} url={currentUrl} onClose={handleClosePlayer} />
    </Box>
  );
}
