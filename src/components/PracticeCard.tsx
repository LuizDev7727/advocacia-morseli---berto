import type { Practice } from "@/data/content";
import { Tag } from "./ui";

export function PracticeCard({ practice, dark }: { practice: Practice; dark: boolean }) {
  return (
    <article
      className={`grid w-full gap-[20px_30px] rounded-[14px] p-[30px] desktop:grid-cols-2 desktop:gap-x-[60px] ${
        dark ? "bg-blue-100" : "bg-grey-50"
      }`}
    >
      <div className="flex items-start gap-5">
        <span className={`text-l ${dark ? "text-gold-100" : "text-blue-200"}`}>{practice.order}</span>
        <div className="flex flex-1 flex-col gap-[10px]">
          <h3 className={`h3-serif ${dark ? "text-white" : "text-blue-200"}`}>{practice.title}</h3>
          <p className={`text-m ${dark ? "text-grey-50" : "text-blue-200"}`}>{practice.description}</p>
        </div>
      </div>
      <div className="flex flex-wrap content-start items-start gap-[10px]">
        {practice.tags.map((t) => (
          <Tag key={t} variant={dark ? "dark" : "white"}>
            {t}
          </Tag>
        ))}
      </div>
    </article>
  );
}
