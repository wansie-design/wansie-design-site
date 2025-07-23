import { type Work } from "@/api-client/models/work";
import { cn } from "@/shared/design-system/lib/cn";

export function Credit({
  credits,
  className,
}: {
  credits: Work["credits"];
  className?: string;
}) {
  return (
    <div className={cn("w-fit text-sm font-medium", className)}>
      <p>CREDIT</p>
      <hr className="mt-3" />
      <dl className="mt-3">
        {credits.producer && (
          <div className="flex">
            <dt className="w-[110px]">Producer : </dt>
            <dd>{credits.producer}</dd>
          </div>
        )}
        {credits.artDirector && (
          <div className="flex">
            <dt className="w-[110px]">Art Director : </dt>
            <dd>{credits.artDirector}</dd>
          </div>
        )}
        {credits.designer && (
          <div className="flex">
            <dt className="w-[110px]">Designer : </dt>
            <dd>{credits.designer}</dd>
          </div>
        )}
        {credits.engineer && (
          <div className="flex">
            <dt className="w-[110px]">Engineer : </dt>
            <dd>{credits.engineer}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}
