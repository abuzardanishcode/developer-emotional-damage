import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GithubInput from "@/components/GithubInput";

export const metadata: Metadata = {
  title: "Analyze",
  description: "Enter a GitHub username and let DEVIL calculate the damage.",
};

export default function AnalyzePage() {
  return (
    <div className="noise flex min-h-screen flex-col">
      <Navbar />
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-5 py-24 text-center">
        <div className="bg-grid bg-grid-fade absolute inset-0" />
        <p className="relative label-tag mb-4">Analyze</p>
        <h1 className="relative mb-3 text-balance font-mono text-3xl font-extrabold tracking-tight sm:text-4xl">
          WHO ARE WE ROASTING TODAY?
        </h1>
        <p className="relative mb-10 max-w-md text-balance text-muted">
          Enter any public GitHub username. Yours, a friend&apos;s, your
          ex-coworker&apos;s — we don&apos;t ask questions.
        </p>
        <div className="relative flex w-full justify-center">
          <GithubInput autoFocus />
        </div>
      </main>
      <Footer />
    </div>
  );
}
