import type { Metadata } from "next";

import PagePlaceholder from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "Communities | DevFlow" };

const CommunitiesPage = () => (
  <PagePlaceholder title="Communities" description="Join groups of developers who share your interests." />
);

export default CommunitiesPage;
