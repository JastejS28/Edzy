"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CartItemRow } from "@/components/domain/CartItemRow";
import { CartSummary } from "@/components/domain/CartSummary";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Modal } from "@/components/ui/Modal";
import { createOrder, getStudents } from "@/lib/mockApi";
import { getCartTotal, useCartStore } from "@/store/useCartStore";
import type { Student } from "@/types";

export default function CartPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const items = useCartStore((state) => state.items);
  const selectedStudentId = useCartStore((state) => state.selectedStudentId);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    getStudents().then(setStudents).catch(() => setStudents([]));
  }, []);

  const selectedStudent = students.find((student) => student.id === selectedStudentId);
  const total = useMemo(() => getCartTotal(items), [items]);

  const confirmationContent = (
    <div className="space-y-4">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl">
        ✓
      </div>
      <div className="text-center">
        <p className="text-xl font-bold text-emerald-700">Order Confirmed</p>
        <p className="mt-1 text-base text-orange-900">Your order will take around 15 minutes.</p>
      </div>
      <div className="rounded-lg border border-orange-200 bg-orange-50 p-3 text-sm text-orange-800">
        You can track your order history in your profile page.
      </div>
      <div className="flex justify-center">
        <Link
          href="/menu"
          className="rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-500"
          onClick={() => setIsConfirmOpen(false)}
        >
          Back to Menu
        </Link>
      </div>
    </div>
  );

  if (items.length === 0) {
    return (
      <section className="space-y-4">
        <EmptyState
          title="Your cart is empty"
          description="Go to menu and add snacks to place an order."
          actionHref="/menu"
          actionText="Browse Menu"
        />
        <Modal isOpen={isConfirmOpen} title="Order Status" onClose={() => setIsConfirmOpen(false)}>
          {confirmationContent}
        </Modal>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-orange-950">Cart</h1>
        <p className="text-base text-orange-700">
          {selectedStudent ? `Ordering for ${selectedStudent.name} (${selectedStudent.classSection})` : "Select a student from menu order form"}
        </p>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <CartItemRow
            key={item.snackId}
            item={item}
            onUpdateQty={updateQuantity}
            onRemove={removeItem}
          />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-start">
        <CartSummary itemsCount={items.length} total={total} />

        <div className="flex flex-col gap-2">
          <Button
            type="button"
            loading={submitting}
            onClick={async () => {
              if (!selectedStudentId) {
                return;
              }

              setSubmitting(true);
              setSubmitError("");
              try {
                await createOrder({ studentId: selectedStudentId, items });
                await new Promise<void>((resolve) => {
                  setTimeout(() => resolve(), 1500);
                });
                clearCart();
                setIsConfirmOpen(true);
              } catch {
                setSubmitError("Order failed. Please try again.");
              } finally {
                setSubmitting(false);
              }
            }}
          >
            Place Order
          </Button>

          <Button type="button" variant="secondary" onClick={clearCart}>
            Clear Cart
          </Button>

          <Link href="/menu" className="rounded-md border border-orange-300 bg-orange-50 px-4 py-2 text-center text-sm text-orange-800 hover:bg-orange-100">
            Add More Items
          </Link>
        </div>
      </div>

      {submitError ? <ErrorState message={submitError} /> : null}

      <Modal isOpen={isConfirmOpen} title="Order Status" onClose={() => setIsConfirmOpen(false)}>
        {confirmationContent}
      </Modal>
    </section>
  );
}
