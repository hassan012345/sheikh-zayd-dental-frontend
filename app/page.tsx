"use client";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div>
      <Navbar />
      {/* HERO */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          {/* Left */}
          <div className="space-y-6">
            <h1 className="text-5xl font-bold leading-tight">
              Book Doctor Appointments
              <span className="text-blue-600"> in Minutes</span>
            </h1>

            <p className="text-lg text-slate-600">
              Find trusted doctors, view availability and book appointments
              online with ease.
            </p>

            <div className="flex gap-4">
              <Button size="lg" onClick={() => router.push("/doctors")}>
                Book Appointment
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={() => router.push("/doctors")}
              >
                Find Doctors
              </Button>
            </div>
          </div>

          {/* Right */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="font-semibold text-lg mb-4">Quick Appointment</h3>

            <div className="space-y-4">
              <input
                className="w-full p-3 border rounded-lg"
                placeholder="Search doctor or specialty"
              />
              <input
                className="w-full p-3 border rounded-lg"
                placeholder="Select date"
              />
              <Button className="w-full">Search</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
