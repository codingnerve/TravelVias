# TravelVias

Marketing and lead-generation website for TravelVias, an independent satellite radio assistance service. Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
npm run lint
```

## Before launch

Copy `.env.example` to `.env.local` (or set the same variables on your host).

- **Email.** Confirm that `support@travelvias.com` exists, or change it.
- **Enquiry delivery.** Set `ENQUIRY_WEBHOOK_URL`. Each enquiry is POSTed there as JSON. Without it, development shows the success message and logs a warning; production shows an error asking visitors to call.
- **Legal pages.** Have the Privacy Policy, Terms and Disclaimer reviewed. They do not name a registered company or governing law.

`NEXT_PUBLIC_` values are read at build time, so rebuild after changing them.

## Where things are

- `src/lib/site.ts`: name, phone, email, address, independence notice
- `src/lib/services.ts`: the five radio services and their detail pages
- `src/lib/guides.ts`: self-help guides on the support page
- `src/lib/content.ts`: homepage and support FAQs, and customer testimonials (real ones only)
- `src/lib/enquiry.ts`: form validation shared by browser and server
- `src/app/contact/actions.ts`: enquiry delivery
- `src/components`: shared UI

Photos in `public/images` are from Unsplash.
