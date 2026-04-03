import Image from "next/image";
import { useState } from "react";
import type { Snack } from "@/types";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface SnackCardProps {
  snack: Snack;
  onAdd: (snack: Snack, quantity: number) => void;
}

export function SnackCard({ snack, onAdd }: SnackCardProps) {
  const [showQuantity, setShowQuantity] = useState(false);
  const [quantity, setQuantity] = useState(1);

  return (
    <Card className="overflow-hidden border-orange-200 p-0">
      <Image src={snack.imageUrl} alt={snack.name} width={640} height={420} className="h-44 w-full object-cover" />
      <div className="space-y-2 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-orange-950">{snack.name}</h3>
          <span className="text-base font-semibold text-orange-800">Rs. {snack.price}</span>
        </div>
        <p className="text-base text-orange-700">{snack.description}</p>

        {!showQuantity ? (
          <Button type="button" className="w-full" onClick={() => setShowQuantity(true)}>
            Order
          </Button>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-md bg-orange-50 px-3 py-2">
              <button
                type="button"
                className="h-8 w-8 rounded-md border border-orange-300 text-lg font-semibold text-orange-800 disabled:opacity-40"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                disabled={quantity === 1}
              >
                -
              </button>
              <span className="text-base font-semibold text-orange-900">Qty: {quantity}</span>
              <button
                type="button"
                className="h-8 w-8 rounded-md border border-orange-300 text-lg font-semibold text-orange-800 disabled:opacity-40"
                onClick={() => setQuantity((prev) => Math.min(5, prev + 1))}
                disabled={quantity === 5}
              >
                +
              </button>
            </div>
            <Button
              type="button"
              className="w-full"
              onClick={() => {
                onAdd(snack, quantity);
                setQuantity(1);
                setShowQuantity(false);
              }}
            >
              Add To Cart
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
