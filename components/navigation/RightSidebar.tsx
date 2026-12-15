import Image from "next/image";
import Link from "next/link";

import TagCard from "@/components/cards/TagCard";
import ROUTES from "@/constants/routes";

// TODO: replace with real data once questions and tags come from the database.
const HOT_QUESTIONS = [
  { id: "1", title: "Would it be appropriate to point out an error in another paper during a referee report?" },
  { id: "2", title: "How can an airconditioning machine exist?" },
  { id: "3", title: "Interrogated every time crossing UK Border as citizen" },
  { id: "4", title: "Low digit addition generator" },
  { id: "5", title: "What is an example of 3 numbers that do not make up a vector?" },
];

const POPULAR_TAGS = [
  { id: "1", name: "javascript", iconURL: "/icons/tags/javascript.png", questions: 20152 },
  { id: "2", name: "typescript", iconURL: "/icons/tags/typescript.svg", questions: 18493 },
  { id: "3", name: "threejs", iconURL: "/icons/tags/threejs.svg", questions: 18493 },
  { id: "4", name: "tailwind css", iconURL: "/icons/tags/tailwindcss.svg", questions: 18493 },
  { id: "5", name: "react.js", iconURL: "/icons/tags/react.svg", questions: 18493 },
  { id: "6", name: "git & github", iconURL: "/icons/tags/git.svg", questions: 18493 },
];

// Only on extra-large screens (xl and up).
const RightSidebar = () => (
  <aside className="background-light900_dark200 light-border shadow-light-300 sticky top-0 right-0 flex h-screen w-82.5 shrink-0 flex-col gap-15 overflow-y-auto border-l px-6.5 pt-41 pb-8 max-xl:hidden dark:shadow-none">
    <section>
      <h3 className="h3-bold text-dark200_light900">Hot Network</h3>
      <ul className="mt-6.5 flex flex-col gap-7.5">
        {HOT_QUESTIONS.map(({ id, title }, index) => (
          <li key={id}>
            <Link href={ROUTES.QUESTION(id)} className="flex items-start gap-2.5">
              <Image
                src={index % 2 === 0 ? "/icons/question-orange.svg" : "/icons/question-blue.svg"}
                width={20}
                height={20}
                alt=""
                className="size-5 shrink-0"
              />
              <p className="body-medium text-dark500_light700">{title}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>

    <section>
      <h3 className="h3-bold text-dark200_light900">Popular Tags</h3>
      <ul className="mt-6.5 flex flex-col gap-4">
        {POPULAR_TAGS.map((tag) => (
          <li key={tag.id}>
            <TagCard {...tag} showCount />
          </li>
        ))}
      </ul>
    </section>
  </aside>
);

export default RightSidebar;
