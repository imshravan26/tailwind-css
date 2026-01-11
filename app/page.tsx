import { Hero } from "@/components/hero";

export default function Home() {
  return (
    <div className="bg-background relative isolate z-0 flex h-screen transform-gpu flex-col justify-center pt-14">
      <div className="absolute inset-0 -z-10 bg-[image:radial-gradient(80%_80%_at_50%_-20%,hsl(206,81.9%,65.3%,0.5),rgba(255,255,255,0))]"></div>
      <svg
        className="absolute inset-0 -z-10 h-full w-full [mask-image:radial-gradient(75%_50%_at_top_center,white,transparent)] stroke-white/5"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="hero"
            width="80"
            height="80"
            x="50%"
            y="-1"
            patternUnits="userSpaceOnUse"
          >
            <path d="M.5 200V.5H200" fill="none"></path>
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          stroke-width="0"
          fill="url(#hero)"
        ></rect>
      </svg>
      <Hero />
    </div>
  );
}
