"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SnackCard } from "@/components/domain/SnackCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Loader } from "@/components/ui/Loader";
import { getSnacks, getStudents } from "@/lib/mockApi";
import { useCartStore } from "@/store/useCartStore";
import type { Snack, Student } from "@/types";

export default function MenuPage() {
  const router = useRouter();
  const [toastMessage, setToastMessage] = useState("");
  const [snacks, setSnacks] = useState<Snack[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const selectedStudentId = useCartStore((state) => state.selectedStudentId);
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    let mounted = true;

    async function loadPageData() {
      setLoading(true);
      setError("");
      try {
        const [snackData, studentData] = await Promise.all([getSnacks(), getStudents()]);
        if (!mounted) {
          return;
        }
        setSnacks(snackData);
        setStudents(studentData);
        if (studentData.length === 0 || !selectedStudentId) {
          router.replace("/register");
        }
      } catch {
        if (mounted) {
          setError("Unable to load menu data.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadPageData();
    return () => {
      mounted = false;
    };
  }, [router, selectedStudentId]);

  useEffect(() => {
    if (!toastMessage) {
      return;
    }

    const timer = setTimeout(() => {
      setToastMessage("");
    }, 4000);

    return () => clearTimeout(timer);
  }, [toastMessage]);

  if (loading) {
    return <Loader text="Loading menu..." />;
  }

  if (error) {
    return <ErrorState message={error} />;
  }

  if (students.length === 0) {
    return (
      <EmptyState
        title="No students found"
        description="Register before placing orders."
        actionHref="/register"
        actionText="Go to Register"
      />
    );
  }

  const activeStudent = students.find((student) => student.id === selectedStudentId);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-orange-950">Menu</h1>
          <p className="text-base text-orange-700">Choose snacks and add them to cart.</p>
        </div>
        <Link href="/cart" className="rounded-md bg-orange-600 px-4 py-2 text-base font-medium text-white hover:bg-orange-500">
          Go to Cart ({items.length})
        </Link>
      </div>

      <p className="text-lg font-semibold text-orange-900">
        Welcome {activeStudent?.name ?? "User Name"}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {snacks?.map((snack) => (
          <SnackCard
            key={snack.id}
            snack={snack}
            onAdd={(targetSnack, quantity) => {
              if (!selectedStudentId) {
                setToastMessage("Please register or login first.");
                return;
              }

              const result = addItem(selectedStudentId, {
                snackId: targetSnack.id,
                name: targetSnack.name,
                image: targetSnack.imageUrl,
                price: targetSnack.price,
                quantity,
              });

              if (!result.ok) {
                setToastMessage(result.message ?? "Unable to add item");
                return;
              }

              setToastMessage(`${targetSnack.name} x ${quantity} added to cart`);
            }}
          />
        ))}
      </div>

      {toastMessage ? (
        <div className="fixed bottom-5 right-5 z-50 rounded-lg border border-orange-300 bg-orange-100 px-4 py-3 text-sm font-medium text-orange-900 shadow-lg">
          {toastMessage}
        </div>
      ) : null}
    </section>
  );
}
