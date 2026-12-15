import Image from "next/image";
import Link from "next/link";

import ROUTES from "@/constants/routes";

interface TagCardProps {
  id: string;
  name: string;
  iconURL?: string;
  questions?: number;
  showCount?: boolean;
}

// Tag pill linking to the tag's page; optionally shows how many questions use it.
const TagCard = ({ id, name, iconURL, questions, showCount = false }: TagCardProps) => (
  <Link href={ROUTES.TAG(id)} className="flex-between gap-2">
    <span className="background-light800_dark300 flex items-center gap-1 rounded-md px-4 py-2">
      {iconURL && <Image src={iconURL} width={14} height={14} alt="" className="size-3.5 rounded-xs object-contain" />}
      <span className="subtle-medium text-light400_light500 uppercase">{name}</span>
    </span>
    {showCount && questions !== undefined && <span className="small-medium text-dark500_light700">{questions}+</span>}
  </Link>
);

export default TagCard;
