import { siteSettings } from "@/data/site";

export function DemoRibbon() {
  if (!siteSettings.demoMode) return null;

  return (
    <p className="rounded-full border border-on-dark/15 px-3 py-1.5 text-center">
      Demo prepared for Tweya Consulting Engineers
    </p>
  );
}
