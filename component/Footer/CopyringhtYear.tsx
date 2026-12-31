"use client";

const currentYear = new Date().getFullYear();

export default function CopyrightYear() {
  return <span suppressHydrationWarning>{currentYear}</span>;
}
