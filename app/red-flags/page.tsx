import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GithubInput from "@/components/GithubInput";

export const metadata: Metadata = {
  title: "Red Flags",
  description: "Find out exactly how many red flags your GitHub is waving.",
};

export default function RedFlagsLandingPage() {
  return (
    <div className="noise flex min-h-screen flex-col">
      <Navbar />
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-5 py-24 text-center">
        <div className="bg-grid bg-grid-fade absolute inset-0" />
        <p className="relative label-tag mb-4">Red Flags</p>
        <h1 className="relative mb-3 text-balance font-mono text-3xl font-extrabold tracking-tight sm:text-4xl">
          WHOSE RED FLAGS ARE WE READING?
        </h1>
        <p className="relative mb-10 max-w-md text-balance text-muted">
          Enter a GitHub username. We&apos;ll tell HR everything they need to
          know.
        </p>
        <div className="relative flex w-full justify-center">
          <GithubInput autoFocus basePath="/red-flags" buttonLabel="FIND THE FLAGS 🚩" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
