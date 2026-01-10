import Link from "next/link";
import React from "react";
import Image from "next/image";

export const Navbar = () => {
  const Links = [
    {
      title: "Founders",
      href: "/",
    },
    {
      title: "Guide",
      href: "/",
    },
    {
      title: "Pricing",
      href: "/",
    },
    {
      title: "Log In",
      href: "/",
    },
  ];

  return (
    <div className="relative z-50 flex w-full items-center justify-between px-4 py-1">
      <Link href="/">
        <Image
          draggable={false}
          loading="lazy"
          src="/logo.svg"
          height={65}
          width={65}
          alt="logo"
          className="pointer-events-none"
        />
      </Link>

      <div className="flex items-center gap-6">
        {Links.map((link, index) => (
          <Link
            key={index}
            href={link.href}
            className="cursor-pointer text-sm font-medium duration-150 ease-in-out hover:text-gray-600"
          >
            {link.title}
          </Link>
        ))}
        <button className="cursor-pointer rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-white shadow-md transition-all duration-300 ease-out text-shadow-sm hover:bg-blue-600">
          Get Started
        </button>
      </div>
    </div>
  );
};
