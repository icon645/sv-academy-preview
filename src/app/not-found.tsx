import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/section";

export default function NotFound() {
  return (
    <section className="hero-radial relative grid min-h-[100svh] place-items-center overflow-hidden py-32">
      <div className="hex-pattern absolute inset-0" aria-hidden="true" />
      <Container className="relative text-center">
        <div className="mx-auto max-w-2xl">
          <p className="font-numeric text-[clamp(5rem,16vw,10rem)] font-medium leading-none text-forest-600">
            404
          </p>
          <h1 className="mt-6 font-display text-3xl text-heading sm:text-4xl">
            This Page Has Moved Beyond the Chart
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-8 text-secondary">
            The page you are looking for does not exist or may have moved. Return to the academy
            homepage or explore our financial market learning areas.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link href="/courses" className="btn-outline">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Explore Courses
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}