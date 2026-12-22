# ASIAN IDWC

A responsive Next.js site for interior design, waterproofing, construction and renovation services. The public gallery includes category filters, project details and example portfolio imagery. Team members can add real project photographs through the protected gallery manager.

## Run locally

Install Node.js 20.9 or newer, then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Publish actual project photos

The gallery manager is available at `/gallery/admin`. To enable uploads, connect a Firebase project:

1. Create a Firebase project and register a Web app.
2. Enable **Authentication → Email/Password**, **Firestore Database**, and **Storage**.
3. Create the administrator account under **Authentication → Users**.
4. Copy `.env.example` to `.env.local` and add the Firebase Web app configuration and administrator email. The Firebase Web API key is intended for browser use; do not put server credentials or private keys in these variables.
5. Replace `replace-with-your-admin-email` in both `firestore.rules` and `storage.rules` with the same administrator email, then publish those rules from the Firebase console.
6. Sign in at `/gallery/admin` and upload an image, title and category. Uploaded projects appear in the public gallery.

Firebase rules allow public reads so gallery images can be viewed without an account. Only the configured administrator can add or delete gallery projects and images. Use a dedicated administrator account; do not give the website administrator password to visitors.

Firebase Storage may require the Firebase project to be on the Blaze billing plan. Review Google's current pricing and configure budget alerts before enabling uploads.

The initial gallery photographs are visual placeholders from Unsplash, not verified ASIAN IDWC projects. Replace these entries in `src/lib/projects.ts` with completed work, or remove the sample entries before publishing if you only want to show your own projects.

## Deploy with Firebase App Hosting

1. Push the project to a GitHub repository.
2. In the Firebase console, create an **App Hosting** backend and connect the repository and production branch.
3. Add the `NEXT_PUBLIC_FIREBASE_*` values and `NEXT_PUBLIC_GALLERY_ADMIN_EMAIL` as App Hosting environment variables. Do not add `.env.local` to Git.
4. Deploy the Firestore and Storage security rules above, then let App Hosting build and deploy the Next.js application.
5. In Firebase App Hosting, add your purchased domain and follow its domain verification and DNS instructions.

GoDaddy is your domain registrar; the website itself is hosted by Firebase. Add the exact DNS records Firebase provides in GoDaddy's DNS manager. Keep the GoDaddy domain registered and avoid changing nameservers unless Firebase's instructions specifically require it.

You can check the production build locally with `npm run build` and serve it with `npm start`.

## Before launch

The supplied, cropped company logo is stored in `public/asian-idwc-logo.png`. The email, telephone and WhatsApp details are configured in `src/lib/contact.ts`. Use `/contact` for the enquiry form, which opens WhatsApp with a pre-filled message for visitors to review and send. Email and call links are also available there. Before launch, replace the example portfolio imagery and provide your actual service locations and business details.
