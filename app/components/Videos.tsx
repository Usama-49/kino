"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Video as IKVideo } from "@imagekit/next";
import { Loader2, Film, User, Trash2, AlertTriangle, X } from "lucide-react";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";

export interface IVideo {
  _id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  controls?: boolean;
  transformation?: {
    height: number;
    width: number;
    quality?: number;
  };
  user?: {
    _id: string;
    email: string;
  };
  createdAt: string;
}

export default function Videos() {
  const { data: session } = useSession();
  const [videos, setVideos] = useState<IVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [videoToDelete, setVideoToDelete] = useState<IVideo | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchVideos() {
      try {
        const res = await fetch("/api/video");
        if (!res.ok) {
          throw new Error("Failed to fetch videos from server");
        }
        const data: IVideo[] = await res.json();
        setVideos(data);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unexpected error occurred while fetching videos.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchVideos();
  }, []);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && videoToDelete && !deletingId) {
        setVideoToDelete(null);
      }
    };

    if (videoToDelete) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [videoToDelete, deletingId]);

  const openDeleteModal = (video: IVideo, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setVideoToDelete(video);
  };

  const handleConfirmDelete = async () => {
    if (!videoToDelete) return;

    const targetId = videoToDelete._id;
    const targetTitle = videoToDelete.title;

    setDeletingId(targetId);
    try {
      const res = await fetch(`/api/video/${targetId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to delete video");
      }

      // Remove deleted video from state immediately
      setVideos((prev) => prev.filter((v) => v._id !== targetId));
      setVideoToDelete(null);
      toast.success(`Deleted "${targetTitle}"`);
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error("Could not delete video.");
      }
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <p className="text-sm font-medium text-red-400">{error}</p>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <Film className="h-12 w-12 text-zinc-600" />
        <h2 className="mt-4 text-lg font-semibold text-zinc-200">No videos uploaded yet</h2>
        <p className="mt-1 text-sm text-zinc-400">Be the first to publish media to Kino.</p>
      </div>
    );
  }

  const isDeletingCurrent = videoToDelete ? deletingId === videoToDelete._id : false;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {videos.map((video) => {
          const isOwner = session?.user?.id === video.user?._id;
          const isThisDeleting = deletingId === video._id;

          return (
            <div
              key={video._id}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 backdrop-blur-md transition-all hover:border-zinc-700 hover:shadow-lg hover:shadow-indigo-500/10"
            >
              <Link
                href={`/videos/${video._id}`}
                className="relative aspect-video w-full overflow-hidden rounded-lg bg-zinc-950"
              >
                <IKVideo
                  urlEndpoint={process.env.NEXT_PUBLIC_URL_ENDPOINT}
                  src={video.videoUrl}
                  controls={false}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>

              <div className="mt-3 flex flex-col justify-between flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="line-clamp-1 text-base font-semibold text-zinc-100 group-hover:text-indigo-400">
                    {video.title}
                  </h3>

                  {isOwner && (
                    <button
                      type="button"
                      onClick={(e) => openDeleteModal(video, e)}
                      disabled={isThisDeleting}
                      className="p-1 text-zinc-500 hover:text-red-400 transition-colors disabled:opacity-50 cursor-pointer"
                      title="Delete video"
                      aria-label={`Delete ${video.title}`}
                    >
                      {isThisDeleting ? (
                        <Loader2 className="h-4 w-4 animate-spin text-red-400" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>

                <div className="mt-1 flex items-center gap-1.5 text-xs text-indigo-400 font-medium">
                  <User className="h-3.5 w-3.5" />
                  <span className="truncate">{video.user?.email || "Unknown Uploader"}</span>
                </div>

                <p className="mt-1.5 line-clamp-2 text-sm text-zinc-400">
                  {video.description || "No description provided."}
                </p>

                <span className="mt-3 text-xs text-zinc-500">
                  {new Date(video.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Delete Confirmation Modal */}
      {videoToDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-video-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div
            onClick={() => !isDeletingCurrent && setVideoToDelete(null)}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
          />

          {/* Modal Card */}
          <div className="relative z-10 w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-xl">
            <button
              type="button"
              disabled={isDeletingCurrent}
              onClick={() => setVideoToDelete(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200 disabled:opacity-50 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
              <AlertTriangle className="h-5 w-5" />
            </div>

            <h3 id="delete-video-modal-title" className="text-lg font-bold text-white">
              Delete this video?
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Are you sure you want to permanently remove{" "}
              <span className="font-semibold text-slate-200">
                &ldquo;{videoToDelete.title}&rdquo;
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={isDeletingCurrent}
                onClick={() => setVideoToDelete(null)}
                className="rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2 text-xs font-semibold text-slate-300 transition-all hover:border-slate-700 hover:bg-slate-800 hover:text-white disabled:opacity-50 cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isDeletingCurrent}
                onClick={handleConfirmDelete}
                className="flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-rose-600/20 transition-all hover:bg-rose-500 active:scale-95 disabled:opacity-60 cursor-pointer"
              >
                {isDeletingCurrent ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Yes, Delete</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
