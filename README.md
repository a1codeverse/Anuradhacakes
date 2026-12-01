# Anuradha's Cakes — Website package

A responsive bakery storefront built around the supplied logo and cake photographs. The visual palette is cream, deep berry/maroon and pink. The project is plain HTML, CSS and JavaScript, so it can be hosted as a static site without a build step.

## Included

- Responsive public website for phones, tablets and desktop browsers.
- Homepage slider with four permanent rotating slides: Anniversary, Custom Cake Studio, Cakes & Desserts, and Everyday Celebrations. Birthday remains available as a special occasion theme. A separate scheduled festival/special-occasion slide can appear first within its start/end dates. The theme library includes 59 distinct Indian-inspired festival and life-occasion designs, including Diwali, Holi, Raksha Bandhan, Eid and Eid al-Adha, Christmas, New Year, Makar Sankranti, Pongal, Lohri, Baisakhi, Vasant Panchami, Maha Shivratri, Ram Navami, Gudi Padwa, Ugadi, Bihu, Vishu, Akshaya Tritiya, Dhanteras, Bhai Dooj, Ganesh Chaturthi, Janmashtami, Navratri, Dussehra, Durga Puja, Onam, Karwa Chauth, Guru Purnima, Buddha Purnima, Independence Day, Republic Day, Chhath Puja, Bridal Shower, Housewarming, First Birthday, New Baby and Congratulations.
- Two main shopping areas: Cakes and Desserts & more. Cakes are presented as Celebration, Premium and Customise your cake.
- Cake customiser with live illustrative preview: flavour, size, shape, tiers, finish, occasion, colour and message.
- Customer order summary prefilled into WhatsApp. The cake preview can be downloaded as a PNG and attached by the customer in the WhatsApp chat.
- Seasonal collection highlight and a blog corner.
- Branch cards for Jabalpur and Indore.
- Private owner studio at `admin.html` to manage products/photos, four permanent banner slides, one date-scheduled festival banner, seasonal collections, blog posts, tagline, branch addresses, offer message, contact email and WhatsApp number.
- Supabase schema with row-level security (RLS), owner allow-list and image storage policies.

## 1. Preview locally

You can open `index.html` directly to preview the static design. For best results, run a local static server from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## 2. Connect the secure owner panel (Supabase)

The public site works with starter content before Supabase is connected. The owner panel intentionally stays locked until a Supabase project and owner allow-list are configured.

1. Create a project at [Supabase](https://supabase.com/).
2. Open **SQL Editor** in the Supabase dashboard and run the full `supabase-schema.sql` file.
3. In Supabase **Project Settings → API**, copy the Project URL and public anon/publishable key.
4. Open `supabase-config.js` and fill in:

   ```js
   window.BAKERY_SUPABASE_URL = "https://YOUR-PROJECT.supabase.co";
   window.BAKERY_SUPABASE_ANON_KEY = "YOUR_PUBLIC_ANON_OR_PUBLISHABLE_KEY";
   window.BAKERY_WHATSAPP_NUMBER = "918269760476";
   ```

   The WhatsApp number must be confirmed in international format (country code + 10-digit Indian mobile, digits only). The brief contains an HTML-encoded leading `9`; it decodes to `918269760476` (country code 91 + mobile 8269760476). This number is prefilled in `supabase-config.js`. Please confirm with the bakery owner before launch.

5. In **Authentication → Users**, create the owner's user account. Disable public sign-ups if you do not need them. Use a strong password and turn on MFA/2FA for the owner account if available.
6. Copy the new owner's User UID from the Authentication Users page. In the SQL Editor, run this command with the real UID:

   ```sql
   insert into public.site_admins (user_id)
   values ('PASTE-OWNER-USER-UUID-HERE');
   ```

7. Deploy the updated folder. Visit `/admin.html` and sign in with that owner's email/password.

**Important security notes**

- `supabase-config.js` contains only the public anon/publishable key. This key is intended to be visible in a browser; the RLS policies in `supabase-schema.sql` are what protect data.
- Never put a Supabase `service_role` key, database password, or other secret in this folder or in frontend JavaScript.
- Owner writes are limited by `public.is_site_admin()` and the `site_admins` allow-list. Do not add customers or staff to that allow-list.
- The `bakery-media` bucket serves product photos publicly, while upload/update/delete are restricted to the authorised owner.
- Keep the Supabase project protected with MFA, secure owner email access, and regular backups.

## 3. Deploy

You can deploy this folder using GitHub Pages, Netlify or Cloudflare Pages. No build command is needed. The publish directory is this project folder and the entry point is `index.html`. Use HTTPS on the production domain.

## 4. Business details to confirm before launch

- **Business name:** Anuradha's Cakes
- **Tagline:** A celebration of flavours
- **Jabalpur branch:** 1880, Prem Nagar, Near Madan Mahal, Shakti Nagar, Jabalpur, Madhya Pradesh
- **Indore branch:** branch exists, but the exact street address was not provided; it is shown as enquiry-only until the owner adds the correct address in the owner panel.
- **WhatsApp:** brief provided `18269760476`; this is 11 digits and must be confirmed before assigning a direct WhatsApp link.
- **Pricing, opening hours, email and delivery areas:** not supplied, so they have not been invented or displayed as facts.

## 5. Custom cake preview and WhatsApp behaviour

The live cake preview is an original canvas illustration that responds to the selected options. It is useful as a visual direction, but it is **not** a photorealistic AI rendering and does not guarantee the final cake will look exactly the same. For a real generated cake photograph, connect a server-side image-generation service; keep its API key on the server, never in `app.js`.

A normal WhatsApp click-to-chat link can prefill the detailed order text but cannot silently attach a locally generated image. The website therefore downloads the selected preview as a PNG and tells the customer to attach it in WhatsApp before sending. This avoids pretending that the image was sent when it was not.

## 6. Files

- `index.html`, `styles.css`, `app.js` — public site.
- `admin.html`, `admin.css`, `admin.js` — owner control panel.
- `supabase-config.js` — public project configuration placeholders.
- `supabase-schema.sql` — database tables, RLS and storage policies.
- `assets/` — supplied logo and available bakery images. Some legacy product references use the closest available starter image until the owner replaces them with the actual product photo through the owner panel.
