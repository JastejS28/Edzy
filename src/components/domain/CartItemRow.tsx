import Image from "next/image";
import { Button } from "@/components/ui/Button";
import type { CartItem } from "@/types";

interface CartItemRowProps {
  item: CartItem;
  onUpdateQty: (snackId: string, qty: number) => void;
  onRemove: (snackId: string) => void;
}

export function CartItemRow({ item, onUpdateQty, onRemove }: CartItemRowProps) {
  return (
    <div className="grid gap-3 rounded-lg border border-orange-200 bg-white p-3 md:grid-cols-[72px_1fr_auto_auto_auto] md:items-center">
      <Image src={item.image} alt={item.name} width={72} height={72} className="h-[72px] w-[72px] rounded-md object-cover" />
      <div>
        <p className="text-sm font-semibold text-orange-950">{item.name}</p>
        <p className="text-xs text-orange-700">Rs. {item.price} each</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="h-8 w-8 rounded-md border border-orange-300 text-lg font-semibold text-orange-800 disabled:opacity-40"
          onClick={() => onUpdateQty(item.snackId, item.quantity - 1)}
          disabled={item.quantity <= 1}
        >
          -
        </button>
        <span className="min-w-10 text-center text-sm font-semibold text-orange-900">{item.quantity}</span>
        <button
          type="button"
          className="h-8 w-8 rounded-md border border-orange-300 text-lg font-semibold text-orange-800 disabled:opacity-40"
          onClick={() => onUpdateQty(item.snackId, item.quantity + 1)}
          disabled={item.quantity >= 5}
        >
          +
        </button>
      </div>
      <p className="text-sm font-semibold text-orange-900">Rs. {item.price * item.quantity}</p>
      <Button type="button" variant="danger" onClick={() => onRemove(item.snackId)}>
        Remove
      </Button>
    </div>
  );
}
