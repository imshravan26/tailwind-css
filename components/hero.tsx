import React from "react";

export const Hero = () => {
  return (
    <div className="my-40 selection:bg-neutral-100 selection:text-neutral-900">
      <div className="flex flex-col items-center justify-center">
        <h1 className="font-hero via- from text-shadow-xl max-w-5xl bg-gradient-to-r from-neutral-100 via-neutral-400 to-neutral-500 bg-clip-text text-center text-7xl leading-tight font-semibold tracking-tight text-transparent">
          Unleash the power of intuitative finance
        </h1>
        <p className="font-hero mt-8 max-w-2xl text-center text-lg leading-relaxed font-medium text-neutral-400">
          Say goodbye to the outdated financial tools. Every small business
          owner, regardless of the background, can now manage their business
          like a pro. Simple. Intuitive. And never boring.
        </p>
        <div className="mt-12 flex w-full max-w-lg justify-between gap-4 outline-none">
          <input
            type="text"
            placeholder="Enter the Email"
            className="flex-1 rounded-3xl border border-neutral-600 px-4 py-2 text-white transition-all duration-300 outline-none placeholder:text-neutral-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
          />
          <button className="group relative rounded-full border border-neutral-700/50 px-6 py-2 text-sm tracking-wide text-neutral-400 transition-all duration-300 hover:text-white hover:shadow-[0_0_18px_rgba(1,158,190,0.6)]">
            <div className="absolute inset-x-0 -bottom-[0.5px] mx-auto h-px w-3/4 overflow-hidden bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-60 group-hover:opacity-100"></div>
            <div className="absolute inset-x-0 -top-[0.5px] mx-auto h-px w-3/4 overflow-hidden bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
            <p className="font-hero tracking-wide">Join the waitlist</p>
          </button>
        </div>
      </div>
    </div>
  );
};
