import type { Order } from "@/types";

export function getStudentTotalSpent(studentId: string, orders: Order[]): number {
  return orders
    .filter((order) => order.studentId === studentId)
    .reduce((sum, order) => sum + order.totalAmount, 0);
}
