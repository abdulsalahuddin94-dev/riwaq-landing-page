import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { BrowserShot } from "./screens";
import { useReducedMotion } from "./motion";
import type { Copy, DeskPage } from "./copy";

/** Mobile follows deliberate swipe/tap navigation, never the page's scroll progress. */
export function DeskMobile({ t, shots }: { t: Copy; shots: Record<DeskPage, string> }) {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const nav = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const pages = t.desk.pages;
  const current = pages[selected];
  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => { api.off("select", update); api.off("reInit", update); };
  }, [api]);
  useEffect(() => {
    const container = nav.current;
    const button = container?.querySelector('[aria-pressed="true"]');
    if (!container || !button) return;
    const frame = container.getBoundingClientRect();
    const item = button.getBoundingClientRect();
    const delta = item.left < frame.left ? item.left - frame.left : item.right > frame.right ? item.right - frame.right : 0;
    if (delta) container.scrollBy({ left: delta, behavior: reduce ? "instant" : "smooth" });
  }, [selected, reduce]);
  if (!current) return null;
  const previous = pages[selected - 1];
  const next = pages[selected + 1];
  const PreviousIcon = t.dir === "rtl" ? ArrowRight : ArrowLeft;
  const NextIcon = t.dir === "rtl" ? ArrowLeft : ArrowRight;
  return (
    <div className="x-container x-desk-mobile">
      <h2 className="x-h1">{t.desk.title}</h2>
      <Carousel setApi={setApi} opts={{ direction: t.dir, align: "start", duration: reduce ? 0 : 25 }}
        dir={t.dir} aria-label={t.desk.title} className="x-desk-carousel">
        <div ref={nav} className="x-desk-mobile-nav">
          {pages.map((page, i) => (
            <Button key={page.id} variant={selected === i ? "secondary" : "ghost"}
              aria-pressed={selected === i} onClick={() => api?.scrollTo(i, reduce)}>
              {page.label}
            </Button>
          ))}
        </div>
        <CarouselContent className="x-desk-mobile-track">
          {pages.map((page, i) => (
            <CarouselItem key={page.id} className="x-desk-mobile-slide" aria-label={page.label}
              inert={selected !== i}>
              <BrowserShot src={shots[page.id]} alt={t.desk.shotAlt.replace("{page}", page.label)}
                url={t.desk.window} lang={t.lang} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="x-desk-mobile-controls">
          <span className="x-desk-mobile-count" dir="ltr">{String(selected + 1).padStart(2, "0")} / {String(pages.length).padStart(2, "0")}</span>
          <div className="x-desk-mobile-arrows">
            <Button variant="outline" size="icon" disabled={!previous} aria-label={previous?.label ?? current.label}
              title={previous?.label} onClick={() => api?.scrollPrev(reduce)}><PreviousIcon /></Button>
            <Button variant="outline" size="icon" disabled={!next} aria-label={next?.label ?? current.label}
              title={next?.label} onClick={() => api?.scrollNext(reduce)}><NextIcon /></Button>
          </div>
        </div>
        <div className="x-desk-mobile-description" aria-live="polite" aria-atomic="true">
          <h3>{current.label}</h3>
          <p>{current.text}</p>
        </div>
      </Carousel>
    </div>
  );
}