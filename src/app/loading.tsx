export default function Loading() {
  return (
    <div role="status" className="grid min-h-[60vh] place-items-center">
      <span className="sr-only">Loading</span>
      <span
        aria-hidden="true"
        className="size-12 animate-spin rounded-full border-4 border-line border-t-amber"
      />
    </div>
  );
}
