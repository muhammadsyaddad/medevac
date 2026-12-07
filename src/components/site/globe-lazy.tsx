"use client";

import dynamic from "next/dynamic";

function GlobeFallback() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-[8%] top-[8%] aspect-square rounded-full bg-[radial-gradient(circle_at_40%_30%,#123a6b,#0b1f3a_60%,#050d1a)] shadow-[0_0_80px_10px_rgb(56_189_248/0.25)]"
    />
  );
}

export const GlobeLazy = dynamic(() => import("./globe-canvas"), {
  ssr: false,
  loading: GlobeFallback,
});
