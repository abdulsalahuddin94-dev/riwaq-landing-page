import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Real screens of the product, captured from the dashboard, the staff app and the guest page.
 *  Files live in public/screens/ and are refreshed with scripts/capture-screens.cjs (see docs/screens.md). */

export function BrowserShot({
  src,
  alt,
  url = "dashboard.yourhotel.com",
  className,
  eager = false,
}: {
  src: string;
  alt: string;
  url?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <Card tone="media" padding="none" className={className}>
      <div className="browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{url}</span>
      </div>
      <img className="shot" src={src} alt={alt} loading={eager ? "eager" : "lazy"} width={2000} height={1250} />
    </Card>
  );
}

export function PhoneShot({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return <img className={cn("phone-shot", className)} src={src} alt={alt} loading="lazy" width={755} height={1600} />;
}
