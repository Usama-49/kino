"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { ShieldAlert, LifeBuoy, Mail, MessageCircle, X, ExternalLink } from "lucide-react";

const SUPPORT_EMAIL = "usamahere49@gmail.com";
const SUPPORT_PHONE_DISPLAY = "+92 337 9711200";
const SUPPORT_WHATSAPP_NUMBER = "923379711200";
const DEFAULT_MESSAGE = "Hey Usama, I am contacting you regarding Kino.";

const emptySubscribe = () => () => {};
const getClientYear = () => String(new Date().getFullYear());
const getServerYear = () => "2026";

export default function Footer() {
  const [activeModal, setActiveModal] = useState<"privacy" | "support" | null>(null);
  const year = useSyncExternalStore(emptySubscribe, getClientYear, getServerYear);

  const encodedMessage = encodeURIComponent(DEFAULT_MESSAGE);
  const encodedSubject = encodeURIComponent("Kino Support Inquiry");

  const whatsappUrl = `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodedMessage}`;
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${SUPPORT_EMAIL}&su=${encodedSubject}&body=${encodedMessage}`;

  // Close active modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModal(null);
      }
    };

    if (activeModal) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModal]);

  return (
    <>
      <footer className="mt-auto w-full border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 md:px-8">
          {/* Left: Clean Tagline & Dynamic Copyright Year */}
          <div className="flex flex-col items-center gap-1.5 sm:items-start">
            <p className="text-xs font-medium text-slate-400">
              Kino <span className="text-slate-600">•</span> Community Video Hub
            </p>
            <p className="text-[11px] text-slate-500">
              © {year} Kino. Watch &amp; share community media responsibly.
            </p>
          </div>

          {/* Right: Policy & Support Triggers */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveModal("privacy")}
              className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-semibold text-slate-300 transition-all duration-200 hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-300 active:scale-95 cursor-pointer"
            >
              <ShieldAlert className="h-3.5 w-3.5 text-amber-400" />
              <span>Privacy &amp; Content Policy</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveModal("support")}
              className="flex items-center gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-2 text-xs font-semibold text-indigo-300 transition-all duration-200 hover:border-indigo-400/60 hover:bg-indigo-500/20 hover:text-white active:scale-95 cursor-pointer"
            >
              <LifeBuoy className="h-3.5 w-3.5 text-indigo-400" />
              <span>Support</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Privacy & Content Policy Modal */}
      {activeModal === "privacy" && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
          />

          <div className="relative z-10 w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
              <ShieldAlert className="h-5 w-5" />
            </div>

            <h3 id="privacy-modal-title" className="text-lg font-bold text-white">
              Privacy &amp; Content Policy
            </h3>

            <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-300">
              <p>
                <span className="font-semibold text-amber-300">Strict Zero-Tolerance Policy:</span>{" "}
                Uploading adult, NSFW, sexually explicit, violent, or any illegal content is
                strictly prohibited on Kino. We do not encourage or permit anything of this nature
                on our platform.
              </p>
              <p className="text-slate-400">
                Any media violating these guidelines will be removed immediately, and associated
                accounts may be permanently restricted.
              </p>
              <p className="text-slate-400">
                <span className="font-semibold text-slate-200">Account Privacy:</span> We
                authenticate securely via Google OAuth and only store your email address to
                associate and manage your uploaded videos.
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-95 cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Support Modal */}
      {activeModal === "support" && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
          />

          <div className="relative z-10 w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
              <LifeBuoy className="h-5 w-5" />
            </div>

            <h3 id="support-modal-title" className="text-lg font-bold text-white">
              Contact Kino Support
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Need help, want to report content, or have feedback? Reach out directly via WhatsApp
              or Email with a pre-filled message.
            </p>

            <div className="mt-5 flex flex-col gap-3">
              {/* WhatsApp Option */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 transition-all duration-200 hover:border-emerald-400/60 hover:bg-emerald-500/20"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Chat on WhatsApp</p>
                    <p className="text-[11px] text-emerald-300/90">{SUPPORT_PHONE_DISPLAY}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-emerald-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Email Option (Opens Gmail Compose in a New Tab) */}
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-3.5 transition-all duration-200 hover:border-indigo-400/60 hover:bg-indigo-500/20"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Send an Email</p>
                    <p className="text-[11px] text-indigo-300/90">{SUPPORT_EMAIL}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-indigo-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
