"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Profile } from "@/lib/types";

type DockProps = {
  profile: Profile;
  onAboutClick?: () => void;
  onProjectsClick?: () => void;
  onCertificatesClick?: () => void;
  onContactClick?: () => void;
  onResetLayout?: () => void;
};

function DockSlot({
  label,
  href,
  onClick,
  external,
  children,
}: {
  label: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  children: React.ReactNode;
}) {
  const className =
    "dock-icon group relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[11px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1a1a] sm:h-12 sm:w-12";

  const content = (
    <>
      {children}
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#1a1a1a]/90 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
        {label}
      </span>
    </>
  );

  if (onClick) {
    return (
      <button type="button" aria-label={label} onClick={onClick} className={className}>
        {content}
      </button>
    );
  }
  if (external && href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={className}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href || "/"} aria-label={label} className={className}>
      {content}
    </Link>
  );
}

function VSCodeIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-sm" aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="10" fill="#ffffff" stroke="#e5e7eb" strokeWidth="1" />
      <path d="M32.5 10.5L19 23.2l-5.7-4.4-2.8 1.5 5 3.7-5 3.7 2.8 1.5 5.7-4.4 13.5 12.7 5-2.4V12.9l-5-2.4zm0 6.8v13.4L23.5 24l9-6.7z" fill="#007acc" />
      <path d="M32.5 10.5l5 2.4v22.2l-5 2.4V10.5z" fill="#1f9cf0" />
    </svg>
  );
}

function TerminalIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-sm" aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="10" fill="#1c1c1e" stroke="#3a3a3c" strokeWidth="1.2" />
      <path d="M12.5 17l7 7-7 7" fill="none" stroke="#34c759" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="22.5" y1="31" x2="34.5" y2="31" stroke="#f5f5f7" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

function GitHubAppIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-sm" aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="10" fill="#181717" />
      <path
        d="M24 10c-7.73 0-14 6.27-14 14 0 6.19 4.01 11.43 9.58 13.28.7.13.96-.3.96-.67v-2.37c-3.89.85-4.71-1.88-4.71-1.88-.64-1.62-1.56-2.05-1.56-2.05-1.27-.87.1-.85.1-.85 1.4.1 2.14 1.44 2.14 1.44 1.25 2.14 3.27 1.52 4.07 1.16.13-.9.49-1.52.89-1.87-3.11-.35-6.38-1.55-6.38-6.92 0-1.53.55-2.78 1.44-3.76-.14-.35-.62-1.78.14-3.71 0 0 1.18-.38 3.85 1.44a13.4 13.4 0 0 1 7 0c2.67-1.82 3.85-1.44 3.85-1.44.76 1.93.28 3.36.14 3.71.9.98 1.44 2.23 1.44 3.76 0 5.38-3.27 6.56-6.39 6.91.5.43.95 1.29.95 2.6v3.85c0 .37.25.81.96.67A14.01 14.01 0 0 0 38 24c0-7.73-6.27-14-14-14z"
        fill="#ffffff"
      />
    </svg>
  );
}

function LinkedInAppIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-sm" aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="10" fill="#0a66c2" />
      <path
        d="M15.8 19.2h4.2V34h-4.2V19.2zm2.1-6.5a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8zM22.8 19.2h4v2h.06c.56-1.06 1.93-2.18 3.97-2.18 4.24 0 5.02 2.79 5.02 6.42V34h-4.2v-7.6c0-1.81-.03-4.14-2.52-4.14-2.53 0-2.91 1.97-2.91 4V34h-4.22V19.2z"
        fill="#ffffff"
      />
    </svg>
  );
}

function NotesIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-sm" aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="10" fill="#ffffff" stroke="#e2e2e2" strokeWidth="1" />
      <path d="M3 13a10 10 0 0 1 10-10h22a10 10 0 0 1 10 10v2H3v-2z" fill="#f5c946" />
      <line x1="8" y1="21" x2="40" y2="21" stroke="#e3e3e3" strokeWidth="1.4" />
      <line x1="8" y1="28" x2="40" y2="28" stroke="#e3e3e3" strokeWidth="1.4" />
      <line x1="8" y1="35" x2="40" y2="35" stroke="#e3e3e3" strokeWidth="1.4" />
    </svg>
  );
}

function PhotosIcon() {
  const petals = [
    { rot: 0, color: "#ff9500" },
    { rot: 45, color: "#ffcc00" },
    { rot: 90, color: "#34c759" },
    { rot: 135, color: "#30b0c7" },
    { rot: 180, color: "#007aff" },
    { rot: 225, color: "#5856d6" },
    { rot: 270, color: "#af52de" },
    { rot: 315, color: "#ff2d55" },
  ];
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-sm" aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="10" fill="#ffffff" stroke="#e4e4e4" strokeWidth="1" />
      <g transform="translate(24 24)">
        {petals.map((p) => (
          <ellipse
            key={p.rot}
            cx="0"
            cy="-9.5"
            rx="4.2"
            ry="8"
            fill={p.color}
            opacity="0.78"
            transform={`rotate(${p.rot})`}
          />
        ))}
      </g>
    </svg>
  );
}

function InstagramAppIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-sm" aria-hidden="true">
      <defs>
        <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="10%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="65%" stopColor="#d6249f" />
          <stop offset="92%" stopColor="#285aeb" />
        </radialGradient>
      </defs>
      <rect x="3" y="3" width="42" height="42" rx="10" fill="url(#igGrad)" />
      <rect x="11.5" y="11.5" width="25" height="25" rx="7" fill="none" stroke="#fff" strokeWidth="2.8" />
      <circle cx="24" cy="24" r="6" fill="none" stroke="#fff" strokeWidth="2.8" />
      <circle cx="31.5" cy="16.5" r="1.8" fill="#fff" />
    </svg>
  );
}

function MailAppIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-sm" aria-hidden="true">
      <defs>
        <linearGradient id="mailGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38b6ff" />
          <stop offset="100%" stopColor="#1b75f0" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="42" height="42" rx="10" fill="url(#mailGrad)" />
      <rect x="10" y="14" width="28" height="20" rx="3" fill="#ffffff" />
      <path d="M10.5 16l13.5 10 13.5-10" fill="none" stroke="#2c8df2" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}

function WhatsAppAppIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-sm" aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="10" fill="#25D366" />
      <path d="M24.2 12.2a11.7 11.7 0 0 0-10 17.7L12.5 36l6.2-1.6a11.7 11.7 0 1 0 5.5-22.2Z" fill="none" stroke="#fff" strokeWidth="2.5" />
      <path d="M19.1 18.2c.4-.9.8-.9 1.2-.9h.8c.2 0 .5.1.7.5l1.1 2.5c.2.4.1.7-.1 1l-.8 1c-.2.2-.3.5-.1.8.6 1.1 1.5 2 2.6 2.6.3.2.6.2.8-.1l1-1.2c.3-.3.6-.4 1-.2l2.4 1.1c.4.2.6.5.5.8-.2 1.2-.8 2.1-1.8 2.6-.9.5-2.1.6-3.5.2-1.8-.5-4-1.8-5.6-3.4-1.6-1.6-2.7-3.5-3.1-5.2-.3-1.2-.1-2.2.5-3Z" fill="#fff" />
    </svg>
  );
}

function ServicesIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-sm" aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="10" fill="#fff" stroke="#e2e2e2" strokeWidth="1" />
      <path d="M17 15v-2.5A2.5 2.5 0 0 1 19.5 10h9A2.5 2.5 0 0 1 31 12.5V15" fill="none" stroke="#e85d4a" strokeWidth="2.5" />
      <rect x="11" y="15" width="26" height="22" rx="4" fill="#f4b9ae" />
      <path d="M11 23c3.5 2.5 7.5 3.5 13 3.5S31 25.5 37 23" fill="none" stroke="#e85d4a" strokeWidth="2" />
      <rect x="21" y="21" width="6" height="6" rx="2" fill="#fff" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-sm" aria-hidden="true">
      <defs>
        <linearGradient id="trashBody" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d4d6da" />
          <stop offset="50%" stopColor="#f3f4f6" />
          <stop offset="100%" stopColor="#c9ccd1" />
        </linearGradient>
      </defs>
      <ellipse cx="24" cy="11" rx="13" ry="3.6" fill="#bfc3c9" stroke="#a6abb3" strokeWidth="1" />
      <path
        d="M11 11.5l2.5 29c.2 2.2 4.8 3.5 10.5 3.5s10.3-1.3 10.5-3.5l2.5-29"
        fill="url(#trashBody)"
        stroke="#adb2ba"
        strokeWidth="1"
      />
      <ellipse cx="24" cy="11" rx="10.2" ry="2.2" fill="#e5e7eb" />
      <line x1="18" y1="16" x2="19.2" y2="41" stroke="#b6bac2" strokeWidth="1" />
      <line x1="24" y1="16" x2="24" y2="42" stroke="#b6bac2" strokeWidth="1" />
      <line x1="30" y1="16" x2="28.8" y2="41" stroke="#b6bac2" strokeWidth="1" />
    </svg>
  );
}

export function Navbar({
  profile,
  onAboutClick,
  onProjectsClick,
  onCertificatesClick,
  onContactClick,
  onResetLayout,
}: DockProps) {
  const singlePage = Boolean(
    onAboutClick || onProjectsClick || onCertificatesClick || onContactClick
  );
  const hasGitHub =
    profile.github &&
    profile.github !== "https://github.com/" &&
    profile.github.startsWith("http");
  const hasLinkedIn =
    profile.linkedin &&
    profile.linkedin !== "https://www.linkedin.com/" &&
    profile.linkedin.startsWith("http");
  const hasInstagram =
    profile.instagram &&
    profile.instagram !== "https://www.instagram.com/" &&
    profile.instagram.startsWith("http");

  return (
    <motion.nav
      initial={{ y: 70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 left-1/2 z-[100] max-w-[calc(100vw-20px)] -translate-x-1/2 sm:bottom-5"
      aria-label="Dock navigasi"
    >
      <div className="dock no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-[20px] px-2.5 py-2 sm:gap-2.5 sm:rounded-[22px] sm:px-3.5 sm:py-2.5">
        <DockSlot
          label="Proyek (VS Code)"
          href={singlePage ? undefined : "/projects"}
          onClick={onProjectsClick}
        >
          <VSCodeIcon />
        </DockSlot>

        <DockSlot
          label="Profil & Skill (Terminal)"
          href={singlePage ? undefined : "/?about=1"}
          onClick={onAboutClick}
        >
          <TerminalIcon />
        </DockSlot>

        <DockSlot
          label="Jasa & Paket"
          href="/services"
        >
          <ServicesIcon />
        </DockSlot>

        {hasGitHub ? (
          <DockSlot label="GitHub" href={profile.github} external>
            <GitHubAppIcon />
          </DockSlot>
        ) : null}

        <DockSlot
          label="Catatan / Bio"
          href={singlePage ? undefined : "/?about=1"}
          onClick={onAboutClick}
        >
          <NotesIcon />
        </DockSlot>

        <DockSlot
          label="Sertifikat"
          href={singlePage ? undefined : "/certificates"}
          onClick={onCertificatesClick}
        >
          <PhotosIcon />
        </DockSlot>

        <div className="dock-divider mx-0.5 sm:mx-1" />

        {hasLinkedIn ? (
          <DockSlot label="LinkedIn" href={profile.linkedin} external>
            <LinkedInAppIcon />
          </DockSlot>
        ) : null}

        {hasInstagram ? (
          <DockSlot label="Instagram" href={profile.instagram} external>
            <InstagramAppIcon />
          </DockSlot>
        ) : null}

        <DockSlot
          label="Kirim Pesan"
          href={singlePage ? undefined : "/contact"}
          onClick={onContactClick}
        >
          <MailAppIcon />
        </DockSlot>

        {profile.whatsapp && (
          <DockSlot label="WhatsApp Urgent" href={profile.whatsapp} external>
            <WhatsAppAppIcon />
          </DockSlot>
        )}

        <div className="dock-divider mx-0.5 sm:mx-1" />

        <DockSlot
          label={onResetLayout ? "Reset Posisi" : "Beranda"}
          href={onResetLayout ? undefined : "/"}
          onClick={onResetLayout}
        >
          <TrashIcon />
        </DockSlot>
      </div>
    </motion.nav>
  );
}
