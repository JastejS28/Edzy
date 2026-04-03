"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { getStudents } from "@/lib/mockApi";
import { useCartStore } from "@/store/useCartStore";

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const selectedStudentId = useCartStore((state) => state.selectedStudentId);
  const setSelectedStudentId = useCartStore((state) => state.setSelectedStudentId);
  const clearCart = useCartStore((state) => state.clearCart);
  const [students, setStudents] = useState<Awaited<ReturnType<typeof getStudents>>>([]);
  const isLoggedIn = Boolean(selectedStudentId);

  useEffect(() => {
    getStudents().then(setStudents).catch(() => setStudents([]));
  }, [selectedStudentId]);

  const selectedStudent = students.find((student) => student.id === selectedStudentId);

  if (pathname === "/" || pathname === "/register") {
    return null;
  }

  return (
    <header className="border-b border-orange-200 bg-orange-50/80">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Image src="/school-logo.svg" alt="School logo" width={40} height={40} className="h-10 w-10 rounded-md" />
          <div>
            <p className="text-base font-semibold text-orange-950">Sun Public School</p>
            <p className="text-sm text-orange-700">Canteen Ordering Prototype</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {selectedStudent ? (
            <button
              type="button"
              className="rounded-md bg-orange-100 px-3 py-2 text-sm text-orange-900 hover:bg-orange-200"
              onClick={() => router.push(`/students/${selectedStudent.id}`)}
            >
              {selectedStudent.name} ({selectedStudent.classSection})
            </button>
          ) : (
            <div className="rounded-md bg-orange-100 px-3 py-2 text-sm text-orange-900">
              Active Student: Register first
            </div>
          )}
          {isLoggedIn ? (
            <button
              type="button"
              className="rounded-md bg-orange-600 px-3 py-2 text-sm font-medium text-white hover:bg-orange-500"
              onClick={() => {
                clearCart();
                setSelectedStudentId(null);
                router.push("/");
              }}
            >
              Logout
            </button>
          ) : null}
        </div>
      </div>
    </header>
  );
}
