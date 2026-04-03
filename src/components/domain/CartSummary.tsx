import { Card } from "@/components/ui/Card";

interface CartSummaryProps {
  itemsCount: number;
  total: number;
}

export function CartSummary({ itemsCount, total }: CartSummaryProps) {
  return (
    <Card className="space-y-2">
      <h3 className="text-lg font-semibold text-zinc-900">Order Summary</h3>
      <div className="flex items-center justify-between text-sm text-zinc-600">
        <span>Total Items</span>
        <span>{itemsCount}</span>
      </div>
      <div className="flex items-center justify-between text-base font-semibold text-zinc-900">
        <span>Total Payable</span>
        <span>Rs. {total}</span>
      </div>
    </Card>
  );
}
