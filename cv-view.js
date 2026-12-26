// This module loads only when the CV tab is selected. All rendering stays on this site.
import { getDocument, GlobalWorkerOptions, TextLayer } from "./assets/pdfjs/pdf.min.js";

GlobalWorkerOptions.workerSrc = new URL("./assets/pdfjs/pdf.worker.min.js", import.meta.url).href;

function addLink(sheet, viewport, annotation) {
  const { url, unsafeUrl, rect } = annotation;
  let href = url;
  if (!href && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(unsafeUrl)) href = "mailto:" + unsafeUrl;
  if (!rect || !/^(https?:\/\/|mailto:|tel:)/i.test(href || "")) return;

  const [x1, y1, x2, y2] = viewport.convertToViewportRectangle(rect);
  const link = document.createElement("a");
  link.href = href;
  link.setAttribute("aria-label", href.replace(/^(mailto|tel):/, ""));
  if (/^https?:/i.test(href)) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  Object.assign(link.style, {
    left: Math.min(x1, x2) / viewport.width * 100 + "%",
    top: Math.min(y1, y2) / viewport.height * 100 + "%",
    width: Math.abs(x1 - x2) / viewport.width * 100 + "%",
    height: Math.abs(y1 - y2) / viewport.height * 100 + "%"
  });
  sheet.append(link);
}

export async function renderCV(container, path, signal) {
  const loading = getDocument({ url: path, isEvalSupported: false });
  const resize = new ResizeObserver(entries => {
    for (const { target, contentRect } of entries) {
      target.style.setProperty("--total-scale-factor", contentRect.width / target.dataset.width);
    }
  });
  signal.addEventListener("abort", () => {
    resize.disconnect();
    loading.destroy();
  }, {once:true});
  const pdf = await loading.promise;

  for (let number = 1; number <= pdf.numPages; number++) {
    if (signal.aborted) return;
    const page = await pdf.getPage(number);
    const view = page.getViewport({scale: 1});
    const sheet = document.createElement("div");
    sheet.className = "cv-sheet";
    sheet.setAttribute("role", "group");
    sheet.setAttribute("aria-label", `Page ${number} of ${pdf.numPages}`);
    sheet.dataset.width = view.width;
    sheet.style.aspectRatio = view.width + " / " + view.height;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    const scale = Math.min(3.5, 2048 / view.width);
    const printView = page.getViewport({scale});
    canvas.width = Math.ceil(printView.width);
    canvas.height = Math.ceil(printView.height);
    const text = document.createElement("div");
    text.className = "cv-text";
    sheet.append(canvas, text);
    if (signal.aborted) return;
    container.append(sheet);
    resize.observe(sheet);

    const layer = new TextLayer({container: text, viewport: view, textContentSource: page.streamTextContent()});
    const [annotations] = await Promise.all([
      page.getAnnotations({intent:"display"}),
      page.render({canvas, viewport: printView}).promise,
      layer.render()
    ]);
    if (signal.aborted) return;
    for (const annotation of annotations) addLink(sheet, view, annotation);
    page.cleanup();
  }
  container.setAttribute("aria-busy", "false");
}
