import Fretboard from "../fretboard/Fretboard";
import { IFingers, IScale,} from '../../helpers/common';
import { useEffect, useState } from "react";

export default function LabelledFretboard(props: {
  label: string
  root: string
  quality: string
  pattern: string
  shape: string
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
    shape,
    frets,
    fingers
  } = props;
  const qualityClass = `${quality}`.toLowerCase();
  const patternClass = `${pattern.replace('7', 'seven')}`.toLowerCase();
  const qualityPatternClasses = `${qualityClass} ${patternClass}`;
  const rootQualityPattern = `${root} ${qualityPatternClasses} ${shape}`;
  const fretboardId = rootQualityPattern.replace('/', ' ').split(' ').join('-').toLowerCase();

  /* Adjusts the fretboard position so the notes are visible in mobile */
  const [offset, setOffset] = useState(0);
  function updateOffset() {
    console.log('updateOffset')

    // Find fretboard center
    const frame = document.getElementById(fretboardId);
    // console.log({frame})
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
    const newOffset = toneCenter ? offset + center - toneCenter : 0;

    setOffset(newOffset);
  }

  useEffect(() => {
    updateOffset()
  }, [frets])

  return (
    <div className='labelled-fretboard'>
      <h4 className='fretboard-label'>
        {label}
      </h4>
      <div id={`${fretboardId}`} className={`fretboard-window ${qualityPatternClasses}`}>
        <div className='fretboard-offset' style={{left: offset}}>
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