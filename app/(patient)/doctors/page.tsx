"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";

export default function DoctorsPage() {
  const { data } = useQuery({
    queryKey: ["doctors"],
    queryFn: async () => (await api.get("/doctors")).data,
  });

  return (
    <div className="max-w-6xl mx-auto py-16 px-6">
      <h1 className="text-3xl font-bold mb-8">Find Doctors</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {data?.map((doctor: any) => (
          <Card key={doctor.id}>
            <CardContent className="p-6 space-y-2">
              <div className="text-xl font-semibold">
                {doctor.first_name} {doctor.last_name}
              </div>
              <p className="text-slate-500">{doctor.specialization}</p>
              <p className="text-slate-500">Woring Since:{doctor.start_date}</p>
              {/* <p className="text-sm">{doctor.experience} years experience</p> */}
              {/* <Button className="w-full">Book Appointment</Button> */}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
