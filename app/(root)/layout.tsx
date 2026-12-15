import LeftSidebar from "@/components/navigation/LeftSidebar";
import Navbar from "@/components/navigation/Navbar";
import RightSidebar from "@/components/navigation/RightSidebar";

const RootGroupLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <>
      <Navbar />
      <div className="flex flex-1">
        <LeftSidebar />
        <main className="min-w-0 flex-1 pt-28">{children}</main>
        <RightSidebar />
      </div>
    </>
  );
};

export default RootGroupLayout;
