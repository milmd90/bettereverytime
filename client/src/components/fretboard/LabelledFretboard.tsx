import Fretboard from "../fretboard/Fretboard";
import { IFingers, IScale, IScalePattern, IScaleQuality,} from '../../helpers/common';
import { useEffect, useRef, useState } from "react";
import { getFretboardLabel } from "../../helpers/fretboard";

export default function LabelledFretboard(props: {
  label?: string
  root: string
  quality: IScaleQuality,
  pattern: IScalePattern,
  shape?: string
  frets: IScale
  ghostNotes?: IScale
  fingers?: IFingers
  startFret?: number
  endFret?: number
  referenceFret?: boolean
}) {
  const {
    root,
    quality,
    pattern,
    shape,
    frets,
    ghostNotes,
    fingers
  } = props;
  const qualityClass = `${quality}`.toLowerCase();
  const patternClass = `${pattern.replace('7', 'seven')}`.toLowerCase();
  const qualityPatternClasses = `${qualityClass} ${patternClass}`;
  let label = props.label ;
  if (!label) {
    label = `${root} ${quality} ${pattern}`
    if (shape) {
      label += `: ${getFretboardLabel(shape, quality)}`
    }
  }

  const myRef = useRef(null);

  /* Adjusts the fretboard position so the notes are visible in mobile */
  const [offset, setOffset] = useState(0);
  function updateOffset(frame) {
    if (!frame) {
      return;
    }

    // Find fretboard center
    const frameRect = frame.getBoundingClientRect();
    const center = (frameRect.left + frameRect.right) / 2;

    // Find center position of visible tones
    const allTones: Element[] = frame.querySelectorAll('.note');
    let leftTonePos;
    let rightTonePos;
    Array
      .from(allTones)
      .filter(tone => tone.checkVisibility())
      .forEach((elem) => {
        const elemRect = elem.getBoundingClientRect();
        const tonePos = elemRect.left + elemRect.width / 2;
        if (!leftTonePos || leftTonePos > tonePos) leftTonePos = tonePos;
        if (!rightTonePos || rightTonePos < tonePos) rightTonePos = tonePos;
      });
    const toneCenter = (leftTonePos + rightTonePos) / 2;
    const newOffset = toneCenter ? offset + center - toneCenter : 0;

    setOffset(newOffset);
  }

  useEffect(() => {
    updateOffset(myRef.current)
  }, [frets])

  return (
    <div className='labelled-fretboard' ref={myRef}>
      <h4 className='fretboard-label'>
        {label}
      </h4>
      <div className={`fretboard-window ${qualityPatternClasses}`}>
        <div className='fretboard-offset' style={{left: offset}}>
          <Fretboard
            frets={frets}
            ghostNotes={ghostNotes}
            fingers={fingers}
            root={root}
          />
        </div>
      </div>
    </div>
  )
}