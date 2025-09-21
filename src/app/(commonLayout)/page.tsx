"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleNavigate = () => {
    router.push("/dashboard");
  };
  return (
    <div className="text-center mt-20 ">
      <p className="text-4xl py-10 ">Home page</p>

      <button onClick={handleNavigate}>Dashboard</button>
    </div>
  );
}
