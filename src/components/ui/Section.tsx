import { cn } from "@/lib/utils";
import Container from "./Container";

interface SectionProps {
  id?: string;
  className?: string;
  containerClassName?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  children: React.ReactNode;
}

export default function Section({
  id,
  className,
  containerClassName,
  eyebrow,
  title,
  intro,
  children,
}: SectionProps) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", className)}>
      <Container className={containerClassName}>
        {(eyebrow || title || intro) && (
          <div className="mb-12 max-w-2xl">
            {eyebrow && (
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-brand-green">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                {title}
              </h2>
            )}
            {intro && (
              <p className="mt-4 text-lg text-slate-600">{intro}</p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
