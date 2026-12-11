# Mira

Every Miracle, Carefully Guarded.

Mira is a mobile-first portfolio demo of a gestational diabetes care service concept for Hong Kong. It opens on a simulated sign-in screen with prefilled demo credentials. Choose **Sign in to demo** or **Explore as a guest** to open Irene Lau’s dashboard. The session stays active in the current browser tab until sign-out or tab closure. The four-step welcome flow is available under **Profile → Welcome guide**.

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the static site in `dist/`. Run `npm run preview` to verify that build locally.

## Portfolio walkthrough

1. Open **Monitor → Demo Simulator** and change the glucose scenario. Check the home reading, patch color, notification and report.
2. Open **Smart Patch** and replace the patch. The demo supports QR simulation and manual device ID entry.
3. Order a meal in **Canteen**. Advance the delivery through its three remaining stages and open the food card collection.
4. Log a mood and add a journal note in **Wellbeing**. Open **Health Reports** to preview the combined records, download CSV, or print to PDF through the browser.
5. Try an appointment, a consultation with a report attachment, or a used patch return in **Profile**.

English is the default. The header switches between English, Simplified Chinese and Traditional Chinese. Demo data and the language preference persist in the current browser. App reminders use Hong Kong time and appear while Mira is open. A private browser session starts with fresh demo data.

All readings, hardware, nutrition estimates, orders, payments, deliveries and clinical interactions are simulated. Data is stored on-device using localStorage. The sign-in screen is a local demo and does not store entered credentials or use an account server.

## Deploy and embed

Upload the project source to a GitHub repository. On a static host such as Cloudflare Pages or Netlify, set the build command to `npm run build` and the publish directory to `dist`. For GitHub Pages, publish the contents of `dist` through a Pages deployment workflow or a publishing branch. Vite uses relative asset paths and the app uses hash routes so the same output can run from a repository subpath without server rewrites.

Replace the sample origin with your deployed URL. Choose a host that permits your portfolio origin to frame the app. Set an appropriate iframe height and include a full-page link for mobile visitors whose browsers restrict embedded storage.

```html
<iframe
  src="https://your-mira-site.example/#/home"
  title="Mira interactive healthcare demo"
  width="480"
  height="844"
  loading="lazy"
  style="width:100%;max-width:480px;border:0"
></iframe>
```

## Assets

The maternity illustration, meal images, and food card illustrations were generated for this demo. The wordmark and patch artwork are placeholders pending the original brand assets. Icons are from Lucide and Nunito is distributed under the included SIL Open Font License.
