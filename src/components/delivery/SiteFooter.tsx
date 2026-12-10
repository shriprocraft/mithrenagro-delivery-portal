export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-0.5 px-4 py-3 text-center text-xs leading-relaxed text-app-muted">
      <p>© 2026 Mithren Agro. All rights reserved.</p>
      <p>Mithren Agro is owned and operated by Mithren Agro.</p>
      <p className="mt-1 text-app-text">
        Crafted &amp; Engineered by{" "}
        <a
          href="https://shriprocraft.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm font-medium text-primary hover:text-primary-dark hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Shri Pro Craft
        </a>
      </p>
      <p className="text-[11px]">Application Development · Technology Infrastructure · Maintenance</p>
    </footer>
  );
}
