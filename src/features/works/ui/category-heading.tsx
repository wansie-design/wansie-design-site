import { type ComponentPropsWithRef } from "react";

function leftFillNum(num: number, targetLength: number) {
  return num.toString().padStart(targetLength, "0");
}

export interface CategoryHeadingProps extends ComponentPropsWithRef<"h3"> {
  no: number;
}

export function CategoryHeading(props: CategoryHeadingProps) {
  const { no, children, ...rest } = props;

  return (
    <h3 {...rest}>
      <div className="flex items-center">
        <span className="font-dm-serif-text text-2xl tracking-[0.1em] italic sm:text-3xl md:text-[2.125rem]">
          #{leftFillNum(no, 2)}
        </span>
        <hr className="ml-4 w-full" />
      </div>
      <div className="text-2xl font-bold sm:text-3xl md:text-[2.75rem]">
        {children}
      </div>
    </h3>
  );
}
