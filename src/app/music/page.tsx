"use client"; // ✅ needed so we can use dynamic imports with ssr:false

import dynamic from "next/dynamic";

// ✅ Dynamically import client-only component (Redux + hooks)
const MusicClient = dynamic(() => import("./MusicClient"), { ssr: false });

export default function Page() {
  return <MusicClient />;
}
