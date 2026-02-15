"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { api } from "@/lib/axios";

export default function RegisterPage() {
  const form = useForm();

  const onSubmit = async (data: any) => {
    await api.post("/auth/register", data);
    window.location.href = "/login";
  };

  return (
    <div className="h-screen flex items-center justify-center bg-slate-50">
      <Card className="w-[400px] p-6">
        <CardContent>
          <h2 className="text-2xl font-bold mb-6 text-center">Create Account</h2>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <Input placeholder="Full name" {...form.register("name")} />
            <Input placeholder="Email" {...form.register("email")} />
            <Input type="password" placeholder="Password" {...form.register("password")} />
            <Button className="w-full">Register</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
