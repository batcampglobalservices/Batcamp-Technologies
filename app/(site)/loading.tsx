export default function Loading() {
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-px overflow-hidden" role="status" aria-label="Loading">
      <div className="h-full w-1/3 animate-[loading-bar_1.2s_var(--ease-in-out-quart)_infinite] bg-white" />
    </div>
  );
}
