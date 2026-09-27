"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  Search,
  ChevronDown,
  User,
  LogIn,
  Plane,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ApplyModal } from "./apply-modal";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Destinations", href: "/destinations" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

interface LogoProps {
  isScrolled: boolean;
  className?: string;
}

function Logo({ isScrolled, className }: LogoProps) {
  const navyColor = isScrolled ? "#002461" : "#ffffff";
  const redColor = "#ca0800";
  const transitionStyle = { transition: "fill 0.3s ease" };

  return (
    <svg
      id="Layer_1"
      data-name="Layer 1"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 801.38 325.76"
      className={className}
    >
      <text
        style={{
          fontSize: "167.69px",
          fontFamily: "Elianto-Regular, Elianto",
          ...transitionStyle,
        }}
        fill={navyColor}
        transform="translate(398.16 177.57)"
      >
        GO
      </text>
      <path
        fill={redColor}
        d="M469.76,507.1h-26.3a144.33,144.33,0,0,0-288.19,5.48,5.65,5.65,0,0,0,.07,1.09h11.47q-.06-1.12-.06-2.25c0-1.45.08-2.89.2-4.32h0l0-.28c0-.49.09-1,.14-1.44a133,133,0,0,1,265,1.72h-.14a51.05,51.05,0,0,1,.46,6.57h30A53.7,53.7,0,0,1,469.76,507.1Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M170.1,477.13l-62.2-15.27a5.68,5.68,0,0,0-2.7,11l62.17,15.26Q168.51,482.59,170.1,477.13Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M181.41,449.81l-30.07-14.59a5.68,5.68,0,0,0-5,10.22l30,14.54Q178.68,454.79,181.41,449.81Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M199.16,424.62,147.9,381.55a5.67,5.67,0,1,0-7.3,8.69L192,433.4Q195.38,428.87,199.16,424.62Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M212.23,411.81q4.34-3.69,8.94-7l-19.92-25.27a5.67,5.67,0,1,0-8.91,7Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M237.13,395q5-2.65,10.25-4.87L221.1,336a5.68,5.68,0,0,0-10.21,5Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M266,383.71q5.49-1.45,11.08-2.45l-6.58-30a5.68,5.68,0,0,0-11.09,2.43Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M300.58,379.18c2.36,0,4.71.07,7.06.19l.4-57.88a5.68,5.68,0,0,0-11.35-.08l-.4,57.85C297.72,379.21,299.15,379.18,300.58,379.18Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M338.22,384.54,345.08,356a5.67,5.67,0,1,0-11-2.66l-6.85,28.52C330.91,382.58,334.59,383.49,338.22,384.54Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M367,396.57l29.15-58a5.68,5.68,0,0,0-10.14-5.1l-29.15,58Q362.05,393.8,367,396.57Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M392.18,414.69l18-21.89a5.68,5.68,0,1,0-8.78-7.2l-17.9,21.81C386.47,409.71,389.38,412.13,392.18,414.69Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M473.47,386.14a5.68,5.68,0,0,0-8,1.13l-59.31,44.56q3.57,4.44,6.75,9.13l59.38-44.62A5.68,5.68,0,0,0,473.47,386.14Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M455.41,446.81a5.67,5.67,0,0,0-7.53-2.78l-25.14,11.58q2.49,5.1,4.55,10.4l25.34-11.67A5.68,5.68,0,0,0,455.41,446.81Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M504.87,474.66a5.69,5.69,0,0,0-6.77-4.32l-65.05,14.41c.85,3.68,1.54,7.41,2.08,11.16l65.43-14.48A5.67,5.67,0,0,0,504.87,474.66Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={navyColor}
        style={transitionStyle}
        d="M352.9,614.78A26.75,26.75,0,0,1,379.65,588h0a26.76,26.76,0,0,1,26.76,26.75h0a26.76,26.76,0,0,1-26.76,26.75h0a26.75,26.75,0,0,1-26.75-26.75Zm11.35,0a15.41,15.41,0,0,0,15.4,15.4h0a15.42,15.42,0,0,0,15.41-15.4h0a15.43,15.43,0,0,0-15.41-15.4h0a15.42,15.42,0,0,0-15.4,15.4Z"
        transform="translate(-100.87 -315.78)"
      />
      <text
        style={{
          fontSize: "90.43px",
          fontFamily: "GoodTimesW00-Bold",
          fontWeight: 700,
        }}
        fill={redColor}
        transform="translate(354.54 287.56) scale(0.97 1)"
      >
        VI
        <tspan style={{ letterSpacing: "-0.05em" }} x="115.84" y="0">
          S
        </tspan>
        <tspan x="191.44" y="0">
          AS
        </tspan>
      </text>
      <path
        fill={navyColor}
        style={transitionStyle}
        fillRule="evenodd"
        d="M861.49,529.94a30.43,30.43,0,0,1,5.94.29,34.47,34.47,0,0,1,.11,4,10.23,10.23,0,0,1-3.81.4,13.59,13.59,0,0,1-3.9-.2c-.35-.13-.6-.7-1.07-.68-.73,0-1.64,1.87-2.14,2.53-2,2.66-4.07,5.17-5.85,7.9a28.45,28.45,0,0,1,6,.29,17.49,17.49,0,0,1,0,4.09c-2.6.36-7.08.77-8.77-.69-3.12,3.77-6.32,8.23-9.45,12.38-1,1.29-1.93,3.15-3.12,4.09-1.36,1.1-4,1-6.23,1.07,2.39-6.1,5-12,7.4-18.12a11.65,11.65,0,0,1-3-.68c.64-.79,2.13-.72,3.5-.77a19.74,19.74,0,0,0,1.67-4.29c-.91-.34-2.2-.28-3-.69.59-.9,2.31-.68,3.61-.88a33.38,33.38,0,0,0,1.66-4.28,9.89,9.89,0,0,1-3.12-.68c.67-.83,2.36-.63,3.6-.88a23.75,23.75,0,0,0,1.66-4.19c-.6-.37-1.61-.34-2.14-.78a5.1,5.1,0,0,1,2.62-.68c.72-1.13.8-2.92,1.18-4.39-.64-.36-1.84-.17-2.15-.88a6.74,6.74,0,0,1,2.34-.48,41.27,41.27,0,0,0,1.27-6,104.36,104.36,0,0,0-13.16-1.17c-3-.13-6.78-.2-9.84-.59-1.53-.19-4.06-1-4.87-.77-.46.09-1.35,1.39-1.85,2-3.54,4.55-6.69,8.4-10.33,12.86a9.12,9.12,0,0,1-1.76,2.05c-1,.52-2.56.37-3.7.48,2.21-6.65,4.77-13,7.12-19.48-2.07-.87-5-.85-7-1.76,2.36-.44,4.68-.9,6.92-1.46-2.18-6.68-4.72-13-7.12-19.49a9.15,9.15,0,0,1,3.61.29c1.1.49,2.82,3.2,3.61,4.2,3.37,4.25,7.17,8.87,10.42,12.86,8.32-1.86,19.45-.89,28-2.54-.23-2.07-.78-3.83-1.07-5.84-.79-.29-1.81-.35-2.54-.68.31-.63,1.31-.58,2.05-.79a17,17,0,0,0-1-4.48c-1-.11-2.25-.08-2.72-.77.67-.24,1.41-.41,2.14-.59-.4-1.58-1-2.91-1.57-4.39-1.41-.07-3,0-3.69-.77a12.25,12.25,0,0,1,3.12-.69,33.05,33.05,0,0,0-1.66-4.28c-1.26-.24-3,0-3.61-.88a11.32,11.32,0,0,1,3-.58,28.31,28.31,0,0,0-1.57-4.39,8,8,0,0,1-3.6-.59c.53-.73,1.87-.66,3-.77-2.22-6.23-5.2-12.21-7.3-18.22,2.18.14,4.75-.11,6.13,1.07a27.77,27.77,0,0,1,3.12,4.09c2.68,3.55,4.89,6.59,7.7,10.33.88,1.17,1.74,2.85,2.92,1.26a28.78,28.78,0,0,1,7.6.1,17.57,17.57,0,0,1,0,4.1,29.4,29.4,0,0,1-5.94.28c1.24,2.3,3.78,5.25,5.75,7.9.71,1,1.92,3.72,3.12,1.85,2.35-.18,5.75-.49,7.8.19v3.9c-1.53.6-3.9.34-5.95.39,2.54,3.45,4.9,6.34,7.7,9.75,1.45,1.77,3.3,4.41,6.23,4.67,4.69.43,9.59-.1,14.22.1,3.89.17,9.27,1.35,11.6,3.32a2.14,2.14,0,0,1,.78,2.43c-.46,1.19-3.29,2.33-5.26,2.93a34.92,34.92,0,0,1-6.92,1.26c-1.56.08-3.32.06-4.58.1-3,.08-6.72-.33-9.74,0-3.72.4-5.89,4.18-7.8,6.53C865.58,524.8,863.63,527.06,861.49,529.94Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={navyColor}
        style={transitionStyle}
        d="M367.48,512.53c13.86-.48,27.64-3.75,41.46-6.12H380.12l-.53,0h-.15l-.73,0a11.25,11.25,0,0,1-5.4-1.27c-1.49-1.06-2.69-2-2.83-6.32,0-.18,0-.34,0-.49a4.67,4.67,0,1,0-9.33-.38c0,.3,0,.59,0,.87C361,505.18,363.89,510,367.48,512.53Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={navyColor}
        style={transitionStyle}
        d="M307,507.66a11.06,11.06,0,0,1-3.95-4.14,26.65,26.65,0,0,1-3.19-13.4A40.65,40.65,0,0,1,302,477.38a4.67,4.67,0,1,0-8.87-2.94,49.91,49.91,0,0,0-2.6,15.68A35.77,35.77,0,0,0,295,508.26c.25.43.52.83.8,1.23H305A5.81,5.81,0,0,1,307,507.66Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={navyColor}
        style={transitionStyle}
        d="M376.71,474.58a27.87,27.87,0,0,0-8.49-1.26c-13,0-30,7.82-37.69,27.42h0l-.08.21a15.61,15.61,0,0,1-3.14,5.69,5.84,5.84,0,0,1-2.46,1.45,6.38,6.38,0,0,1,1.26,1.39h10.65a31.26,31.26,0,0,0,2.34-5,16.8,16.8,0,0,1,3.28-3.67,10.12,10.12,0,0,1,6.5-2.53,12.68,12.68,0,0,1,6.21,1.81,14.89,14.89,0,0,0,7.15,2.09,11.2,11.2,0,0,0,6.48-2.14,44.06,44.06,0,0,0,3.59-3,6.62,6.62,0,0,1,.53-.41c.34.29.93.86,1.67,1.59a8.41,8.41,0,0,0,5.84,2.77,4.19,4.19,0,0,0,.54,0l.28,0a8.79,8.79,0,0,0,6.26-4.2,12.79,12.79,0,0,0,1.9-6.84C389.46,484,385.23,477.2,376.71,474.58ZM380,490.49c-.23-.22-.48-.46-.75-.7a9.51,9.51,0,0,0-6.28-2.64,10.32,10.32,0,0,0-6.68,2.8c-1.27,1.09-2.21,2-2.85,2.42s-.79.45-1.15.48a5.92,5.92,0,0,1-2.65-.94,23,23,0,0,0-9.26-2.91,30.19,30.19,0,0,1,17.89-6.33,18.39,18.39,0,0,1,5.6.8c5.34,1.88,6,4.47,6.16,6.45A3.57,3.57,0,0,1,380,490.49Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={navyColor}
        style={transitionStyle}
        d="M333,452.48c-7.35-5.56-18.09-9.79-31.77-9.78-1.24,0-2.51,0-3.8.11-32.26,1.62-60.54,17.62-75.42,52l-.33,1.1v0a17.8,17.8,0,0,1-3.12,6.7,13.62,13.62,0,0,1-5.25,4.15h13.73a27.23,27.23,0,0,0,3.73-8.65,95.65,95.65,0,0,1,5.38-10.35,4.76,4.76,0,0,0,1.11-1.17h0v0a24.28,24.28,0,0,1,5.41-5.24,23.77,23.77,0,0,1,14-4.5A31.26,31.26,0,0,1,267.82,479c3.34,1.26,5.71,2.34,7.87,3.22a18,18,0,0,0,6.81,1.63c4.27-.07,7.5-2,12.21-5.21a6.79,6.79,0,0,1,3.75-1.46c1.22,0,2.69.75,4.64,2.39.95.8,1.95,1.72,3.17,2.62a9.81,9.81,0,0,0,5.12,2.12l.51,0a8.59,8.59,0,0,0,6.28-3.08,44.73,44.73,0,0,0,4.05-5.88.71.71,0,0,1,.1-.14c.54.54,1.24,1.26,2,2.07a12.8,12.8,0,0,0,9,4,14.88,14.88,0,0,0,6.29-1.54,9.23,9.23,0,0,0,5.15-8.61C344.59,464.67,340.32,458.13,333,452.48Zm2.38,19a5.45,5.45,0,0,1-2.08.55c-.75,0-1.31-.29-2.73-1.67s-2.73-3.55-6.36-5A6.79,6.79,0,0,0,322,465a8,8,0,0,0-6.09,3.23c-1.68,2-2.77,4.19-3.8,5.65-.17.26-.35.49-.5.69-.78-.62-2-1.7-3.46-2.87a15.61,15.61,0,0,0-9.71-3.83h0a15.91,15.91,0,0,0-9,3.1c-4.53,3.12-6.3,3.65-6.95,3.58a9.47,9.47,0,0,1-3.31-1c-1.85-.74-4.46-1.93-8.08-3.3a40.75,40.75,0,0,0-14.41-2.79c-1,0-2,0-3,.13,12.36-9.68,27.38-14.45,44.28-15.47,1.11-.07,2.2-.1,3.26-.1,11.75,0,20.43,3.59,26.14,7.9s8.2,9.6,8,11.27A2,2,0,0,1,335.41,471.47Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M766,506.42H129.08a4.67,4.67,0,0,0,0,9.34H766a4.67,4.67,0,0,0,0-9.34Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M793.45,511.35a7.85,7.85,0,1,1-7.85-7.85A7.85,7.85,0,0,1,793.45,511.35Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M263.79,621.51a5.75,5.75,0,0,1-4.41-2.49h0l-44-64.8-26.51-7.51a5.66,5.66,0,0,1-2.9-1.92h0l-7.57-9.47-6.91.65a5.69,5.69,0,0,1-5.46-2.78h0L156.56,517h0a5.71,5.71,0,0,1,2-7.81h0a5.71,5.71,0,0,1,7.8,2h0l7.66,13,6.36-.61a5.71,5.71,0,0,1,5,2.12h0l8.36,10.45,26.75,7.58a5.65,5.65,0,0,1,3.16,2.28h0l40.93,60.32,52.64-61.76a5.68,5.68,0,0,1,6.86-1.42h0a5.7,5.7,0,0,1,3.05,6.32h0l-.89,4.09L354,524a5.7,5.7,0,0,1,8.05-.28h0L373,533.91l16-7.79a5.72,5.72,0,0,1,7.35,2.12h0l7.08,11.39,30.55-31.36a5.7,5.7,0,0,1,8.06-.11h0a5.7,5.7,0,0,1,.11,8.06h0l-35.63,36.59a5.76,5.76,0,0,1-4.7,1.69h0a5.69,5.69,0,0,1-4.23-2.66h0l-8.21-13.21-14.86,7.25a5.7,5.7,0,0,1-6.38-1h0L358.44,536l-37.92,40.51a5.7,5.7,0,0,1-6.81,1.15h0a5.68,5.68,0,0,1-2.92-6.25h0l.45-2.09-42.8,50.22a5.76,5.76,0,0,1-4.35,2h-.3Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M262.94,612.85a5.71,5.71,0,0,1-4.43-6.74h0l8.46-41-13.83-15.92a5.7,5.7,0,0,1,.11-7.6h0l16.63-18a5.64,5.64,0,0,1,3.6-1.81h0L288,520.25l3.07-8.51a5.7,5.7,0,0,1,7.29-3.43h0a5.7,5.7,0,0,1,3.44,7.29h0l-4.28,11.88a5.73,5.73,0,0,1-4.77,3.74h0l-15.91,1.67-11.72,12.73,12.34,14.2a5.75,5.75,0,0,1,1.28,4.89h0l-9,43.71A5.71,5.71,0,0,1,264.1,613h0a5.79,5.79,0,0,1-1.16-.12Z"
        transform="translate(-100.87 -315.78)"
      />
      <path
        fill={redColor}
        d="M290.24,587.71a5.71,5.71,0,0,1-4.69-6.56h0l5.23-31.36a5.7,5.7,0,0,1,6.56-4.68h0a5.69,5.69,0,0,1,4.69,6.56h0L296.8,583a5.7,5.7,0,0,1-5.62,4.77h0a6.07,6.07,0,0,1-.94-.08Z"
        transform="translate(-100.87 -315.78)"
      />
    </svg>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md py-2"
            : "bg-transparent py-4"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <Logo
                isScrolled={isScrolled}
                className="h-10 sm:h-12 w-auto transition-transform group-hover:scale-105"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-2 text-sm font-medium rounded-[var(--radius-md)] transition-colors",
                    isScrolled
                      ? "text-gray-700 hover:text-brand-red hover:bg-red-50"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <Link href="/track">
                <Button
                  variant="ghost"
                  size="sm"
                  className={cn(
                    "gap-2",
                    isScrolled
                      ? "text-brand-navy hover:bg-blue-50"
                      : "text-white hover:bg-white/10"
                  )}
                >
                  <Search className="w-4 h-4" />
                  Track Application
                </Button>
              </Link>

              {/* Top Apply Now Button: smoothly hides and shrinks when scrolling */}
              <div
                className={cn(
                  "transition-all duration-500 ease-in-out overflow-hidden flex items-center origin-right",
                  isScrolled
                    ? "max-w-0 opacity-0 scale-75 -mr-3 pointer-events-none"
                    : "max-w-[170px] opacity-100 scale-100 mr-0"
                )}
              >
                <Button
                  size="sm"
                  onClick={() => setIsApplyModalOpen(true)}
                  className="gap-2 shadow-lg shadow-red-500/25 bg-brand-red hover:bg-brand-red-dark text-white font-bold whitespace-nowrap cursor-pointer hover:scale-105 active:scale-95 transition-transform"
                >
                  <Plane className="w-4 h-4" />
                  Apply Now
                </Button>
              </div>

              <Link href="/portal/login">
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    isScrolled
                      ? "text-brand-navy hover:bg-blue-50"
                      : "text-white hover:bg-white/10"
                  )}
                >
                  <User className="w-5 h-5" />
                </Button>
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              className={cn(
                "lg:hidden p-2 rounded-[var(--radius-md)] transition-colors",
                isScrolled
                  ? "text-brand-navy hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              )}
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* ─── Floating Side Apply Now Button ─── */}
      <div
        className={cn(
          "fixed right-0 top-1/2 -translate-y-1/2 z-50 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] select-none",
          isScrolled
            ? "translate-x-0 opacity-100 pointer-events-auto"
            : "translate-x-full opacity-0 pointer-events-none"
        )}
      >
        <button
          onClick={() => setIsApplyModalOpen(true)}
          aria-label="Open Visa Application Form"
          className="group relative flex items-center gap-3 bg-gradient-to-r from-brand-red via-brand-red to-[#9e0600] hover:from-[#e00800] hover:to-brand-red text-white py-3.5 pl-4 pr-3.5 rounded-l-2xl shadow-2xl shadow-red-600/40 border-y border-l border-white/30 hover:pl-5 hover:shadow-red-600/60 transition-all duration-300 cursor-pointer active:scale-95"
        >
          {/* Animated ping dot + plane icon */}
          <div className="relative flex items-center justify-center">
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-300 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-yellow-400"></span>
            </span>
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:rotate-12 transition-transform">
              <Plane className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* Button label */}
          <div className="flex flex-col text-left">
            <span className="text-[10px] uppercase font-bold text-white/80 tracking-wider leading-none">
              Fast Track
            </span>
            <span className="text-sm font-extrabold text-white tracking-wide leading-tight whitespace-nowrap">
              Apply Now
            </span>
          </div>

          {/* Icon indicator */}
          <Sparkles className="w-4 h-4 text-yellow-300 group-hover:scale-125 transition-transform shrink-0" />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-[100] bg-black/50 transition-opacity lg:hidden",
          isMobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsMobileOpen(false)}
      />

      {/* Mobile Menu Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 bottom-0 z-[101] w-80 max-w-[85vw] bg-white shadow-2xl transition-transform duration-300 lg:hidden overflow-y-auto",
          isMobileOpen ? "translate-x-0" : "translate-x-full"
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="p-5">
          {/* Close Button */}
          <div className="flex items-center justify-between mb-8">
            <Logo isScrolled={true} className="h-9 w-auto" />
            <button
              onClick={() => setIsMobileOpen(false)}
              className="p-2 rounded-[var(--radius-md)] hover:bg-gray-100 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Nav Links */}
          <nav className="flex flex-col gap-1 mb-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className="px-4 py-3 text-base font-medium text-gray-700 rounded-[var(--radius-lg)] hover:bg-red-50 hover:text-brand-red transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Actions */}
          <div className="flex flex-col gap-3 pt-6 border-t border-gray-100">
            <Link href="/track" onClick={() => setIsMobileOpen(false)}>
              <Button variant="outline" className="w-full gap-2">
                <Search className="w-4 h-4" />
                Track Application
              </Button>
            </Link>
            <Button
              className="w-full gap-2 shadow-lg shadow-red-500/25 bg-brand-red hover:bg-brand-red-dark text-white font-bold"
              onClick={() => {
                setIsMobileOpen(false);
                setIsApplyModalOpen(true);
              }}
            >
              <Plane className="w-4 h-4" />
              Apply Now
            </Button>
            <Link href="/portal/login" onClick={() => setIsMobileOpen(false)}>
              <Button variant="ghost" className="w-full gap-2">
                <LogIn className="w-4 h-4" />
                Login / My Account
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Visa Application Modal */}
      <ApplyModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
      />
    </>
  );
}
