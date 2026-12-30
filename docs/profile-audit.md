# Profile source audit

Reviewed the public repositories on 21 November 2026. The profile repository is the only repository edited. Source paths below are relative to each linked repository. Demo checks refer to the project page, not a full end-to-end application test.

| Project | What the source shows | Stack and evidence | Repository | Demo status and gaps |
| --- | --- | --- | --- | --- |
| AttendX | Attendance and timetable portal with teacher sessions and student QR scanning. | Next.js, React, TypeScript, PostgreSQL, Prisma, html5-qrcode. `package.json`, `prisma/schema.prisma`, `src/app/teacher/session/[sessionId]/page.tsx`, `src/app/student/scan/scanner-client.tsx`. | [attendx](https://github.com/omkarsx/attendx) | No working demo verified. Runtime requires application configuration and a database. |
| CyberGuard-AI | Interface for reviewing suspicious messages, URLs and emails, with awareness content. | Node.js, HTML, CSS, JavaScript. `package.json`, `server.js`, `public/`. | [CyberGuard-AI](https://github.com/omkarsx/CyberGuard-AI) | No working demo verified. No claim of detection accuracy. |
| Pandurang Online Services | English and Marathi service catalogue with a service request form. | HTML, CSS, JavaScript, Google Apps Script endpoint. `index.html`, `style.css`, `script.js`. | [Pandurang-Online-Services](https://github.com/omkarsx/Pandurang-Online-Services) | [Published page](https://omkarsx.github.io/Pandurang-Online-Services/) loaded. Form submission was not tested. |
| ReportGEN | Internship report workspace with editing, uploads and document export routes. | Next.js, TypeScript, PostgreSQL, Prisma, Tailwind CSS, NextAuth, Cloudinary, Docxtemplater, PDFKit. `package.json`, `prisma/schema.prisma`, `src/lib/docx.ts`, `src/lib/pdf.ts`, `src/lib/cloudinary.ts`, `src/lib/auth.ts`. | [reportgen1](https://github.com/omkarsx/reportgen1) | Reported domain did not resolve. The separate `reportgen` repository contains only a placeholder README. |
| OmkarX Portfolio | Portfolio site with project cards and a timeline. | HTML, CSS, JavaScript. `index.html`, `style.css`, `script.js`, `timeline.html`. | [omkarsx.github.io](https://github.com/omkarsx/omkarsx.github.io) | [Published page](https://omkarsx.github.io/) loaded. |

## Other claims

The name, role, brand and tagline come from the owner prompt. The recent AttendX and CyberGuard-AI commits support the project focus. The portfolio's `index.html` describes Arduino and ESP32 as learning topics. No physical board use, certifications, employment or skill ratings are claimed.

Git and GitHub are used for the repositories, and ESLint is listed in the AttendX and ReportGEN package files. Public repository code volume supplies the language chart. It does not measure proficiency.

## Review notes

No tracked profile files were removed or renamed. The existing banner and README were edited in place. A new workflow generates the profile graphics.
