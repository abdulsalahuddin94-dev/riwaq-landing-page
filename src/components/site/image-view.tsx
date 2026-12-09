import { lazy, Suspense, useState, type ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogPortal, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const ImageZoom = lazy(() => import("./image-zoom"));

const LABELS = {
  en: { open: "View image", close: "Close image", zoomIn: "Zoom in", zoomOut: "Zoom out", reset: "Fit image", loading: "Loading image…" },
  ar: { open: "عرض الصورة", close: "إغلاق الصورة", zoomIn: "تكبير", zoomOut: "تصغير", reset: "عرض الصورة كاملة", loading: "جارٍ تحميل الصورة…" },
};

export function ImageView({ src, alt, lang, className, children }: {
  src: string; alt: string; lang: "en" | "ar"; className: string; children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const labels = LABELS[lang];
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className={`image-view-trigger ${className}`} aria-label={`${labels.open}: ${alt}`}>
          {children}
        </Button>
      </DialogTrigger>
      {open && <DialogPortal>
        <DialogPrimitive.Overlay className="image-view-overlay" />
        <DialogPrimitive.Content className="image-view-dialog" dir={lang === "ar" ? "rtl" : "ltr"}
          aria-describedby={undefined}>
          <DialogTitle className="sr-only">{alt}</DialogTitle>
          <DialogClose asChild>
            <Button variant="secondary" size="icon" className="image-view-close" aria-label={labels.close} title={labels.close}><X /></Button>
          </DialogClose>
          <Suspense fallback={<p className="image-view-loading" role="status">{labels.loading}</p>}>
            <ImageZoom src={src} alt={alt} labels={labels} />
          </Suspense>
        </DialogPrimitive.Content>
      </DialogPortal>}
    </Dialog>
  );
}