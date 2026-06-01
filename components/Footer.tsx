import { PHONE_DISPLAY, SALON_NAME } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-card-border bg-background-alt py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p className="font-serif text-lg font-semibold text-foreground">
          {SALON_NAME}
        </p>
        <p className="text-sm text-muted">
          &copy; {year} {SALON_NAME}. All rights reserved.
        </p>
        <a
          href={`tel:+923204139429`}
          className="text-sm font-medium text-primary-dark transition-colors hover:text-primary"
        >
          {PHONE_DISPLAY}
        </a>
      </div>
    </footer>
  );
}
