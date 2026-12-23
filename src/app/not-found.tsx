import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] flex-col items-start justify-center bg-obsidian px-4 pt-20 text-white sm:px-6">
      <p className="v-mono text-neon">404 — NOT FOUND</p>
      <h1 className="v-display mt-4 text-white">PAGE OUTSIDE THE FRAME</h1>
      <Link href="/" className="v-nav mt-8 bg-neon px-5 py-3 text-obsidian hover:bg-white">
        BACK TO HOME &gt;&gt;
      </Link>
    </section>
  );
}
