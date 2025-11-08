"use client"; // ✅ mark as client so we can use dynamic({ ssr: false })

import dynamic from "next/dynamic";

// ✅ Dynamically import client-only component safely
const EditSong = dynamic(() => import("./EditSongClient"), { ssr: false });

export default function Page() {
  return <EditSong />;
}
