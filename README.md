# Don't Speak Digital website

Next.js, React, TypeScript and Tailwind CSS. Every page is static except Contact.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Where to change things

| To change | Edit |
|---|---|
| Phone, email, legal details, founder photo, menu, hero phrases, approach, founder experience | `src/content/site.ts` |
| Services | `src/content/services.ts` |
| Projects and case studies | `src/content/work.ts` |
| Articles | `src/content/articles.ts` |
| Colours, type sizes, corner radius | `src/app/globals.css` (`@theme`) |
| Contact form budget ranges and error messages | `src/lib/enquiry.ts` |
| Homepage scroll scenes (movement and timing) | `src/app/home.css`, `src/components/home/` |
| Homepage artwork | `public/images/scenes/` |
| Longer page copy | `src/app/<page>/page.tsx` |

**Publish an article:** set `status: "published"` and `date: "YYYY-MM-DD"`.

**Publish a case study:** replace the `null` fields with client-approved facts, then set `status: "published"`. Put images (1440 x 900) in `public/images/work/`. Leave `results` out unless they are verified.

Drafts are labelled, hidden from search engines and left out of the sitemap. To hide them completely, set `showDrafts: false` in `src/content/site.ts`.

**The parcel scene:** each slice is drawn to scale for the amounts in `src/components/home/OrderScene.tsx`. If you change an amount, the artwork needs to be redrawn to match.

**Reduced motion:** visitors who turn off animations, and phones held sideways, get a static version of the homepage. Check both when changing a scene.

## Before launch

- [ ] Confirm the public email address receives mail
- [ ] Set up the contact form (below) and send a real test enquiry
- [ ] Add the registered business name, registration number and Information Officer
- [ ] Have the privacy policy and website terms reviewed, then remove the draft note in `src/components/ui/Legal.tsx`
- [ ] Add a founder photo
- [ ] Review budget ranges, service promises and article drafts
- [ ] Get client approval for project names and screenshots
- [ ] Set `showDrafts: false`, or publish the drafts

## Contact form

The form sends email through [Resend](https://resend.com). Until it is configured, visitors are told their message was not sent and are shown the email address and phone number.

1. Create a Resend account and verify the sending domain.
2. Create an API key.
3. Set the three variables in `.env.example` in your hosting settings.

A hidden field catches simple spam. If spam becomes a problem, add rate limiting at your host.

## Deploy on Vercel

1. Push a branch to GitHub and import the repository in Vercel, or use the existing project.
2. Add the three environment variables for Production and Preview.
3. Check the preview link, including the contact form.
4. Merge into `main` to publish.
5. Submit `/sitemap.xml` in Google Search Console.

Any host that runs Node.js also works: `npm ci && npm run build && npm start`. Static-only hosting will not run the contact form.

`/portfolio` permanently redirects to `/our-work`.
