import { ArrowDown, ArrowRight } from "lucide-react";
import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export interface ViewMoreButtonProps
  extends Omit<ComponentPropsWithRef<"button">, "type" | "children"> {
  rightIcon: "arrow-right" | "arrow-down";
}

export function ViewMoreButton(props: ViewMoreButtonProps) {
  const { rightIcon, className, ...rest } = props;

  return (
    <button
      type="button"
      className={cn(
        // TODO: デザイントークンを利用する
        // TODO: font familyをMont（あるいはその他）にする
        "inline-flex h-6 cursor-pointer items-start border-b border-b-gray-300 text-xs leading-0 font-semibold outline-offset-2 outline-[#1F1F1F] transition-colors hover:border-b-[#000000] focus-visible:outline-2",
        className,
      )}
      {...rest}
    >
      {/* TODO: デザイントークンを利用する */}
      <span className="flex items-center tracking-[0.1em] text-[#000000]">
        <span>View More</span>
        {rightIcon === "arrow-right" && (
          <ArrowRight className="ml-4" width={16} height={16} />
        )}
        {rightIcon === "arrow-down" && (
          <ArrowDown className="ml-4" width={16} height={16} />
        )}
      </span>
    </button>
  );
}
