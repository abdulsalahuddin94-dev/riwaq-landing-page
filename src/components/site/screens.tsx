import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ImageView } from "./image-view";

/** Real screens of the product, captured from the dashboard, the staff app and the guest page.
 *  Files live in public/screens/ and are refreshed with scripts/capture-screens.cjs (see docs/screens.md). */

export function BrowserShot({
  src,
  alt,
  url = "dashboard.yourhotel.com",
  className,
  eager = false,
  lang,
}: {
  src: string;
  alt: string;
  url?: string;
  className?: string;
  eager?: boolean;
  lang?: "en" | "ar";
}) {
  return (
    <Card tone="media" padding="none" className={className}>
      <div className="browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{url}</span>
      </div>
      {lang ? (
        <ImageView src={src} alt={alt} lang={lang} className="shot">
          <img className="image-view-thumb" src={src} alt={alt} loading={eager ? "eager" : "lazy"} width={2000} height={1250} />
        </ImageView>
      ) : <img className="shot" src={src} alt={alt} loading={eager ? "eager" : "lazy"} width={2000} height={1250} />}
    </Card>
  );
}

export function PhoneShot({ src, alt, className, lang }: { src: string; alt: string; className?: string; lang?: "en" | "ar" }) {
  if (lang) return (
    <ImageView src={src} alt={alt} lang={lang} className={cn("phone-shot", className)}>
      <img className="image-view-thumb" src={src} alt={alt} loading="lazy" width={755} height={1600} />
    </ImageView>
  );
  return <img className={cn("phone-shot", className)} src={src} alt={alt} loading="lazy" width={755} height={1600} />;
}
