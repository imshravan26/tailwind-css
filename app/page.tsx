import { Container } from "@/components/container";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative flex h-screen flex-col items-center [background:radial-gradient(135%_110%_at_50%_0%,_#fff_8%_,_#e0f0ff_29.28%,_#e7effd_68.68%,_#fff_100%)]">
      <div className="pointer-events-none absolute inset-0 z-0 mx-auto h-full w-full max-w-6xl">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-neutral-300/50 via-neutral-200 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-neutral-300/50 via-neutral-200 to-transparent" />
      </div>
      <Container className="relative z-10 w-full">
        <Navbar />
        <Hero />
      </Container>
      <div className="relative w-full">
        <div className="pointer-events-none absolute inset-x-0 left-0 h-px w-full bg-gradient-to-r from-neutral-300/50 via-neutral-200 to-transparent" />
        <div className="mx-auto max-w-6xl p-4">
          <Image
            src="/banner.webp"
            alt="banner image"
            width={1000}
            height={1000}
            className="w-full rounded-lg border border-neutral-200 to-100% mask-b-from-0% object-cover object-left-top shadow-md"
          />
        </div>
      </div>
    </div>
  );
}
