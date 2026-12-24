import type { ReactNode } from "react";
import { sanitizeHtml } from "@/utils/sanitizeHtml";
import { splitHtmlAtMiddleH2 } from "@/lib/splitHtmlAtMiddleH2";
import RecommendedNextStep from "@/components/RecommendedNextStep";

interface ArticleHtmlWithNextStepProps {
  html: string;
  /** Current route, used to choose the "Recommended next step" links. */
  path: string;
  className?: string;
  as?: "article" | "div";
  afterHeading?: { id: string; content: ReactNode };
}

/**
 * Renders a guide's HTML body with the "Recommended next step" module at the
 * section boundary nearest the halfway point. Static markup, so it prerenders.
 */
export default function ArticleHtmlWithNextStep({ html, path, className, as = "article", afterHeading }: ArticleHtmlWithNextStepProps) {
  const { first, second } = splitHtmlAtMiddleH2(html);
  const Tag = as;
  const renderHtml = (value: string) => {
    const end = afterHeading && /^[a-z0-9-]+$/.test(afterHeading.id)
      ? new RegExp(`<h2\\b[^>]*\\bid=["']${afterHeading.id}["'][^>]*>[\\s\\S]*?</h2>`, "i").exec(value)
      : null;
    if (!end) return <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(value) }} />;
    const boundary = end.index + end[0].length;
    return <>
      <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(value.slice(0, boundary)) }} />
      {afterHeading?.content}
      <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(value.slice(boundary)) }} />
    </>;
  };
  return (
    <Tag className={className}>
      {renderHtml(first)}
      {second && <RecommendedNextStep path={path} placement="mid" />}
      {second && renderHtml(second)}
    </Tag>
  );
}
