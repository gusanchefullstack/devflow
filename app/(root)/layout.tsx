import LeftSidebar from "@/components/navigation/LeftSidebar";
import Navbar from "@/components/navigation/Navbar";

const RootGroupLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <>
      <Navbar />
      <div className="flex flex-1">
        <LeftSidebar />
        <main className="min-w-0 flex-1 pt-28">{children}</main>
      </div>
    </>
  );
};

export default RootGroupLayout;
