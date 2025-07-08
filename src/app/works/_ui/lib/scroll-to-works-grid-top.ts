import { IDS } from "@/shared/id";

export function scrollToWorksGridTop() {
  const worksGridElem = document.getElementById(IDS.worksGrid);
  const worksSearchBarElem = document.getElementById(IDS.worksSearchBar);

  if (!worksGridElem) return;
  if (!worksSearchBarElem) return;

  const targetTop =
    window.scrollY +
    worksGridElem.getBoundingClientRect().top -
    worksSearchBarElem.getBoundingClientRect().height;

  if (window.scrollY > targetTop) {
    window.scrollTo({
      behavior: "smooth",
      top: targetTop,
    });
  }
}
