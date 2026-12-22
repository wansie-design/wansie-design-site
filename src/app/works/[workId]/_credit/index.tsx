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
    <div className={cn("w-fit", className)}>
      <div className="border-b pb-3 text-sm font-medium">CREDIT</div>
      <dl className="mt-3">
        {credits.producer && (
          <div className="flex *:text-sm *:font-medium">
            <dt className="w-[110px]">Producer : </dt>
            <dd>{credits.producer}</dd>
          </div>
        )}
        {credits.artDirector && (
          <div className="flex font-medium *:text-sm">
            <dt className="w-[110px]">Art Director : </dt>
            <dd>{credits.artDirector}</dd>
          </div>
        )}
        {credits.designer && (
          <div className="flex font-medium *:text-sm">
            <dt className="w-[110px]">Designer : </dt>
            <dd>{credits.designer}</dd>
          </div>
        )}
        {credits.engineer && (
          <div className="flex font-medium *:text-sm">
            <dt className="w-[110px]">Engineer : </dt>
            <dd>{credits.engineer}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}
