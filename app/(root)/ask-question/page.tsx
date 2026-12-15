import type { Metadata } from "next";

import PagePlaceholder from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "Ask a Question | DevFlow" };

const AskQuestionPage = () => (
  <PagePlaceholder title="Ask a Question" description="Get help from the community by asking a public question." />
);

export default AskQuestionPage;
