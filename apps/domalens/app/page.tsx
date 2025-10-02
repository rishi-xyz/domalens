'use client'

import { Hero } from "@/src/components/hero";
import { Leva } from "leva";

export default function Home() {
  return (
    <>
      <Hero />
      <Leva hidden />
    </>
  );
}
