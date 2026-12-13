import { useActiveSectionContext } from "@/contexts/active-section-context";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import { SectionName } from "@/type/SectionName";

/**
 * Marks a section as active in the header when it crosses the middle of the viewport.
 * Using a center line (instead of a visibility ratio) also works for sections taller than the screen.
 */
export function useSectionInView(sectionName: SectionName) {
  const { ref, inView } = useInView({ rootMargin: "-50% 0px -50% 0px" });
  const { setActiveSection, timeOfLastClick } = useActiveSectionContext();

  useEffect(() => {
    if (inView && Date.now() - timeOfLastClick > 1000) {
      setActiveSection(sectionName);
    }
  }, [inView, setActiveSection, timeOfLastClick, sectionName]);

  return { ref };
}
