"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ErrorState } from "@/components/ui/ErrorState";
import { Loader } from "@/components/ui/Loader";
import { getOrders, getStudentById } from "@/lib/mockApi";
import { getStudentTotalSpent } from "@/lib/spending";
import { useCartStore } from "@/store/useCartStore";
import type { Order, Student } from "@/types";

export default function StudentDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const setSelectedStudentId = useCartStore((state) => state.setSelectedStudentId);

  const id = typeof params.id === "string" ? params.id : "";
  const [student, setStudent] = useState<Student | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    async function loadData() {
      if (!id) {
        setLoading(false);
        setError("Invalid student id.");
        return;
      }

      setLoading(true);
      setError("");
      try {
        const [studentData, orderData] = await Promise.all([getStudentById(id), getOrders()]);
        if (!mounted) {
          return;
        }
        setStudent(studentData);
        setOrders(orderData);
      } catch {
        if (mounted) {
          setError("Unable to load this student profile.");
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
  }, [id]);

  if (loading) {
    return <Loader text="Loading student details..." />;
  }

  if (error || !student) {
    return <ErrorState message={error || "Unable to load this student profile."} />;
  }

  const studentOrders = orders.filter((order) => order.studentId === student.id);
  const totalSpent = getStudentTotalSpent(student.id, orders);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-orange-950">{student.name}</h1>
          <p className="text-base text-orange-700">Class: {student.classSection}</p>
        </div>

        <Button
          type="button"
          onClick={() => {
            setSelectedStudentId(student.id);
            router.push("/menu");
          }}
        >
          Place New Order
        </Button>
      </div>

      <Card className="space-y-2">
        <p className="text-base text-orange-700">Referral Code: {student.referralCode}</p>
        <p className="text-base font-semibold text-orange-900">Total Spent: Rs. {totalSpent}</p>
      </Card>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-orange-950">Past Orders</h2>

        {studentOrders.length === 0 ? (
          <Card>
            <p className="text-sm text-orange-700">No orders yet for this student.</p>
            <Link href="/menu" className="mt-3 inline-flex rounded-md bg-orange-600 px-3 py-1.5 text-sm text-white hover:bg-orange-500">
              Order from Menu
            </Link>
          </Card>
        ) : (
          <div className="space-y-3">
            {studentOrders.map((order) => (
              <Card key={order.id} className="space-y-2">
                <p className="text-xs text-zinc-500">{new Date(order.createdAt).toLocaleString()}</p>
                <div className="space-y-1">
                  {order.items.map((item) => (
                    <div key={`${order.id}-${item.snackId}`} className="flex items-center justify-between text-sm">
                      <span>
                        {item.snackName} x {item.quantity}
                      </span>
                      <span>Rs. {item.payableAmount}</span>
                    </div>
                  ))}
                </div>
                <p className="text-sm font-semibold text-zinc-900">Order Total: Rs. {order.totalAmount}</p>
              </Card>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
