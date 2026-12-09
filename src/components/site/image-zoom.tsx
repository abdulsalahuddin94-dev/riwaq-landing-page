import { useState } from "react";
import { Maximize, Minus, Plus } from "lucide-react";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import { Button } from "@/components/ui/button";

export default function ImageZoom({ src, alt, labels }: {
  src: string;
  alt: string;
  labels: { zoomIn: string; zoomOut: string; reset: string };
}) {
  const [scale, setScale] = useState(1);
  return (
    <TransformWrapper minScale={1} maxScale={6} wheel={{ step: 0.002 }}
      onTransform={(_, state) => setScale(state.scale)}>
      {({ zoomIn, zoomOut, resetTransform }) => (
        <>
          <div className="image-view-tools">
            <Button variant="secondary" size="icon" aria-label={labels.zoomOut} title={labels.zoomOut}
              disabled={scale <= 1.01} onClick={() => zoomOut()}><Minus /></Button>
            <Button variant="secondary" size="icon" aria-label={labels.reset} title={labels.reset}
              onClick={() => resetTransform()}><Maximize /></Button>
            <Button variant="secondary" size="icon" aria-label={labels.zoomIn} title={labels.zoomIn}
              disabled={scale >= 5.99} onClick={() => zoomIn()}><Plus /></Button>
          </div>
          <TransformComponent wrapperClass="image-view-surface" contentClass="image-view-content">
            <img className="image-view-photo" src={src} alt={alt} draggable={false} />
          </TransformComponent>
        </>
      )}
    </TransformWrapper>
  );
}