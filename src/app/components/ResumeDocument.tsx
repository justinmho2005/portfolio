import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

const fallback = <p role="status">Preview unavailable. Open the PDF in a new tab or download it.</p>;

export default function ResumeDocument({ href, zoom }: { href: string; zoom: number }) {
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [pages, setPages] = useState(0);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(container.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container}>
      <Document file={href} error={fallback} loading="Loading resume…" externalLinkTarget="_blank"
        onLoadSuccess={({ numPages }) => setPages(numPages)}>
        {width > 0 && Array.from({ length: pages }, (_, i) => (
          <Page key={i} pageNumber={i + 1} width={width} scale={zoom / 100}
            devicePixelRatio={Math.min(window.devicePixelRatio, 2)} error={fallback} />
        ))}
      </Document>
    </div>
  );
}
