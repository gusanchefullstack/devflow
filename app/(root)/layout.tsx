import Navbar from "@/components/navigation/Navbar";

const RootGroupLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-28">{children}</main>
    </>
  );
};

export default RootGroupLayout;
