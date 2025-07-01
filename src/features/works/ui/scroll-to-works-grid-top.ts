import { IDS } from "@/shared/id";

export function scrollToWorksGridTop() {
  const targetTop =
    window.scrollY +
    document.getElementById(IDS.worksGrid)!.getBoundingClientRect().top -
    document.getElementById(IDS.worksSearchBar)!.getBoundingClientRect().height;

  if (window.scrollY > targetTop) {
    window.scrollTo({
      behavior: "smooth",
      top: targetTop,
    });
  }
}
