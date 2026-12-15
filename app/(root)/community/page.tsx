import type { Metadata } from "next";

import PagePlaceholder from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "Community | DevFlow" };

const CommunityPage = () => (
  <PagePlaceholder
    title="Community"
    description="Discover developers and see who is active in the DevFlow community."
  />
);

export default CommunityPage;
