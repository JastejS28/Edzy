import Link from "next/link";
import { Card } from "@/components/ui/Card";
import type { Student } from "@/types";

interface StudentListItemProps {
  student: Student;
  totalSpent: number;
}

export function StudentListItem({ student, totalSpent }: StudentListItemProps) {
  return (
    <Card className="space-y-2">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-xl font-semibold text-orange-950">{student.name}</h3>
        <span className="rounded-md bg-orange-100 px-2 py-1 text-sm text-orange-700">{student.classSection}</span>
      </div>
      <p className="text-base text-orange-700">Referral Code: {student.referralCode}</p>
      <p className="text-base font-medium text-orange-900">Total Spent: Rs. {totalSpent}</p>
      <Link
        href={`/students/${student.id}`}
        className="inline-flex rounded-md bg-orange-600 px-3 py-1.5 text-base text-white hover:bg-orange-500"
      >
        View Details
      </Link>
    </Card>
  );
}
