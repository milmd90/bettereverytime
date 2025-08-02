import React, {useEffect, useRef } from 'react';

interface OutsideClickProps {
  children: React.ReactNode;
  onOutsideClick: () => void;
}

const OutsideClickHandler = ({ children, onOutsideClick }: OutsideClickProps) => {
  const componentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (componentRef.current && !componentRef.current.contains(event.target as Node)) {
        console.log("stahp", event)
        event.stopPropagation();
        event.preventDefault();
        onOutsideClick();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [componentRef, onOutsideClick]);

  return <div className="outside-click-handler" ref={componentRef}>{children}</div>;
};

export default OutsideClickHandler;