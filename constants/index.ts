import ROUTES from "./routes";

export interface NavLink {
  imgURL: string;
  route: string;
  label: string;
}

// Shared by the mobile navigation and, later, the desktop left sidebar.
export const SIDEBAR_LINKS: NavLink[] = [
  { imgURL: "/icons/home.svg", route: ROUTES.HOME, label: "Home" },
  { imgURL: "/icons/users.svg", route: ROUTES.COMMUNITY, label: "Community" },
  { imgURL: "/icons/star.svg", route: ROUTES.COLLECTION, label: "Collections" },
  { imgURL: "/icons/suitcase.svg", route: ROUTES.JOBS, label: "Find Jobs" },
  { imgURL: "/icons/tag.svg", route: ROUTES.TAGS, label: "Tags" },
  { imgURL: "/icons/communities.svg", route: ROUTES.COMMUNITIES, label: "Communities" },
  { imgURL: "/icons/question.svg", route: ROUTES.ASK_QUESTION, label: "Ask a Question" },
];
