# QUROVATE Website

A responsive, static website for QUROVATE, a website development agency.

## Included
- Responsive homepage with Services, Approach, Work, FAQs and Contact sections
- QUROVATE logo supplied for this project
- WhatsApp enquiry form (opens WhatsApp with a pre-filled message)
- Email and WhatsApp contact links
- SEO metadata and favicon
- No backend or database required

## Run locally
You can open `index.html` directly, or use VS Code's Live Server extension.

## Deploy to Firebase Hosting
1. Install Node.js (LTS) and Firebase CLI:
   `npm install -g firebase-tools`
2. Sign in:
   `firebase login`
3. From this project folder, initialize Hosting:
   `firebase init hosting`
4. Select your Firebase project.
5. Set the public directory to `.` (a single dot).
6. Configure as a single-page app: `No` (this is a static one-page site).
7. If asked to overwrite `index.html`, choose `No`.
8. Deploy:
   `firebase deploy --only hosting`

A sample `firebase.json` is included. Review it and ensure the selected Firebase project is the correct one before deploying.

## Important notes
- The contact form does not save submissions to a database. It prepares a WhatsApp message; the visitor must press Send in WhatsApp.
- Portfolio cards are clearly labelled illustrative concepts, not completed client projects. Replace them with real, permission-cleared work when available.
- Social links, custom domain and any verified client testimonials can be added later.
- Update the Privacy Policy and Terms before public launch to reflect the actual business and data practices.
- Do not add Firebase credentials or private keys to this repository.
