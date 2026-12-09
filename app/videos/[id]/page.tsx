"use client";

import { useEffect, useRef, useState, use, Suspense } from "react";
import { Video as IKVideo } from "@imagekit/next";
import { Loader2, ArrowLeft, User } from "lucide-react";
import Link from "next/link";
import { IVideo } from "@/app/components/Videos";

function VideoDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [video, setVideo] = useState<IVideo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const playerWrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    async function fetchVideo() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`/api/video/${id}`);
        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          throw new Error(data.error || "Failed to load video");
        }

        setVideo(data as IVideo);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unexpected error occurred loading the video.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchVideo();
  }, [id]);

  // Only pause on unmount—keep src intact so playback always works
  useEffect(() => {
    const wrapper = playerWrapperRef.current;

    return () => {
      const videoEl = wrapper?.querySelector("video");
      if (videoEl) {
        videoEl.pause();
      }
    };
  }, []);

  const pausePlayer = () => {
    const videoEl = playerWrapperRef.current?.querySelector("video");
    videoEl?.pause();
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (error || !video) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-sm font-medium text-red-400">{error || "Video not found"}</p>
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition-all duration-200 hover:border-indigo-500/40 hover:bg-zinc-900 hover:text-white active:scale-95"
        >
          <ArrowLeft className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-indigo-400" />
          <span>Back to Feed</span>
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <Link
        href="/"
        onClick={pausePlayer}
        className="group mb-6 inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition-all duration-200 hover:border-indigo-500/40 hover:bg-zinc-900 hover:text-white active:scale-95"
      >
        <ArrowLeft className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-indigo-400" />
        <span>Back to Feed</span>
      </Link>

      <div
        ref={playerWrapperRef}
        className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 p-2 shadow-2xl"
      >
        <IKVideo
          urlEndpoint={process.env.NEXT_PUBLIC_URL_ENDPOINT}
          src={video.videoUrl}
          controls={video.controls ?? true}
          className="aspect-video w-full rounded-lg object-contain"
        />
      </div>

      <div className="mt-6">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">{video.title}</h1>

        <div className="mt-2 flex items-center gap-1.5 text-sm font-medium text-indigo-400">
          <User className="h-4 w-4" />
          <span>{video.user?.email || "Unknown Uploader"}</span>
        </div>

        <p className="mt-3 text-zinc-400">{video.description || "No description provided."}</p>

        <span className="mt-4 block text-xs text-zinc-500">
          Uploaded on{" "}
          {new Date(video.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      </div>
    </main>
  );
}

export default function VideoDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      }
    >
      <VideoDetailContent params={params} />
    </Suspense>
  );
}
