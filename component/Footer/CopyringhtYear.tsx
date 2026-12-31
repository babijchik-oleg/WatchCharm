"use client";

import { useState, useEffect } from "react";

const CopyrightYear = () => {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setYear(new Date().getFullYear());
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return <span suppressHydrationWarning>{year ?? ""}</span>;
};

export default CopyrightYear;
