import Link from "next/link";
import type { Tool } from "@/data/tools";
import CategoryIcon from "./CategoryIcon";
import { categories } from "@/data/categories";

export default function ToolCard({ tool }: { tool: Tool }) {
  const category = categories.find((c) => c.id === tool.category);
  return (
    <Link href={`/tools/${tool.slug}`} className="tool-card">
      <div className="tool-card__top">
        <span className="tool-card__icon">
          <CategoryIcon id={tool.category} />
        </span>
        <span className="latin tool-card__latin">{tool.nameEn}</span>
      </div>
      <h3>{tool.nameAr}</h3>
      <p>{tool.tagline}</p>
      <div className="tool-card__foot">
        <span>{category?.short}</span>
        <span className="tool-card__arrow" aria-hidden="true">
          ←
        </span>
      </div>
    </Link>
  );
}
