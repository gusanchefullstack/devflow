# DevFlow: step-by-step build guide

This is a record of how DevFlow (a Stack Overflow–style Q&A app) was built, from an empty folder to its current state. It is written as a reusable recipe: each step says what was done, the commands or code involved, and any traps worth knowing for the next project.

The guide is updated every time a feature is added. See the [changelog](#changelog) at the end for what changed and when.

**Stack:** Next.js 16 (App Router, Turbopack, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui (Radix) · next-themes · Auth.js v5 (next-auth beta) · Sonner toasts · React Hook Form + Zod.

---

## Contents

- [Phase 1: Project setup](#phase-1-project-setup)
  - [1. Create the Next.js app](#1-create-the-nextjs-app)
  - [2. Clean the starter page](#2-clean-the-starter-page)
  - [3. Formatting and linting](#3-formatting-and-linting)
  - [4. Custom local fonts](#4-custom-local-fonts)
  - [5. Design tokens and utility classes in globals.css](#5-design-tokens-and-utility-classes-in-globalscss)
  - [6. Assets, metadata and editor settings](#6-assets-metadata-and-editor-settings)
- [Phase 2: Theme and UI kit](#phase-2-theme-and-ui-kit)
  - [7. Light/dark theme provider](#7-lightdark-theme-provider)
  - [8. Install shadcn/ui](#8-install-shadcnui)
- [Phase 3: Layout and navigation](#phase-3-layout-and-navigation)
  - [9. Navbar](#9-navbar)
  - [10. Theme toggle](#10-theme-toggle)
  - [11. Route groups and layouts](#11-route-groups-and-layouts)
- [Phase 4: Auth pages (UI)](#phase-4-auth-pages-ui)
  - [12. Auth layout: background and card](#12-auth-layout-background-and-card)
  - [13. Sign-in and sign-up pages](#13-sign-in-and-sign-up-pages)
- [Phase 5: Authentication](#phase-5-authentication)
  - [14. Centralize route names](#14-centralize-route-names)
  - [15. Auth.js with GitHub](#15-authjs-with-github)
  - [16. Error toasts with Sonner](#16-error-toasts-with-sonner)
  - [17. Google provider](#17-google-provider)
  - [18. Session access and a temporary logout button](#18-session-access-and-a-temporary-logout-button)
- [Phase 6: Forms and validation](#phase-6-forms-and-validation)
  - [19. Auth form with shadcn Field, React Hook Form and Zod](#19-auth-form-with-shadcn-field-react-hook-form-and-zod)
- [Phase 7: Responsive navigation](#phase-7-responsive-navigation)
  - [20. Mobile navigation with shadcn Sheet](#20-mobile-navigation-with-shadcn-sheet)
  - [21. Placeholder pages for the menu routes](#21-placeholder-pages-for-the-menu-routes)
  - [22. Desktop left sidebar](#22-desktop-left-sidebar)
  - [23. Right sidebar](#23-right-sidebar)
- [Git workflow used throughout](#git-workflow-used-throughout)
- [Pitfalls and lessons learned](#pitfalls-and-lessons-learned)
- [Verification checklist](#verification-checklist)
- [Next up](#next-up)
- [Changelog](#changelog)

---

## Phase 1: Project setup

### 1. Create the Next.js app

```bash
npx create-next-app@latest devflow
# TypeScript: Yes · ESLint: Yes · Tailwind CSS: Yes · App Router: Yes · Turbopack: Yes
cd devflow
npm run dev
```

The generated `next.config.ts` enables several Next.js 16 features:

```ts
const nextConfig: NextConfig = {
  experimental: { agentFeedback: true },
  cacheComponents: true,     // routes are prerendered; request data must sit inside <Suspense>
  partialPrefetching: true,
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};
```

> **Important:** `cacheComponents: true` changes how data is read. Anything that reads the request (cookies, headers, the session, uncached fetches) must be inside a `<Suspense>` boundary, or the route reports "uncached data during prerendering". See [step 18](#18-session-access-and-a-temporary-logout-button).

> **Tip:** This Next.js version ships its own docs in `node_modules/next/dist/docs/`, and `next dev` writes an `AGENTS.md` that points there. APIs differ from older versions (for example, middleware is now `proxy.ts`, and `LayoutProps<"/">` / `PageProps` are global type helpers). Check those docs before using an API from memory.

### 2. Clean the starter page

Replace the create-next-app demo in `app/page.tsx` with a minimal heading, and remove the default styles you won't use.

### 3. Formatting and linting

```bash
npm i -D prettier prettier-plugin-tailwindcss
```

`.prettierrc`:

```json
{
  "trailingComma": "es5",
  "semi": true,
  "tabWidth": 2,
  "printWidth": 120,
  "endOfLine": "auto",
  "arrowParens": "always",
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

`.prettierignore`:

```
node_modules
.next
out
build
*.log
.env*
public
```

> **Note:** The file name must be exactly `.prettierignore`. In this repo it was first saved as `". prettierignore"` (with a space), which Prettier ignores. That was later fixed.

ESLint uses the flat config from create-next-app (`eslint.config.mjs` with `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`). Run it with `npm run lint`.

### 4. Custom local fonts

1. Put the variable font files in `app/fonts/`: `Inter-Variable.ttf`, `Inter-Italic-Variable.ttf`, `SpaceGrotesk-Variable.ttf`.
2. Load them with `next/font/local` in `app/layout.tsx` and expose each one as a CSS variable:

```tsx
import localFont from "next/font/local";

const inter = localFont({
  src: [
    { path: "./fonts/Inter-Variable.ttf", weight: "100 900", style: "normal" },
    { path: "./fonts/Inter-Italic-Variable.ttf", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter-sans",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable.ttf",
  weight: "300 700",
  style: "normal",
  variable: "--font-space-grotesk-sans",
  display: "swap",
});

// <html className={cn(inter.variable, spaceGrotesk.variable, "font-sans")}>
```

3. Map them to Tailwind font utilities in `globals.css` (inside `@theme`):

```css
--font-inter: var(--font-inter-sans), ui-sans-serif, system-ui, sans-serif;
--font-sans: var(--font-inter-sans), ui-sans-serif, system-ui, sans-serif;
--font-space-grotesk: var(--font-space-grotesk-sans), ui-sans-serif, system-ui, sans-serif;
```

This gives you `font-sans` (Inter, the default) and `font-space-grotesk` for headings.

### 5. Design tokens and utility classes in globals.css

Tailwind v4 has no `tailwind.config.js`; everything lives in CSS.

```bash
npm i -D @tailwindcss/typography
```

Structure of `app/globals.css`:

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";

/* Class-based dark mode, so next-themes can toggle the "dark" class on <html> */
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-primary-500: #ff7000;
  --color-dark-100: #000000;   /* …dark-200 to dark-500 */
  --color-light-900: #ffffff;  /* …light-400 to light-850 */
  --color-link-100: #1da1f2;
  /* fonts, radii (rounded-1_5 = 6px, rounded-2 = 8px), shadows, background images (bg-auth-light / bg-auth-dark) */
}

/* Reusable classes that pair a light value with a dark one */
@utility background-light900_dark200 {
  @apply bg-light-900 dark:bg-dark-200;
}
@utility text-dark100_light900 {
  @apply text-dark-100 dark:text-light-900;
}
@utility h2-bold {
  @apply text-[24px] leading-[31.2px] font-bold;
}
@utility flex-between {
  @apply flex items-center justify-between;
}
/* …about 64 utilities: backgrounds, text colors, typography scale, borders, gradients, flex helpers */
```

The naming convention `light<value>_dark<value>` makes each class say what it does in both themes.

### 6. Assets, metadata and editor settings

- Icons go in `public/icons/`, and logos, illustrations and auth backgrounds go in `public/images/`.
- Replace `app/favicon.ico`, and set the metadata in `app/layout.tsx`:

```tsx
export const metadata: Metadata = {
  title: "Dev Overflow",
  description: "A community-driven platform for asking and answering programming questions…",
  icons: { icon: "/images/site-logo.svg" },
};
```

- (Optional) `.vscode/settings.json` hides `.next`, `node_modules` and `.git` from the file explorer.

---

## Phase 2: Theme and UI kit

### 7. Light/dark theme provider

```bash
npm i next-themes
```

`context/Theme.tsx`:

```tsx
"use client";
import { ThemeProvider, ThemeProviderProps } from "next-themes";

export function Providers({ children }: ThemeProviderProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      {children}
    </ThemeProvider>
  );
}
```

In `app/layout.tsx`, wrap `{children}` in `<Providers>` and add `suppressHydrationWarning` to `<html>`. next-themes changes the `<html>` class before React hydrates, and the attribute stops React from warning about that.

Dark mode by default needs three things together:

1. `attribute="class"`
2. `defaultTheme="dark"`
3. the `@custom-variant dark` line in CSS (step 5)

### 8. Install shadcn/ui

```bash
npx shadcn@latest init        # choose the Radix base
npx shadcn@latest add button input label sonner
```

What changed, and the adjustments made by hand:

- **Style and color:** the style can't be changed after `init`, and the `slate` base color isn't offered by the migrate command. So `components.json` was edited to `"style": "new-york"` and `"baseColor": "slate"`, the `:root` / `.dark` CSS variables were replaced with the slate values from `https://ui.shadcn.com/r/colors/slate.json`, and `button` was added again with `--overwrite`.
- **Keep your fonts:** `init` adds the Geist font and a `--font-sans` line. Remove both so Inter stays the default font.
- `init` adds `@import "tw-animate-css"; @import "shadcn/tailwind.css";` plus base layer styles to `globals.css`.
- `lib/utils.ts` exports `cn`, which merges class names.
- Components land in `components/ui/`. Treat them as your own code: edit them freely.

> **Overriding shadcn styles:** shadcn's base classes (such as `md:text-sm` and `rounded-md`) can beat your custom utilities. Add Tailwind v4's important suffix `!`, for example `paragraph-regular!`, `rounded-1_5!` or `bg-light-900!`.

> **Button `variant`:** shadcn's `Button` uses `class-variance-authority`. The `variant` prop (`default | destructive | outline | secondary | ghost | link`) and the `size` prop (`default | sm | lg | icon`) pick preset class sets. Any `className` you pass is merged on top.

---

## Phase 3: Layout and navigation

### 9. Navbar

`components/navigation/Navbar.tsx` is a fixed `<nav>` with three parts laid out with `flex-between`:

1. **Logo:** `Link` to home with `site-logo.svg` and the text "Dev**Flow**" (with "Flow" in `text-primary-500`). The text is hidden on small screens.
2. **Global search:** a placeholder `<input>`, hidden below `lg` (`max-lg:hidden`).
3. **Actions:** the theme toggle (step 10). User avatar and mobile nav come later.

```tsx
<nav className="flex-between background-light900_dark200 fixed z-50 w-full gap-5 p-6 shadow-light-300 dark:shadow-none sm:px-12">
```

Because the nav is `fixed`, the page content needs top padding (`pt-28`, see step 11).

### 10. Theme toggle

`components/navigation/Theme.tsx` is a client component:

```tsx
"use client";
const { resolvedTheme, setTheme } = useTheme();
<Button variant="ghost" size="icon" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
  <Sun className="dark:hidden" />
  <Moon className="hidden dark:block" />
</Button>
```

Showing and hiding the icons with CSS (`dark:hidden`), not with JavaScript, avoids a hydration mismatch, because the server doesn't know the theme.

### 11. Route groups and layouts

Folders in parentheses group routes without adding to the URL:

```
app/
├── layout.tsx            # root: <html>, fonts, providers, Toaster
├── (root)/
│   ├── layout.tsx        # Navbar + <main className="flex-1 pt-28">
│   └── page.tsx          # "/"
└── (auth)/
    ├── layout.tsx        # no navbar; background + card (step 12)
    ├── sign-in/page.tsx  # "/sign-in"
    └── sign-up/page.tsx  # "/sign-up"
```

Type layouts with the global helper `LayoutProps<"/">`. The group folder isn't part of the route string.

---

## Phase 4: Auth pages (UI)

Built from the Figma designs. The workflow was: read the node with the Figma MCP (`get_design_context` + `get_screenshot`), map Figma values onto the existing tokens and utilities, then check the result in the browser in both themes.

### 12. Auth layout: background and card

`app/(auth)/layout.tsx`:

```tsx
<main className="flex-center flex-1 bg-auth-light bg-cover bg-center bg-no-repeat px-4 py-10 dark:bg-auth-dark">
  <section className="background-light800_dark200 w-full max-w-130 rounded-[10px] border border-transparent px-4 py-10 shadow-[0_29px_29px_0_rgba(0,0,0,0.16)] sm:px-8 dark:border-dark-300">
    <div className="flex flex-col gap-9">
      {children}
      <Suspense>
        <SocialAuthForm />
      </Suspense>
    </div>
  </section>
</main>
```

- The background images come from `@theme` tokens (`--background-image-auth-light/dark`).
- The social buttons sit in the layout, so they're written once and shared by both pages.
- `SocialAuthForm` uses `useSearchParams()`, which needs a `<Suspense>` boundary.

### 13. Sign-in and sign-up pages

Pages stay tiny. Each one passes a type to shared components:

```tsx
// app/(auth)/sign-in/page.tsx
<div className="flex flex-col gap-10">
  <AuthHeader title="Sign in" />
  <AuthForm formType="SIGN_IN" />
</div>
```

- **`components/forms/AuthHeader.tsx`:** the title, the subtitle "to continue to DevFlow", and the logo.
- **`components/forms/AuthForm.tsx`:** a config-driven form. The `FIELDS` record holds the fields for each type (sign-in: email and password; sign-up: username, email and password), and the `FOOTER` record holds the "Don't have an account? / Sign up" links. "Forget password?" shows only on sign-in. The form is UI only so far; submission is a placeholder.
- **`components/forms/SocialAuthForm.tsx`:** the GitHub and Google buttons (wired up in step 15).

Light and dark styles were checked against the separate light and dark Figma frames. Don't guess the light theme from the dark one.

---

## Phase 5: Authentication

### 14. Centralize route names

`constants/routes.ts`:

```ts
const ROUTES = {
  HOME: "/",
  SIGN_IN: "/sign-in",
  SIGN_UP: "/sign-up",
} as const;

export default ROUTES;
```

Use `ROUTES.X` everywhere (links, redirects, Auth.js pages) instead of string literals.

### 15. Auth.js with GitHub

```bash
npm i next-auth@beta
npx auth secret            # writes AUTH_SECRET to .env.local
```

1. **Create a GitHub OAuth app** (GitHub → Settings → Developer settings → OAuth Apps). Set the callback URL to `http://localhost:<port>/api/auth/callback/github`. The port must match where your dev server really runs.
2. **Env vars** in `.env.local`, which must be in `.gitignore`:

```
AUTH_SECRET=…
AUTH_GITHUB_ID=…
AUTH_GITHUB_SECRET=…
```

3. **`auth.ts`** in the project root:

```ts
import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import ROUTES from "@/constants/routes";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [GitHub],
  pages: {
    signIn: ROUTES.SIGN_IN,
    error: ROUTES.SIGN_IN, // errors come back as /sign-in?error=<code>
  },
});
```

4. **Route handler** in `app/api/auth/[...nextauth]/route.ts`:

```ts
import { handlers } from "@/auth";
export const { GET, POST } = handlers;
```

5. **Button.** In a client component, call `signIn` from `next-auth/react`:

```tsx
import { signIn } from "next-auth/react";
await signIn("github", { redirectTo: ROUTES.HOME });
```

6. **Check** with `curl localhost:<port>/api/auth/providers`, which should list `github` with the right `callbackUrl`.

### 16. Error toasts with Sonner

shadcn's old `toast` component is deprecated, so use `sonner`:

```bash
npx shadcn@latest add sonner
```

- Render `<Toaster richColors position="top-center" />` once in the root layout.
- In `SocialAuthForm`, read `?error=` with `useSearchParams()` and map Auth.js error codes (`AccessDenied`, `Configuration`, `OAuthAccountNotLinked`) to friendly messages.
- Wrap `signIn()` in try/catch and show `toast.error(...)` on failure.

> **Trap:** a toast fired from `useEffect` on page load can be lost, because the effect runs before the root `<Toaster />` has mounted. Defer it one tick, and give it an `id` so it isn't duplicated:

```tsx
useEffect(() => {
  if (!authError) return;
  const timer = setTimeout(() => toast.error("Sign-in failed", { id: `auth-error-${authError}`, description: … }), 0);
  return () => clearTimeout(timer);
}, [authError]);
```

### 17. Google provider

1. In Google Cloud Console → APIs & Services → Credentials, create an **OAuth client ID** (type: Web application). Add `http://localhost:<port>/api/auth/callback/google` as an authorized redirect URI.
2. Add the keys to `.env.local`. Auth.js only picks them up automatically if they're named `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET`. With any other names, pass them in yourself:

```ts
import Google from "next-auth/providers/google";

providers: [
  GitHub,
  Google({
    clientId: process.env.AUTH_GOOGLE_CLIENT_ID,
    clientSecret: process.env.AUTH_GOOGLE_CLIENT_SECRET,
  }),
],
```

3. Use one handler for both buttons:

```tsx
const handleSignIn = async (provider: "github" | "google") => {
  try {
    await signIn(provider, { redirectTo: ROUTES.HOME });
  } catch (error) {
    toast.error("Sign-in failed", { description: … });
  }
};
```

### 18. Session access and a temporary logout button

- **Client components:** wrap the app in `<SessionProvider>` (from `next-auth/react`) in the root layout. `useSession()` then works anywhere.
- **Server components:** call `await auth()`.

> **Cache Components trap:** don't `await auth()` in the root layout. It reads cookies, so every route becomes blocking and Next reports "uncached data during prerendering". Render `<SessionProvider>` without a `session` prop (it fetches the session on the client). Read the session server-side only in a small component wrapped in `<Suspense>`:

```tsx
// app/(root)/page.tsx
const SessionStatus = async () => {
  await io(); // from "next/cache": auth() uses crypto, which can't run during prerendering
  const session = await auth();
  return (
    <>
      <p>{session?.user ? `Signed in as ${session.user.name ?? session.user.email}` : "Not signed in"}</p>
      {session?.user && (
        <form action={async () => { "use server"; await signOut({ redirectTo: ROUTES.SIGN_IN }); }}>
          <Button type="submit">Log out</Button>
        </form>
      )}
    </>
  );
};

const Home = () => (
  <Suspense fallback={<p>Checking session…</p>}>
    <SessionStatus />
  </Suspense>
);
```

Logout uses a server action (an inline `"use server"` function as the form `action`) that calls the server `signOut`. This block is temporary and will move into the navbar.

---

## Phase 6: Forms and validation

### 19. Auth form with shadcn Field, React Hook Form and Zod

shadcn's current way to build forms is its **`Field`** components (`Field`, `FieldGroup`, `FieldLabel`, `FieldError`…) wired to React Hook Form's `Controller`. The older `Form` component is no longer recommended.

```bash
npm i react-hook-form @hookform/resolvers zod
npx shadcn@latest add field        # also adds separator
```

**1. Schemas** in `lib/validations.ts` (Zod v4: `z.email()` and `{ error: "…" }` messages):

```ts
import { z } from "zod";

export const SignInSchema = z.object({
  email: z.email({ error: "Please provide a valid email address." }),
  password: z.string().min(1, { error: "Password is required." }),
});

export const SignUpSchema = z.object({
  username: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_]+$/, { error: "Letters, numbers and underscores only." }),
  email: z.email({ error: "Please provide a valid email address." }),
  password: z
    .string()
    .min(8)
    .max(100)
    .regex(/[A-Z]/, { error: "…one uppercase letter." })
    .regex(/[a-z]/, { error: "…one lowercase letter." })
    .regex(/[0-9]/, { error: "…one number." })
    .regex(/[^a-zA-Z0-9]/, { error: "…one special character." }),
});

export type SignInValues = z.infer<typeof SignInSchema>;
export type SignUpValues = z.infer<typeof SignUpSchema>;
```

Sign-in only checks that a password is present. The strength rules belong to sign-up.

**2. One generic form** in `components/forms/AuthForm.tsx`. A config object per form type holds the schema, default values, field list, button labels and footer link. A generic `AuthFormBase<T>` renders any config:

```tsx
function AuthFormBase<T extends FieldValues>({ schema, defaultValues, fields, … }: AuthFormConfig<T>) {
  const form = useForm<T>({ resolver: zodResolver(schema), defaultValues });

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        {fields.map((cfg) => (
          <Controller
            key={cfg.name}
            name={cfg.name}
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>{cfg.label}</FieldLabel>
                <Input {...field} id={field.name} type={cfg.type} aria-invalid={fieldState.invalid} />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        ))}
      </FieldGroup>
      <Button type="submit" disabled={form.formState.isSubmitting}>…</Button>
    </form>
  );
}

// Pages are Server Components and can't pass a Zod schema (not serializable) to a
// Client Component, so they pass only `formType` and the config is chosen here.
const AuthForm = ({ formType }: { formType: "SIGN_IN" | "SIGN_UP" }) =>
  formType === "SIGN_IN" ? (
    <AuthFormBase<SignInValues> {...SIGN_IN_CONFIG} />
  ) : (
    <AuthFormBase<SignUpValues> {...SIGN_UP_CONFIG} />
  );
```

Notes:

- `noValidate` turns off the browser's built-in validation, so Zod messages are the only ones shown.
- `aria-invalid` on the input and `data-invalid` on the `Field` switch on the error styles. Because the input already uses `border-light-700!`, the error border needs `aria-invalid:border-destructive!`.
- Pass the generic explicitly (`<AuthFormBase<SignInValues> …>`). Otherwise TypeScript infers `T` from the partial `defaultValues`, and the field names no longer type-check.
- `Field` makes every child full width (`[&>*]:w-full`), so a right-aligned child like "Forget password?" needs `w-auto! self-end`.
- Submission is a placeholder toast for now. Credential sign-in and sign-up come with the backend.

Check by submitting empty (every field shows an error), typing (errors update live after the first submit), and then valid values (no errors, submit runs). Do this in both themes.

---

## Phase 7: Responsive navigation

### 20. Mobile navigation with shadcn Sheet

A hamburger button in the Navbar (phones only, `sm:hidden`) opens a left slide-out panel built with shadcn's **Sheet**. The panel holds the logo, the main nav links, and Login/Signup buttons for signed-out visitors. Design: Figma "Mobile-Nav" (260px panel).

```bash
npx shadcn@latest add sheet
```

**1. Routes and the link list.** Add the new routes to `constants/routes.ts` (`COMMUNITY`, `COLLECTION`, `JOBS`, `TAGS`, `COMMUNITIES`, `ASK_QUESTION`). Then define the links once in `constants/index.ts`, so the future desktop sidebar can reuse them:

```ts
export const SIDEBAR_LINKS: NavLink[] = [
  { imgURL: "/icons/home.svg", route: ROUTES.HOME, label: "Home" },
  { imgURL: "/icons/users.svg", route: ROUTES.COMMUNITY, label: "Community" },
  // …Collections, Find Jobs, Tags, Communities, Ask a Question
];
```

Reuse icons that already exist in `public/icons`. Only download the ones the project lacks (here `communities.svg` and `cross.svg`, both from Figma).

**2. `NavLinks`** (`components/navigation/NavLinks.tsx`, client component, shared with the desktop sidebar in step 22):

- `usePathname()` decides which link is active. `/` must match exactly; other routes also match their sub-paths.
- The active link gets `primary-gradient` and white text. Inactive links get `text-dark300_light900`, and their icons get `invert-colors`, because the SVGs are white and need inverting in light mode.
- With `isMobileNav`, each link is wrapped in `<SheetClose asChild>`, so tapping a link also closes the panel.

**3. `MobileNavigation`** (client component):

```tsx
<Sheet>
  <SheetTrigger asChild>
    <button aria-label="Open navigation menu" className="sm:hidden">
      <Image src="/icons/hamburger.svg" width={24} height={24} alt="" className="invert-colors" />
    </button>
  </SheetTrigger>
  <SheetContent side="left" showCloseButton={false}
    className="bg-light-900! dark:bg-dark-200! w-65 gap-0 border-none px-[21px] pb-9 sm:max-w-none">
    {/* header: logo with <SheetTitle asChild>, plus <SheetClose> with the cross icon */}
    <SheetDescription className="sr-only">Main navigation</SheetDescription>
    <nav className="mt-[66px] flex flex-1 flex-col gap-3.5 overflow-y-auto">
      <NavLinks isMobileNav />
    </nav>
    {status === "unauthenticated" && (/* Login (btn-secondary) + Signup (btn-tertiary light-border-2) */)}
  </SheetContent>
</Sheet>
```

- `useSession()` (from the `SessionProvider` in step 18) hides Login/Signup when the user is signed in, and while the session is still loading.
- Render `<MobileNavigation />` next to `<Theme />` in the Navbar's right-hand group.

Check at phone width (e.g. 428px) in both themes: the panel opens and closes, link positions match Figma, the active link is highlighted, and tapping a link closes the panel. At desktop width, the hamburger must be hidden.

### 21. Placeholder pages for the menu routes

So that no menu link leads to a 404, each route gets a basic page inside `app/(root)/`, which gives it the Navbar:

```
app/(root)/community/page.tsx      → /community
app/(root)/collection/page.tsx     → /collection
app/(root)/jobs/page.tsx           → /jobs
app/(root)/tags/page.tsx           → /tags
app/(root)/communities/page.tsx    → /communities
app/(root)/ask-question/page.tsx   → /ask-question
```

They all share one small component, `components/PagePlaceholder.tsx` (title, description, "Coming soon."). Each page also sets its own browser-tab title:

```tsx
import type { Metadata } from "next";
import PagePlaceholder from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "Tags | DevFlow" };

const TagsPage = () => <PagePlaceholder title="Tags" description="Explore questions by technology and topic." />;
export default TagsPage;
```

These pages are static (no request data), so they prerender fine with Cache Components. Replace each placeholder when the real feature is built.

### 22. Desktop left sidebar

From `sm` up, a sticky left sidebar replaces the hamburger menu. Design: Figma "HomePage", `Menu` frame (265px wide).

**Responsive behaviour:**

| Width | Navigation |
| --- | --- |
| below `sm` | Hidden (`max-sm:hidden`); the mobile Sheet from step 20 is used |
| `sm` to `lg` | Icon-only rail: labels get `max-lg:hidden`, links get `max-lg:justify-center` |
| `lg` and up | Full 265px sidebar (`lg:w-66.25`) with labels |

**`components/navigation/LeftSidebar.tsx`** (client component):

```tsx
<aside className="background-light900_dark200 light-border sticky top-0 left-0 flex h-screen flex-col justify-between overflow-y-auto border-r px-6 pt-37 pb-8 max-sm:hidden lg:w-66.25">
  <nav aria-label="Main" className="flex flex-col gap-6">
    <NavLinks />
  </nav>
  {/* bottom: Logout when signed in, Login/Signup when signed out */}
</aside>
```

- `pt-37` (148px) clears the fixed Navbar, so the first link lines up with Figma. The logo stays in the Navbar.
- `NavLinks` is reused. Without `isMobileNav` it renders the desktop sizes: 18px text (`base-bold` active, `base-medium` inactive), 24px icons and 24px gaps. Each link gets an `aria-label`, so the icon-only rail still has accessible names.
- **Bottom:**
  - Signed in: a **Logout** button calls `signOut({ redirectTo: ROUTES.SIGN_IN })` from `next-auth/react`, with the Figma `logout.svg` icon.
  - Signed out: **Login** and **Signup** buttons, which show only the `account.svg` / `sign-up.svg` icons on the rail.

**Layout** in `app/(root)/layout.tsx`, with the sidebar and content side by side:

```tsx
<>
  <Navbar />
  <div className="flex flex-1">
    <LeftSidebar />
    <main className="min-w-0 flex-1 pt-28">{children}</main>
  </div>
</>
```

`min-w-0` lets long content shrink inside the flex row instead of pushing the page wider.

Check at three widths (about 1440, 900 and 500px) in both themes: the full sidebar, the icon rail and the hamburger. Also confirm the active link follows the route and the console has no prerender errors.

### 23. Right sidebar

On extra-large screens (`xl` and up), a 330px sidebar on the right shows **Hot Network** questions and **Popular Tags**. Design: Figma "HomePage", `dark-sidebar` frame.

**1. Routes for detail pages.** Use functions in `constants/routes.ts`, so links are built in one place:

```ts
QUESTION: (id: string) => `/questions/${id}`,
TAG: (id: string) => `/tags/${id}`,
```

**2. A reusable `TagCard`** in `components/cards/TagCard.tsx`. It is a pill with an optional icon and an uppercase name, plus an optional question count. It links to `ROUTES.TAG(id)` and will be reused on question cards later:

```tsx
<Link href={ROUTES.TAG(id)} className="flex-between gap-2">
  <span className="background-light800_dark300 flex items-center gap-1 rounded-md px-4 py-2">
    {iconURL && <Image src={iconURL} width={14} height={14} alt="" />}
    <span className="subtle-medium text-light400_light500 uppercase">{name}</span>
  </span>
  {showCount && <span className="small-medium text-dark500_light700">{questions}+</span>}
</Link>
```

**3. `components/navigation/RightSidebar.tsx`** is a Server Component, since it has no interactivity:

```tsx
<aside className="background-light900_dark200 light-border sticky top-0 right-0 flex h-screen w-82.5 shrink-0 flex-col gap-15 overflow-y-auto border-l px-6.5 pt-41 pb-8 max-xl:hidden">
  <section>
    <h3 className="h3-bold text-dark200_light900">Hot Network</h3>
    {/* list of question links; the icon alternates question-orange.svg / question-blue.svg */}
  </section>
  <section>
    <h3 className="h3-bold text-dark200_light900">Popular Tags</h3>
    {/* <TagCard {...tag} showCount /> for each tag */}
  </section>
</aside>
```

- `pt-41` (164px) puts the "Hot Network" heading where Figma has it, below the fixed Navbar.
- The questions and tags are **sample data** for now, marked `TODO`. Replace them with database queries later.
- Icons downloaded from Figma: `question-orange.svg` and `question-blue.svg` in `public/icons/`, plus tag logos in `public/icons/tags/`. The Git logo comes with a mask in Figma that only crops it to its own square, so the plain SVG is enough.

**4. Layout:** render `<RightSidebar />` after `<main>` inside the flex row in `app/(root)/layout.tsx`.

Check at 1440px in both themes (positions against Figma, all icons load). Also confirm the sidebar hides at 1200px and shows again at 1280px (`xl`).

---

## Git workflow used throughout

1. Start each feature on a branch made from an up-to-date `main`: `git checkout -b feat/<feature-name>`.
2. Commit when the feature works. Keep messages descriptive.
3. Fast-forward merge, push, and clean up:

```bash
git checkout main
git merge --ff-only feat/<feature-name>
git push origin main
git branch -d feat/<feature-name>
```

Never commit `.env.local` or any secrets.

---

## Pitfalls and lessons learned

| Problem | Cause | Fix |
| --- | --- | --- |
| The app didn't start in dark mode | Missing one of: `attribute="class"`, `defaultTheme="dark"`, `@custom-variant dark` | Set all three (step 7) |
| shadcn `init` changed the font | `init` adds Geist and `--font-sans` | Remove both and keep the local fonts |
| Custom utility ignored on a shadcn input | shadcn base classes win on specificity or order | Use the `!` suffix, e.g. `rounded-1_5!` |
| Toast on page load never appears | Effect runs before `<Toaster />` mounts | `setTimeout(…, 0)` + toast `id` |
| `useSearchParams()` build or prerender error | Needs a Suspense boundary | Wrap the component in `<Suspense>` |
| "Uncached data during prerendering" | `await auth()` in a layout with `cacheComponents` | Read the session inside `<Suspense>`; no server session in the root layout |
| OAuth `redirect_uri_mismatch` | Callback URL doesn't match the dev server port | Register `http://localhost:<port>/api/auth/callback/<provider>` |
| Google keys not picked up | Env names aren't `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` | Pass `clientId` / `clientSecret` explicitly |
| A page on port 3000 returned 404 | Another project was already on 3000 | Check which port `next dev` reports |
| Prettier ignore rules have no effect | File saved as `". prettierignore"` | Rename it to `.prettierignore` (done) |
| TS error: field names not assignable in a generic form | `T` was inferred from partial `defaultValues` | Pass the generic explicitly: `<AuthFormBase<SignInValues> …>` |
| Right-aligned item in a shadcn `Field` sits on the left | `Field` sets `[&>*]:w-full` | `w-auto! self-end` |
| Sheet panel is navy, not the design's dark gray | shadcn's `bg-background` beats the custom `background-…` utility | `bg-light-900! dark:bg-dark-200!` |
| A new route keeps returning 404 in `next dev` although the file is correct | The dev server missed one of several folders created at once; touching the file didn't help | Rename the folder away and back (or restart `next dev`) |
| `crypto.getRandomValues()` prerender error on a page that calls `auth()` inside `<Suspense>` | Auth.js uses crypto before reading cookies, and Cache Components still prerenders that component | Call `await io()` (from `next/cache`) before `auth()` |
| Screenshot shows the sheet cut off on the left | Taken during the slide-in animation | Wait about 1s before measuring or capturing |

---

## Verification checklist

Run these after every feature:

```bash
npx tsc --noEmit        # types
npm run lint            # ESLint
curl -s -o /dev/null -w "%{http_code}\n" localhost:<port>/            # 200
curl -s localhost:<port>/api/auth/providers                            # configured providers
```

In the browser, check both themes, check the console for errors (especially Cache Components prerender warnings), and compare against Figma.

---

## Next up

- Real email/password sign-in and sign-up (needs a database and an Auth.js Credentials provider).
- Navbar user menu and moving logout out of the home page.
- Real data for the right sidebar (top questions, popular tags) and the `/questions/[id]` and `/tags/[id]` pages.
- Real content for the placeholder pages (community, collection, jobs, tags, communities, ask-question).
- Database, questions, answers, tags, voting, profiles, search…

---

## Changelog

| Date | Change |
| --- | --- |
| 2026-12-09 | Project created; Prettier, fonts, design tokens and assets |
| 2026-12-13 | Theme provider, shadcn/ui, Navbar, theme toggle, route groups, auth pages UI |
| 2026-12-14 | Auth.js with GitHub and Google, error toasts, session status, temporary logout |
| 2026-12-14 | This guide created |
| 2026-12-14 | Auth form rebuilt with shadcn Field, React Hook Form and Zod validation (step 19) |
| 2026-12-14 | Mobile navigation with shadcn Sheet (step 20) |
| 2026-12-14 | Placeholder pages for the menu routes (step 21) |
| 2026-12-15 | Desktop left sidebar (step 22); `io()` fix for the session check (step 18) |
| 2026-12-15 | Right sidebar with Hot Network and Popular Tags (step 23) |
