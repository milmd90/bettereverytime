import { useRef, useEffect, MutableRefObject, ReactElement } from "react";

/**
 * Hook that calls onClick if clicks outside of the passed ref
 */
function useOutsideClick(ref: MutableRefObject<ReactElement>, onClick: () => void, omitElements: string[]) {
  useEffect(() => {
    function handleClickOutside(event: React.MouseEvent) {
      let skip = false;
      omitElements.forEach((omit: string) => {
        const match = !!(event.target as HTMLElement).closest(omit);
        skip = skip || match;
      })
      if (!skip && ref.current && !ref.current.contains(event.target)) {
        onClick();
      }
    }
    // Bind the event listener
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      // Unbind the event listener on clean up
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref]);
}

function OutsideClick(props: {
  onClick: () => unknown,
  omitElements: string[],
  children: React.ReactElement
}) {
  const wrapperRef: MutableRefObject<ReactElement> = useRef(null);
  useOutsideClick(wrapperRef, props.onClick, props.omitElements);
  return <div ref={wrapperRef}>{props.children}</div>;
}

export default OutsideClick;
