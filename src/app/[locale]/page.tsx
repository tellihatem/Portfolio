"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/animations/CustomCursor";
import Hero from "@/components/sections/Hero";
import Skeleton from "@/components/ui/Skeleton";
import AiChat from "@/components/ui/AiChat";

const ParticleBackground = dynamic(
  () => import("@/components/animations/ParticleBackground"),
  { ssr: false }
);

const About = dynamic(() => import("@/components/sections/About"), {
  loading: () => <SectionSkeleton />,
});

const Skills = dynamic(() => import("@/components/sections/Skills"), {
  loading: () => <SectionSkeleton />,
});

const Projects = dynamic(() => import("@/components/sections/Projects"), {
  loading: () => <SectionSkeleton />,
});

const Contact = dynamic(() => import("@/components/sections/Contact"), {
  loading: () => <SectionSkeleton />,
});

function SectionSkeleton() {
  return (
    <div className="py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 flex flex-col items-center gap-4">
          <Skeleton className="h-8 w-32 rounded-full" />
          <Skeleton className="h-12 w-64" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-64 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-4">
      <div className="h-px w-full max-w-xs bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <CustomCursor />
      <ParticleBackground />
      <Navbar />
      <main>
        <Hero />
        <SectionDivider />
        <Suspense fallback={<SectionSkeleton />}>
          <About />
        </Suspense>
        <SectionDivider />
        <Suspense fallback={<SectionSkeleton />}>
          <Skills />
        </Suspense>
        <SectionDivider />
        <Suspense fallback={<SectionSkeleton />}>
          <Projects />
        </Suspense>
        <SectionDivider />
        <Suspense fallback={<SectionSkeleton />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <AiChat />
    </>
  );
}
