"use client"; // needed because we’re using useState

import { useState } from "react";
import Link from "next/link";

export default function Sidebar() {
  const [open, setOpen] = useState(true);

  return (
    <div
      className={`${
        open ? "w-60" : "w-16"
      } h-screen bg-gray-800 text-white duration-300 p-4 flex flex-col`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="mb-6 p-2 bg-gray-700 rounded hover:bg-gray-600"
      >
        {open ? "<" : ">"}
      </button>

      {/* Menu Items */}
      <ul className="space-y-4">
        <li className="flex items-center gap-3 hover:text-gray-300">
          <Link href={"/dashboard"}>Dashboard</Link>
        </li>
        <li className="flex items-center gap-3 hover:text-gray-300">
          <Link href={"/profile"}>Profile</Link>
        </li>

        <li className="flex items-center gap-3 hover:text-gray-300">
          <Link href={"/setting"}>Setting</Link>
        </li>
      </ul>
    </div>
  );
}
