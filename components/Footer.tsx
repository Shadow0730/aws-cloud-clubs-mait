import Link from "next/link";
import { type CSSProperties, type SVGProps } from "react";

const COMMUNITY_JOIN_HREF =
  "https://www.meetup.com/aws-sbg-at-maharaja-agrasen-institute-of-technology/";

const EXPLORE_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Events", href: "/events" },
  { name: "Team", href: "/team" },
  { name: "Community", href: "/community" },
];

const CONNECT_LINKS = [
  {
    name: "LinkedIn",
    rotateHoverClass: "hover:rotate-6",
    animationDelay: "0s",
    animationDuration: "4s",
    href: "https://www.linkedin.com/company/aws-studentbuilder-groups-maitt/",
    Icon: IconLinkedIn,
    isExternal: true,
  },
  {
    name: "Instagram",
    rotateHoverClass: "hover:-rotate-6",
    animationDelay: "0.5s",
    animationDuration: "4.5s",
    href: "https://www.instagram.com/awsstudentbuildergroup_mait?vrfl=MTdkMG44Y2llaHYwcQ%3D%3D&utm_source=qr",
    Icon: IconInstagram,
    isExternal: true,
  },
  {
    name: "Meetup",
    rotateHoverClass: "hover:rotate-12",
    animationDelay: "1s",
    animationDuration: "4.2s",
    href: "https://www.meetup.com/aws-sbg-at-maharaja-agrasen-institute-of-technology/",
    Icon: IconMeetup,
    isExternal: true,
  },
  {
    name: "WhatsApp",
    rotateHoverClass: "hover:-rotate-12",
    animationDelay: "1.5s",
    animationDuration: "4.8s",
    href: "https://wa.me/?text=I%27d%20like%20to%20join%20AWS%20Cloud%20Club%20MAIT",
    Icon: IconWhatsApp,
    isExternal: true,
  },
];

// The "Build your next big thing" card only shows where showCta is set (Community page).
export default function Footer({ showCta = false }: { showCta?: boolean }) {
  return (
    <footer className="relative w-full overflow-hidden bg-background pt-8 pb-12 sm:pt-12 sm:pb-16 text-on-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* CLOSING CTA CARD */}
        {showCta && (
        <section
          aria-label="Join the community"
          className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] md:rounded-[3rem] border border-[#d8c4fd]/60 bg-gradient-to-br from-[#f2ebff] via-[#e8dcff] to-[#d8c4fd] p-8 sm:p-12 md:p-14 lg:p-16 shadow-[0_20px_50px_rgba(124,58,237,0.08)]"
        >
          {/* Subtle cloud shapes in background */}
          <div
            className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 rounded-full bg-white/40 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-12 right-1/4 h-56 w-56 rounded-full bg-[#fcfaff]/50 blur-xl"
            aria-hidden="true"
          />
          <svg
            className="pointer-events-none absolute right-0 bottom-0 h-48 w-auto text-white/30"
            viewBox="0 0 400 200"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M120 180 c20-40 60-60 100-40 c30-50 90-50 120-10 c20-10 50-5 60 20 c10 30-10 60-30 60 H120 z" />
          </svg>

          {/* Sparkle decorative star */}
          <div
            className="pointer-events-none absolute top-8 right-8 text-primary sm:top-10 sm:right-12"
            aria-hidden="true"
          >
            <svg
              className="h-6 w-6 sm:h-7 sm:w-7 animate-pulse text-[#6d28d9]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
            </svg>
          </div>

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              {/* Eyebrow */}
              <div className="flex items-center gap-2">
                <span className="h-[2px] w-6 bg-primary" aria-hidden="true" />
                <span className="font-headline text-xs font-bold uppercase tracking-[0.2em] text-[#6d28d9]">
                  AWS STUDENT BUILDER GROUP
                </span>
              </div>

              {/* Headline */}
              <h2 className="mt-4 font-headline text-3xl font-black tracking-tight text-[#1e0847] sm:text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.12]">
                Build your next big thing with your people.
              </h2>

              {/* Subtitle */}
              <p className="mt-4 font-body text-base font-normal text-[#5b5666] sm:text-lg">
                Learn, collaborate and grow with a community of cloud enthusiasts.
              </p>
            </div>

            {/* CTA Button */}
            <div className="w-full shrink-0 lg:w-auto">
              <Link
                href={COMMUNITY_JOIN_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#6d28d9] px-7 py-3.5 sm:px-9 sm:py-4 font-headline text-sm sm:text-base font-black tracking-wide text-white shadow-[0_10px_25px_rgba(109,40,217,0.35)] transition-all duration-300 hover:bg-[#5b21b6] hover:shadow-[0_14px_30px_rgba(109,40,217,0.45)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d28d9] lg:w-auto"
              >
                <span>JOIN THE COMMUNITY</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </section>
        )}

        {/* 3-COLUMN FOOTER GRID */}
        <div className={`${showCta ? "mt-12" : "mt-4"} grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-12 lg:gap-12 items-start`}>
          {/* COLUMN 1: BRAND */}
          <div className="flex items-start gap-4 sm:col-span-2 md:col-span-5 lg:col-span-4">
            {/* Cloud Avatar Emblem matching mockup */}
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#ede4ff] p-3 text-[#5b21b6] shadow-sm">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-10 w-10 text-[#5b21b6]"
                aria-hidden="true"
              >
                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                <circle cx="12" cy="14" r="1.5" fill="currentColor" stroke="none" />
                <circle cx="9" cy="15" r="1.2" fill="currentColor" stroke="none" />
                <circle cx="15" cy="15" r="1.2" fill="currentColor" stroke="none" />
              </svg>
            </div>

            <div className="flex flex-col">
              <Link
                href="/"
                className="font-headline text-xl font-black tracking-tight text-[#1e0847] transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d28d9] rounded sm:text-2xl"
              >
                AWS STUDENT BUILDER GROUP
              </Link>
              <p className="mt-2 max-w-xs font-body text-sm leading-relaxed text-[#5b5666] sm:text-base">
                A space for builders, learners and cloud enthusiasts to connect and create.
              </p>
            </div>
          </div>

          {/* COLUMN 2: EXPLORE */}
          <div className="md:col-span-4 lg:col-span-5">
            <h3 className="font-headline text-xs font-black uppercase tracking-[0.2em] text-[#6d28d9]">
              EXPLORE
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-2 lg:flex-nowrap lg:gap-x-3.5 font-body text-sm sm:text-base">
              {EXPLORE_LINKS.map((item, index) => (
                <li key={item.name} className="flex items-center gap-3 lg:gap-3.5">
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] sm:min-h-0 items-center py-0.5 whitespace-nowrap font-medium text-[#2e1065] transition-colors duration-200 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d28d9] rounded"
                  >
                    {item.name}
                  </Link>
                  {index < EXPLORE_LINKS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden sm:inline text-[#c9c3d4] select-none"
                    >
                      |
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: CONNECT (floating icons + join button, same look as the shared Footer) */}
          <div className="flex flex-col items-center gap-8 md:col-span-3 md:items-start lg:col-span-3">
            <h3 className="sr-only">Connect</h3>
            <ul className="flex flex-wrap items-center justify-center gap-5 md:justify-start">
              {CONNECT_LINKS.map((channel) => {
                const { Icon } = channel;
                const floatingStyle: CSSProperties = {
                  animationDelay: channel.animationDelay,
                  animationDuration: channel.animationDuration,
                };
                return (
                  <li key={channel.name}>
                    <a
                      href={channel.href}
                      target={channel.isExternal ? "_blank" : undefined}
                      rel={channel.isExternal ? "noopener noreferrer" : undefined}
                      className={`animate-float inline-block text-on-surface-variant transition-all duration-300 hover:scale-125 hover:text-primary ${channel.rotateHoverClass}`}
                      style={floatingStyle}
                    >
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/20 bg-surface-container-lowest text-primary shadow-sm transition-colors duration-300 hover:bg-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="sr-only">{channel.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <Link
              href={COMMUNITY_JOIN_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-hard-shadow inline-block whitespace-nowrap rounded-full bg-primary px-8 py-3 font-headline text-lg font-black text-on-primary transition-all hover:scale-110 active:scale-90 lg:px-10 lg:py-4 lg:text-xl"
            >
              JOIN THE CLUB
            </Link>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <div className="mt-16 border-t border-[#e5daf5] pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="font-body text-xs sm:text-sm text-[#7c7688]">
              © 2026 AWS Cloud Clubs MAIT
            </p>
            <p className="font-body text-xs sm:text-sm italic text-[#7c7688]">
              Made for curious minds.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative ambient bottom glow */}
      <div
        className="pointer-events-none absolute -bottom-10 left-1/2 h-32 w-3/4 -translate-x-1/2 rounded-full bg-[#f3e8ff]/50 blur-3xl"
        aria-hidden="true"
      />
    </footer>
  );
}

function IconLinkedIn(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <circle cx="8" cy="9" r="1" fill="currentColor" stroke="none" />
      <path d="M7 11v6" />
      <path d="M11 11v6" />
      <path d="M11 13.5c0-1.4 1-2.5 2.4-2.5S16 12.1 16 13.5V17" />
    </svg>
  );
}

function IconInstagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconMeetup(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M6 16.8 9.4 8a1 1 0 0 1 1.9.2v4.5l1.6-3.7a1 1 0 0 1 1.9.2V15l1.2-2.2a1 1 0 0 1 1.8 1l-2.1 4a1.8 1.8 0 0 1-3.4-.8V13l-1.4 3.2a1.8 1.8 0 0 1-3.4-.8V12l-1.2 3.4A1 1 0 1 1 4.4 15L6 16.8Z" />
    </svg>
  );
}

function IconWhatsApp(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.05 2.04A9.93 9.93 0 0 0 2.14 11.95c0 1.73.45 3.42 1.31 4.9L2 22l5.29-1.39a9.9 9.9 0 0 0 4.76 1.22h.01A9.94 9.94 0 0 0 22 11.91a9.92 9.92 0 0 0-2.83-7.03 9.9 9.9 0 0 0-7.12-2.84Zm0 17.97h-.01a8.02 8.02 0 0 1-4.09-1.12l-.29-.17-3.14.82.84-3.05-.19-.31a8.02 8.02 0 0 1 1.24-10.15 7.95 7.95 0 0 1 5.64-2.34c4.41 0 8 3.59 8 8a8 8 0 0 1-8 8Zm4.39-6.02c-.24-.12-1.41-.69-1.63-.77-.22-.08-.39-.12-.56.12-.16.24-.62.77-.76.93-.14.16-.29.18-.53.06-.24-.12-1-.36-1.89-1.15-.71-.63-1.18-1.4-1.31-1.64-.14-.24-.01-.36.11-.48.11-.11.24-.28.35-.42.11-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.53-1.28-.73-1.76-.19-.45-.39-.39-.53-.39h-.45c-.16 0-.41.06-.62.3-.21.24-.82.8-.82 1.94 0 1.14.84 2.25.96 2.4.12.16 1.65 2.52 4 3.53.56.24 1 .38 1.35.48.57.18 1.09.15 1.5.09.46-.07 1.41-.57 1.61-1.12.2-.55.2-1.02.14-1.12-.06-.1-.23-.16-.47-.28Z" />
    </svg>
  );
}
