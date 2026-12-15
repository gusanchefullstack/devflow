import type { Metadata } from "next";

import PagePlaceholder from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "Collections | DevFlow" };

const CollectionPage = () => (
  <PagePlaceholder title="Collections" description="Questions you have saved for later will appear here." />
);

export default CollectionPage;
