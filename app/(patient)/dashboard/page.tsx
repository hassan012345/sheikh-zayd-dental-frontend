"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import { Card, CardContent } from "@/components/ui/card";

export default function DashboardPage() {
  const { data } = useQuery({
    queryKey: ["appointments"],
    queryFn: async () => (await api.get("/appointments/my")).data,
  });

  return (
    <div className="max-w-5xl mx-auto py-16 px-6">
      <h1 className="text-3xl font-bold mb-8">My Appointments</h1>

      <div className="space-y-4">
        {data?.map((appt: any) => (
          <Card key={appt.id}>
            <CardContent className="p-4">
              <p className="font-semibold">{appt.doctorName}</p>
              <p className="text-slate-500">{appt.date} at {appt.time}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
