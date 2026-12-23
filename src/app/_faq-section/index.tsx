import { HeadingLv1 } from "../_ui/heading";
import { FaqList } from "./faq-list";

export function FaqSection() {
  return (
    <section>
      <HeadingLv1 variant="bordered">FAQ</HeadingLv1>
      <FaqList />
    </section>
  );
}
