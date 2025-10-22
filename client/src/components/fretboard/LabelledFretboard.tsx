import { useEffect, useState } from "react";
import Fretboard from "../fretboard/Fretboard";
import { IFingers, IScale,} from '../../helpers/common';

export default function LabelledFretboard(props: {
  label: string
  root: string
  quality: string
  pattern: string
  frets: IScale
  ghostNotes?: IScale
  fingers?: IFingers
  startFret?: number
  endFret?: number
  referenceFret?: boolean
}) {
  const {
    label,
    root,
    quality,
    pattern,
    frets,
    fingers
  } = props;
  
  const [offset, setOffset] = useState(0);

  const qualityClasses = `${quality}`.toLowerCase();
  const patternClasses = `${pattern.replace('7', 'seven')}`.toLowerCase();
  const qualityPatternClasses = `${qualityClasses} ${patternClasses}`;
  const fretboardId = qualityPatternClasses.replace('/', ' ').split(' ').join('-');

  // Adjusts the fretboard position so the notes are visible in mobile
  useEffect(() => {
    // Find fretboard center
    const frame = document.getElementById(fretboardId);
    if (!frame) return;
    const frameRect = frame.getBoundingClientRect();
    const center = (frameRect.left + frameRect.right) / 2;

    // Find center position of visible tones
    const allTones = document.querySelectorAll(`#${fretboardId} .finger-value`);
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
    if (!toneCenter) return;

    // This calculation is magic
    // Document later
    setOffset(offset + center - toneCenter);
  }, [fretboardId])

  return (
    <div className='labelled-fretboard'>
      <h4 className='fretboard-label'>
        {label}
      </h4>
      <div id={`${fretboardId}`} className={`fretboard-window ${qualityPatternClasses}`}>
        <div className='fretboard-offset' style={{ left: offset }}>
          <Fretboard
            frets={frets}
            fingers={fingers}
            root={root}
          />
        </div>
      </div>
    </div>
  )
}