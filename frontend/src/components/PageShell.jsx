"use client";

/** Thin client shell so project/[id] can import it; children may still be RSC. */
export default function PageShell({ children }) {
  return (
    <main className="bg-[#121212] min-h-dvh">
      <div className="relative z-10">{children}</div>
    </main>
  );
}
