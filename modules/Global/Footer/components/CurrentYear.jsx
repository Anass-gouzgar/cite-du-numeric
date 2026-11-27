"use client";
import { useEffect, useState } from "react";

// The pages are pre-rendered at build time, so `buildYear` is what the HTML ships with.
// Once the page loads, the year is replaced with the visitor's current year, so the footer
// stays correct without a new deployment each January.
export default function CurrentYear({ buildYear }) {
  const [year, setYear] = useState(buildYear);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span>{year}</span>;
}
