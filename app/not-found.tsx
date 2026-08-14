import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="noise flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-5 py-24 text-center">
        <p className="mb-4 text-5xl">👻</p>
        <h1 className="font-mono text-3xl font-bold text-foreground sm:text-4xl">
          404: Page not found.
        </h1>
        <p className="mt-3 text-muted">
          Maybe it finally escaped the internet.
        </p>
        <Link href="/" className="btn-primary mt-8">
          BACK TO SAFETY
        </Link>
      </main>
      <Footer />
    </div>
  );
}
