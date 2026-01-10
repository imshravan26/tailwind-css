import React from "react";
import { MoveRight } from "lucide-react";

export const Hero = () => {
  return (
    <div className="my-14 flex w-full flex-col items-center justify-center px-4 py-4">
      <div className="flex gap-2 rounded-4xl border border-neutral-200 bg-gray-200 px-4 py-1 shadow-sm">
        <span className="flex items-center gap-2 text-center text-xs font-semibold">
          We're Hiring Founding Ruby Engineers
          <MoveRight className="relative top-[1px] h-4 w-4 align-middle text-gray-600" />
        </span>
      </div>

      <div className="my-6">
        <h1 className="text-center text-6xl leading-16 font-semibold tracking-tight">
          Magically simplify <br />
          accounting and taxes
        </h1>
        <p className="mt-3 text-center text-lg text-gray-600">
          Automated bookkeeping. Effortless tax filing. Financial clarity.
          <br />
          <span>
            Set up in 10 mins. Back to building b{" "}
            <span>
              {
                new Date(Date.now() + 10 * 60 * 1000)
                  .toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                  .split(":")[0]
              }
              <span className="animate-blink">:</span>
              {
                new Date(Date.now() + 10 * 60 * 1000)
                  .toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                  .split(":")[1]
              }
            </span>
          </span>
          .
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="cursor-pointer rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-white shadow-md transition-all duration-300 ease-out text-shadow-sm hover:bg-blue-600">
          Get Started
        </button>
        <button className="flex cursor-pointer items-center gap-2 rounded-md bg-transparent px-4 py-2 text-sm font-medium text-black transition-all duration-300 ease-out hover:bg-neutral-300">
          Pricing{" "}
          <span>
            <MoveRight className="relative top-[1px] h-4 w-4 align-middle text-gray-600" />
          </span>
        </button>
      </div>

      <div className="mt-6">
        <p className="text-center text-xs tracking-wide text-gray-400">
          For US based startups.
        </p>
      </div>
    </div>
  );
};
