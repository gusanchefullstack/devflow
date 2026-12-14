import Image from "next/image";

import { Button } from "@/components/ui/button";

const socialButtonClasses =
  "body-medium! text-dark200_light800 h-auto flex-1 gap-2.5 rounded-2 bg-light-900! px-4 py-3.5 hover:opacity-90 dark:bg-dark-400!";

// Shared by sign-in and sign-up (rendered once in the auth layout). UI only: OAuth gets wired up later.
const SocialAuthForm = () => {
  return (
    <div className="flex flex-wrap gap-2.5">
      <Button type="button" className={socialButtonClasses}>
        <Image src="/icons/github.svg" width={20} height={20} alt="" className="invert-colors" />
        Login with GitHub
      </Button>
      <Button type="button" className={socialButtonClasses}>
        <Image src="/icons/google.svg" width={20} height={20} alt="" />
        Login with Google
      </Button>
    </div>
  );
};

export default SocialAuthForm;
