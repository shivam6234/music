import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Song } from "../types";
import { v4 as uuidv4 } from "uuid";

type SongsState = { songs: Song[] };

const persisted = typeof window !== "undefined" && localStorage.getItem("songs")
    ? JSON.parse(localStorage.getItem("songs")!)
    : [];

const initialState: SongsState = { songs: persisted };

const songsSlice = createSlice({
    name: "songs",
    initialState,
    reducers: {
        addSong: (state, action: PayloadAction<Omit<Song, "id" | "createdAt">>) => {
            const song: Song = {
                ...action.payload,
                id: uuidv4(),
                createdAt: new Date().toISOString()
            };
            state.songs.push(song);
            localStorage.setItem("songs", JSON.stringify(state.songs));
        },
        updateSong: (state, action: PayloadAction<Song>) => {
            const idx = state.songs.findIndex(s => s.id === action.payload.id);
            if (idx !== -1) state.songs[idx] = action.payload;
            localStorage.setItem("songs", JSON.stringify(state.songs));
        },
        deleteSong: (state, action: PayloadAction<string>) => {
            state.songs = state.songs.filter(s => s.id !== action.payload);
            localStorage.setItem("songs", JSON.stringify(state.songs));
        }
    }
});

export const { addSong, updateSong, deleteSong } = songsSlice.actions;
export default songsSlice.reducer;
