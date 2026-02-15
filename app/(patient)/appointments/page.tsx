"use client";
import * as React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function DoctorsPage() {
  const queryClient = useQueryClient();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [formData, setFormData] = useState({
    doctor_id: "",
    treatment: "",
    appointment_date: "",
  });

  const { data: doctors } = useQuery({
    queryKey: ["doctors"],
    queryFn: async () => (await api.get("/doctors")).data,
  });

  const { data, isLoading } = useQuery({
    queryKey: ["appointments"],
    queryFn: async () => (await api.get("/appointments")).data,
  });

  const { data: appointmentByDoctors } = useQuery({
    queryKey: ["appointmentByDoctors"],
    queryFn: async () => (await api.get("appointments/doctors")).data,
  });


  const filteredAppointments = data?.filter((appointment: any) => {
    const appointmentDate = new Date(appointment.appointment_date);
    return appointmentDate.toDateString() === date?.toDateString();
  });

  const createMutation = useMutation({
    mutationFn: async (newAppointment: any) =>
      (await api.post("/appointments", newAppointment)).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      setIsSheetOpen(false);
      setFormData({ doctor_id: "", treatment: "", appointment_date: "" });
    },
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const addAppointment = () => {
    if (
      !formData.doctor_id ||
      !formData.treatment ||
      !formData.appointment_date
    ) {
      alert("Please fill in all fields");
      return;
    }
    createMutation.mutate({
      doctor_id: parseInt(formData.doctor_id),
      treatment: formData.treatment,
      appointment_date: formData.appointment_date,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Appointments
            </h1>
            <p className="text-slate-500 mt-1">
              Manage and schedule patient appointments
            </p>
          </div>

          <Button
            size="lg"
            className="shadow-lg"
            onClick={() => setIsSheetOpen(true)}
          >
            + Book Appointment
          </Button>
        </div>
        {/* DOCTOR APPOINTMENT SUMMARY */}
        {appointmentByDoctors?.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Doctor Workload</h2>
              <p className="text-sm text-slate-500">
                Total appointments per doctor
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
              {appointmentByDoctors.map((doc: any) => (
                <Card
                  key={doc.doctor_id}
                  className="hover:shadow-lg transition border-slate-200"
                >
                  <CardContent className="p-4 space-y-2">
                    <div className="text-sm text-slate-500">Doctor</div>

                    <div className="font-semibold text-lg leading-tight">
                      Dr. {doc.first_name} {doc.last_name}
                    </div>

                    <div className="text-3xl font-bold text-primary">
                      {doc.total_appointments}
                    </div>

                    <div className="text-xs text-slate-500">
                      Appointments booked
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-[2fr_1fr] gap-8">
          {/* LEFT: APPOINTMENTS */}
          <div className="space-y-6">
            {isLoading && (
              <p className="text-slate-500">Loading appointments...</p>
            )}

            {!isLoading && !data?.length && (
              <Card className="p-10 text-center">
                <p className="text-slate-500 text-lg">No appointments yet.</p>
              </Card>
            )}

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {data?.map((appointment: any) => (
                <Card
                  key={appointment.id}
                  className="hover:shadow-xl transition-shadow border-slate-200"
                >
                  <CardContent className="p-6 space-y-3">
                    <div className="text-lg font-semibold">
                      Dr. {appointment.doctor.first_name}{" "}
                      {appointment.doctor.last_name}
                    </div>

                    <p className="text-sm text-slate-500">
                      Patient: {appointment.patient.first_name}{" "}
                      {appointment.patient.last_name}
                    </p>

                    <div className="bg-slate-100 rounded-lg px-3 py-2 text-sm">
                      {appointment.treatment}
                    </div>

                    <p className="text-sm text-slate-600 font-medium">
                      {new Date(appointment.appointment_date).toLocaleString(
                        "en-US",
                        { dateStyle: "medium", timeStyle: "short" },
                      )}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* RIGHT: CALENDAR PANEL */}
          <div className="space-y-6 lg:sticky lg:top-6 h-fit">
            <Card className="p-4">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-lg"
                captionLayout="dropdown"
              />
            </Card>

            <Card className="p-5">
              <h3 className="font-semibold mb-4">
                Appointments on {date?.toDateString()}
              </h3>

              <div className="space-y-3 max-h-[400px] overflow-auto">
                {filteredAppointments?.length ? (
                  filteredAppointments.map((appointment: any) => (
                    <div
                      key={appointment.id}
                      className="border rounded-lg p-3 hover:bg-slate-50 transition"
                    >
                      <div className="font-medium">
                        Dr. {appointment.doctor.first_name}{" "}
                        {appointment.doctor.last_name}
                      </div>
                      <p className="text-sm text-slate-500">
                        {appointment.treatment}
                      </p>
                      <p className="text-sm font-medium">
                        {new Date(
                          appointment.appointment_date,
                        ).toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-500 text-sm">
                    No appointments for this date.
                  </p>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* SHEET */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="sm:max-w-xl w-full p-0 flex flex-col">
          {/* HEADER */}
          <div className="p-6 border-b bg-slate-50">
            <SheetHeader>
              <SheetTitle className="text-2xl font-bold">
                Book Appointment
              </SheetTitle>
              <p className="text-sm text-slate-500">
                Fill the details to schedule a new visit
              </p>
            </SheetHeader>
          </div>

          {/* BODY */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="grid gap-2">
              <Label className="text-sm font-medium">Select Doctor</Label>
              <select
                value={formData.doctor_id}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    doctor_id: e.target.value,
                  }))
                }
                className="border rounded-lg px-4 py-3 bg-white focus:ring-2 focus:ring-primary"
              >
                <option value="">Choose doctor</option>
                {doctors?.map((doctor: any) => (
                  <option key={doctor.id} value={doctor.id}>
                    Dr. {doctor.first_name} {doctor.last_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-2">
              <Label className="text-sm font-medium">Treatment</Label>
              <Input
                id="treatment"
                placeholder="e.g Dental Checkup"
                value={formData.treatment}
                onChange={handleInputChange}
                className="h-11"
              />
            </div>

            <div className="grid gap-2">
              <Label className="text-sm font-medium">Date & Time</Label>
              <Input
                id="appointment_date"
                type="datetime-local"
                value={formData.appointment_date}
                onChange={handleInputChange}
                className="h-11"
              />
            </div>
          </div>

          {/* FOOTER */}
          <div className="p-6 border-t bg-white">
            <Button
              size="lg"
              className="w-full h-12 text-base"
              onClick={addAppointment}
              disabled={createMutation.isPending}
            >
              {createMutation.isPending ? "Booking..." : "Confirm Appointment"}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}