import { Suspense } from "react";

import SocialAuthForm from "@/components/forms/SocialAuthForm";

const AuthLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <>
      {/* Figma "Auth-BG": illustration background, swapped for light/dark mode */}
      <main className="flex-center flex-1 bg-auth-light bg-cover bg-center bg-no-repeat px-4 py-10 dark:bg-auth-dark">
        {/* Figma "Auth" card: 520px wide, 10px radius, 32/40px padding; Light/800 or Dark/200 fill, Dark/300 border in dark */}
        <section className="background-light800_dark200 w-full max-w-130 rounded-[10px] border border-transparent px-4 py-10 shadow-[0_29px_29px_0_rgba(0,0,0,0.16)] sm:px-8 dark:border-dark-300">
          <div className="flex flex-col gap-9">
            {/* Page-specific content: sign-in or sign-up header + form */}
            {children}
            {/* useSearchParams in SocialAuthForm needs a Suspense boundary */}
            <Suspense>
              <SocialAuthForm />
            </Suspense>
          </div>
        </section>
      </main>
    </>
  );
};

export default AuthLayout;
