import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BattleForm from "@/components/BattleForm";

export const metadata: Metadata = {
  title: "Battle",
  description: "Compare two GitHub profiles head-to-head. DEVIL declares a winner.",
};

export default function BattlePage({
  searchParams,
}: {
  searchParams: { a?: string; b?: string };
}) {
  return (
    <div className="noise flex min-h-screen flex-col">
      <Navbar />
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-5 py-24 text-center">
        <div className="bg-grid bg-grid-fade absolute inset-0" />
        <p className="relative label-tag mb-4">Devil Battle</p>
        <h1 className="relative mb-3 text-balance font-mono text-3xl font-extrabold tracking-tight sm:text-4xl">
          ROAST YOUR FRIEND
        </h1>
        <p className="relative mb-10 max-w-md text-balance text-muted">
          Two GitHub profiles enter. DEVIL compares everything and declares a
          winner. Nobody&apos;s feelings are considered.
        </p>
        <div className="relative w-full">
          <BattleForm initialA={searchParams.a ?? ""} initialB={searchParams.b ?? ""} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
