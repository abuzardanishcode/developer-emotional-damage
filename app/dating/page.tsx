import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GithubInput from "@/components/GithubInput";

export const metadata: Metadata = {
  title: "Dating Profile",
  description: "Generate a developer dating profile from a public GitHub account.",
};

export default function DatingLandingPage() {
  return (
    <div className="noise flex min-h-screen flex-col">
      <Navbar />
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-5 py-24 text-center">
        <div className="bg-grid bg-grid-fade absolute inset-0" />
        <p className="relative label-tag mb-4">Dating Profile</p>
        <h1 className="relative mb-3 text-balance font-mono text-3xl font-extrabold tracking-tight sm:text-4xl">
          WHOSE DATING PROFILE ARE WE BUILDING?
        </h1>
        <p className="relative mb-10 max-w-md text-balance text-muted">
          Enter a GitHub username. Swipe with caution.
        </p>
        <div className="relative flex w-full justify-center">
          <GithubInput autoFocus basePath="/dating" buttonLabel="GENERATE MY DATING CARD 💘" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
