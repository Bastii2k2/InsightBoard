# SOP: Export Engine (`src/tools/exportEngine.js`)

## Goal
Capture the rendered dashboard DOM and export it as PDF or PNG file.

## Process (PDF)
1. Call `html2canvas(document.getElementById('dashboard-export'), { scale: 2, useCORS: true })`
2. Get canvas → convert to image data (`canvas.toDataURL('image/png')`)
3. Create `jsPDF` instance, add image. If dashboard height > one A4 page, split into multiple pages.
4. Call `pdf.save('insightboard-report.pdf')` → browser triggers download.

## Process (PNG)
1. Call `html2canvas(...)` as above.
2. Call `canvas.toBlob(blob => ...)` → create object URL → trigger `<a>` download → revoke URL.

## Target Element
- The exported root element must have `id="dashboard-export"`.

## Constraints
- Charts must be fully rendered before calling (use `setTimeout` or await render flags).

## Self-Annealing Notes
> Inserted errors and learnings here after failures in Phase 5.
