export default function Loading() {
  return (
    <div className="min-h-screen bg-Midnight-Slate flex items-center justify-center" role="status" aria-label="Chargement">
      <span className="size-10 rounded-full border-4 border-Calm-Azure/30 border-t-Calm-Azure animate-spin" />
    </div>
  );
}
