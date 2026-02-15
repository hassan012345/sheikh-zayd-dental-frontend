"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const router = useRouter();

  return (
    <div className="border-b bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-blue-600">
          MediBook
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6">
          <Link href="/doctors" className="hover:text-blue-600">
            Doctors
          </Link>

          <Link href="/dashboard" className="hover:text-blue-600">
            Dashboard
          </Link>

          <Button onClick={() => router.push("/login")}>
            Login
          </Button>
        </div>
      </div>
    </div>
  );
}
