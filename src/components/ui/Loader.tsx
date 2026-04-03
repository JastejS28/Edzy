export function Loader({ text = "Loading..." }: { text?: string }) {
  return (
    <div className="rounded-md border border-orange-200 bg-orange-50 p-4 text-sm text-orange-700">
      {text}
    </div>
  );
}
