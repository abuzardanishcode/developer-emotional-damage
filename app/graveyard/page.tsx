import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GithubInput from "@/components/GithubInput";

export const metadata: Metadata = {
  title: "Project Graveyard",
  description: "See which repositories didn't make it.",
};

export default function GraveyardLandingPage() {
  return (
    <div className="noise flex min-h-screen flex-col">
      <Navbar />
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-5 py-24 text-center">
        <div className="bg-grid bg-grid-fade absolute inset-0" />
        <p className="relative label-tag mb-4">Project Graveyard</p>
        <h1 className="relative mb-3 text-balance font-mono text-3xl font-extrabold tracking-tight sm:text-4xl">
          WHOSE GRAVEYARD ARE WE DIGGING UP?
        </h1>
        <p className="relative mb-10 max-w-md text-balance text-muted">
          Enter a GitHub username. Rest in peace, various side projects.
        </p>
        <div className="relative flex w-full justify-center">
          <GithubInput autoFocus basePath="/graveyard" buttonLabel="DIG IT UP 🪦" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
