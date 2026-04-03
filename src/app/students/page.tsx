"use client";

import { useEffect, useState } from "react";
import { StudentListItem } from "@/components/domain/StudentListItem";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Loader } from "@/components/ui/Loader";
import { getOrders, getStudents } from "@/lib/mockApi";
import { getStudentTotalSpent } from "@/lib/spending";
import type { Order, Student } from "@/types";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    async function loadData() {
      setLoading(true);
      setError("");
      try {
        const [studentData, orderData] = await Promise.all([getStudents(), getOrders()]);
        if (!mounted) {
          return;
        }
        setStudents(studentData);
        setOrders(orderData);
      } catch {
        if (mounted) {
          setError("Unable to load students.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadData();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return <Loader text="Loading students..." />;
  }

  if (error) {
    return <ErrorState message={error} />;
  }

  if (students.length === 0) {
    return (
      <EmptyState
        title="No students available"
        description="Register from home page to create student profile."
        actionHref="/"
        actionText="Go to Home"
      />
    );
  }

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-3xl font-bold text-orange-950">Students</h1>
        <p className="text-base text-orange-700">View student profiles, spending, and order history.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {students.map((student) => (
          <StudentListItem
            key={student.id}
            student={student}
            totalSpent={getStudentTotalSpent(student.id, orders)}
          />
        ))}
      </div>
    </section>
  );
}
