import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-5 font-mono">
      <p className="text-accent">404: page not found</p>
      <Link href="/" className="text-muted underline hover:text-ink">cd ~</Link>
    </main>
  );
}
