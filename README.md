# Shubham Asbe: portfolio

Personal site of Shubham Asbe, Applied AI Engineer. Built with Next.js (App Router), React, TypeScript, Tailwind CSS and Framer Motion. Every page is static, so there is no backend or database.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # production build
npm run start    # serve the production build
```

## Where things live

```
src/
  app/                    routes, metadata, sitemap, robots, icons, social images
    projects/[slug]/      project detail pages, generated from the data file
  components/
    layout/               header, footer, social links
    sections/             one file per home page section
    projects/             project card, flow drawing, architecture diagram
    ui/                   buttons, section wrapper, tags, theme toggle, reveal
  data/                   all content: profile, projects, skills, experience,
                          certifications, navigation
  lib/                    site URL, theme script, social image helper
public/
  resume/                 resume PDF
  badges/                 certification badges
```

To change what the site says, edit `src/data`. Components rarely need changes.

## Common updates

**Replace the resume.** Overwrite `public/resume/Shubham_Asbe_Resume.pdf`, then change `resume.updated` in `src/data/profile.ts`. To use another file name, change `resume.path` too.

**Add a profile photo.** Put a square image of at least 400px in `public`, for example `public/profile.jpg`, and set `photo: "/profile.jpg"` in `src/data/profile.ts`. Until then the site shows a monogram.

**Add or edit a project.** Edit `src/data/projects.ts`. A new entry gets its card, detail page, diagram, social image and sitemap entry automatically. Entries with `published: false` are drafts and appear nowhere.

**Add a credential link.** Set `credentialUrl` on the entry in `src/data/certifications.ts`. The verify link appears by itself.

## Connect the contact form

Without setup, the form opens a pre-filled draft in the visitor's email app and says so. To have messages delivered directly:

1. Create a form at [Formspree](https://formspree.io), or any service that accepts JSON POST requests, and copy its endpoint.
2. For local use, copy `.env.example` to `.env.local` and set the endpoint:

   ```
   NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-form-id
   ```

3. On Vercel, add the same variable under Settings, Environment Variables, and redeploy. The value is read at build time.
4. Send yourself a test message.

The service receives the fields `name`, `email`, `subject` and `message`.

## Deploy to Vercel

1. Create an empty repository on GitHub, then push this folder:

   ```bash
   git init -b main
   git add .
   git commit -m "Portfolio website"
   git remote add origin https://github.com/ShubhamAsbe/<repository>.git
   git push -u origin main
   ```

2. At [vercel.com/new](https://vercel.com/new), import the repository. Vercel detects Next.js, so keep the default settings.
3. Add environment variables if you need them. Both are optional:
   - `NEXT_PUBLIC_SITE_URL`: your custom domain, for example `https://example.com`. Without it, the site uses the Vercel production domain.
   - `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`: see above.
4. Deploy. Later pushes to `main` deploy automatically.

After the first deploy, open `/sitemap.xml` and check that the links use your real domain, then submit it in Google Search Console.
