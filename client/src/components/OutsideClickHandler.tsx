import React, { useEffect, useRef } from 'react';

interface OutsideClickProps {
  children: React.ReactNode;
  onOutsideClick: () => void;
  ignoreClickRefs?: React.RefObject<HTMLElement>[];
  ignoreClickSelectors?: string[];
}

const OutsideClickHandler = ({
  children,
  onOutsideClick,
  ignoreClickRefs = [],
  ignoreClickSelectors = [],
}: OutsideClickProps) => {
  const componentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      const clickedInsideComponent = componentRef.current?.contains(target);
      if (clickedInsideComponent) return;

      const clickedInsideIgnoredRef = ignoreClickRefs.some(
        (ref) => ref.current?.contains(target)
      );
      if (clickedInsideIgnoredRef) return;

      const clickedInsideIgnoredSelector = ignoreClickSelectors.some(
        (selector) =>
          (event.target as Element).closest(selector)
      );
      if (clickedInsideIgnoredSelector) return;

      onOutsideClick();
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onOutsideClick, ignoreClickRefs, ignoreClickSelectors]);

  return (
    <div className="outside-click-handler" ref={componentRef}>
      {children}
    </div>
  );
};

export default OutsideClickHandler;
