import type { Metadata } from "next";

import PagePlaceholder from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "Find Jobs | DevFlow" };

const JobsPage = () => (
  <PagePlaceholder title="Find Jobs" description="Browse developer jobs that match your skills." />
);

export default JobsPage;
