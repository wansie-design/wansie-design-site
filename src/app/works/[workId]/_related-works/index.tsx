import { type RelatedWork } from "@/api-client/models/work";
import { WorkCardGrid } from "@/features/works/work-card-grid";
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
    <div
      className={cn(
        "border-t-foreground border-b-foreground border-t border-b pt-12 pb-14",
        className,
      )}
    >
      <Container>
        <h2 className="typography-headline-2 text-center uppercase">
          Related works
        </h2>
        <WorkCardGrid className="mt-8">
          {relatedWorks.map((relatedWork) => (
            <RelatedWorkItem key={relatedWork.id} work={relatedWork} />
          ))}
        </WorkCardGrid>
      </Container>
    </div>
  );
}
