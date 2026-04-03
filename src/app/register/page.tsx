"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { createStudent } from "@/lib/mockApi";
import { useCartStore } from "@/store/useCartStore";

interface RegisterFormValues {
  name: string;
  classSection: string;
}

export default function RegisterPage() {
  const router = useRouter();
  const setSelectedStudentId = useCartStore((state) => state.setSelectedStudentId);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      name: "",
      classSection: "",
    },
  });

  return (
    <section className="mx-auto flex min-h-[calc(100vh-180px)] w-full max-w-md items-center">
      <Card className="w-full space-y-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-zinc-900">Register Student</h1>
          <p className="mt-1 text-sm text-zinc-600">Complete this form to continue to menu.</p>
        </div>

        <form
          className="space-y-4"
          onSubmit={handleSubmit(async (values) => {
            setLoading(true);
            setError("");
            try {
              const student = await createStudent(values);
              setSelectedStudentId(student.id);
              router.push("/menu");
            } catch {
              setError("Unable to register right now. Please try again.");
            } finally {
              setLoading(false);
            }
          })}
        >
          <Input
            label="Student Name"
            placeholder="Enter full name"
            error={errors.name?.message}
            {...register("name", {
              required: "Name is required",
            })}
          />

          <Input
            label="Class / Section"
            placeholder="Example: 8-A"
            error={errors.classSection?.message}
            {...register("classSection", {
              required: "Class / Section is required",
            })}
          />

          {error ? <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}

          <Button type="submit" className="w-full" loading={loading}>
            Continue
          </Button>
        </form>
      </Card>
    </section>
  );
}
