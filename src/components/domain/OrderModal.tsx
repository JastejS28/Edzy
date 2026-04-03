"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import type { Snack, Student } from "@/types";

interface FormValues {
  studentId: string;
  quantity: number;
}

interface OrderModalProps {
  isOpen: boolean;
  snack: Snack | null;
  students: Student[];
  defaultStudentId: string | null;
  onClose: () => void;
  onSubmitOrder: (values: FormValues) => void;
}

export function OrderModal({
  isOpen,
  snack,
  students,
  defaultStudentId,
  onClose,
  onSubmitOrder,
}: OrderModalProps) {
  const {
    register,
    reset,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      studentId: defaultStudentId ?? "",
      quantity: 1,
    },
  });

  useEffect(() => {
    setValue("studentId", defaultStudentId ?? "");
  }, [defaultStudentId, setValue]);

  useEffect(() => {
    if (!isOpen) {
      reset({ studentId: defaultStudentId ?? "", quantity: 1 });
    }
  }, [defaultStudentId, isOpen, reset]);

  return (
    <Modal isOpen={isOpen} title={`Order ${snack?.name ?? "Snack"}`} onClose={onClose}>
      <form
        onSubmit={handleSubmit((values) => {
          onSubmitOrder(values);
          onClose();
        })}
        className="space-y-4"
      >
        <Select
          label="Select Student"
          error={errors.studentId?.message}
          {...register("studentId", { required: "Please select a student" })}
        >
          <option value="">Choose student</option>
          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name} - {student.classSection}
            </option>
          ))}
        </Select>

        <Input
          label="Quantity (1-5)"
          type="number"
          min={1}
          max={5}
          error={errors.quantity?.message}
          {...register("quantity", {
            required: "Quantity is required",
            valueAsNumber: true,
            min: { value: 1, message: "Minimum quantity is 1" },
            max: { value: 5, message: "Maximum quantity is 5" },
          })}
        />

        <Button type="submit" className="w-full">
          Add to Cart
        </Button>
      </form>
    </Modal>
  );
}
