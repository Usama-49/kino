"use client";

import { useState, useEffect } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { toast } from "react-toastify";
import { ShieldCheck, Sparkles, Loader2, ArrowLeft } from "lucide-react";
import { FcGoogle } from "react-icons/fc";

const LoginPage = () => {
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Reset button state if the user hits the browser Back button from Google OAuth (bfcache restore)
  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setIsRedirecting(false);
      }
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      setIsRedirecting(true);
      await signIn("google", { callbackUrl: "/" });
    } catch {
      setIsRedirecting(false);
      toast.error("Could not start Google sign-in. Please try again.");
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950 px-4 py-12">
      {/* Ambient background glow accents */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-3xl" />

      {/* Main Glassmorphism Card */}
      <div className="relative w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/65 p-8 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-slate-700/80">
        {/* Top Badge + Heading */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            <span>OAuth 2.0 Sign-In</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white">Welcome to Kino</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Sign in with your Google account to access your workspace. New users get set up
            automatically.
          </p>
        </div>

        {/* Primary Google OAuth Button */}
        <div className="relative w-full">
          <span
            className="absolute -top-2.5 right-3 z-10 rounded-full bg-linear-to-r from-blue-500 to-indigo-500 px-2.5 py-0.5
            text-[10px] font-bold uppercase tracking-wider text-white shadow-md shadow-indigo-500/30 ring-1 ring-white/20"
          >
            Instant Access
          </span>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isRedirecting}
            className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl border border-slate-700/80
            bg-linear-to-b from-slate-800/90 to-slate-900/90 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/30
            transition-all duration-200 hover:border-indigo-500/60 hover:from-slate-800 hover:to-slate-800/90 hover:shadow-indigo-500/15
            active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {/* Subtle glossy sweep */}
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

            {isRedirecting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin text-indigo-400" />
                <span>Redirecting to Google...</span>
              </>
            ) : (
              <>
                <FcGoogle className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                <span>Continue with Google</span>
              </>
            )}
          </button>
        </div>

        {/* Info Strip */}
        <div className="mt-6 rounded-xl border border-slate-800/90 bg-slate-950/60 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <div className="text-xs leading-relaxed text-slate-400">
              <span className="font-semibold text-slate-200">No passwords to manage.</span>{" "}
              Authentication and email verification are handled securely through Google OAuth.
            </div>
          </div>
        </div>

        {/* Footer Link */}
        <div className="mt-6 flex items-center justify-center border-t border-slate-800/80 pt-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
