import Link from "next/link";
import { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  actionHref?: string;
  actionText?: string;
  extra?: ReactNode;
}

export function EmptyState({ title, description, actionHref, actionText, extra }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-orange-300 bg-orange-50 p-6 text-center">
      <h3 className="text-lg font-semibold text-orange-950">{title}</h3>
      <p className="mt-2 text-sm text-orange-700">{description}</p>
      {actionHref && actionText ? (
        <Link
          href={actionHref}
          className="mt-4 inline-flex rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-500"
        >
          {actionText}
        </Link>
      ) : null}
      {extra ? <div className="mt-4">{extra}</div> : null}
    </div>
  );
}
