import Image from "next/image";

interface AuthHeaderProps {
  title: string;
}

const AuthHeader = ({ title }: AuthHeaderProps) => {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex flex-col gap-[9px]">
        <h1 className="h2-bold text-dark100_light900">{title}</h1>
        <p className="paragraph-regular text-[#3F4354] dark:text-light-400">to continue to DevFlow</p>
      </div>
      <Image src="/images/site-logo.svg" width={50} height={50} alt="DevFlow logo" />
    </div>
  );
};

export default AuthHeader;
