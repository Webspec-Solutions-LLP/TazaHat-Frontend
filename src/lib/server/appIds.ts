/**
 * The shop app of each brand, for the files that let the phone open a product link in the app (Android App Links, iOS Universal Links).
 * BRAND is the tenant the image is built for (Dockerfile build argument, from deploy/tenants/<tenant>.env); anything else is TazaHat.
 */
const APPS = {
  tazahat: { android: "in.tazahat.tazahat_app", ios: "PGSAUCF654.in.tazahat.tazahatApp" },
  machranga: { android: "in.machranga.app", ios: "PGSAUCF654.in.machranga.app" },
} as const;

export const appIds = APPS[(process.env.BRAND ?? "") as keyof typeof APPS] ?? APPS.tazahat;
