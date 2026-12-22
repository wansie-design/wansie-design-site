import { type RelatedWork } from "@/api-client/models/work";
import { WorkTileGrid } from "@/features/works/work-tile";
import { Container } from "@/shared/design-system/container";
import { cn } from "@/shared/design-system/lib/cn";

import { RelatedWorkItem } from "./related-work-item";

export function RelatedWorks({
  relatedWorks,
  className,
}: {
  relatedWorks: RelatedWork[];
  className?: string;
}) {
  return (
    <div className={cn("pt-0 pb-0", className)}>
      <Container wide>
        <h2 className="border-t-foreground border-t pt-4 text-[clamp(2rem,4.5vw,4rem)] leading-none font-medium tracking-[-0.04em]">
          Related works
        </h2>
        <WorkTileGrid className="mt-10 md:mt-14">
          {relatedWorks.map((relatedWork) => (
            <RelatedWorkItem key={relatedWork.id} work={relatedWork} />
          ))}
        </WorkTileGrid>
      </Container>
    </div>
  );
}
