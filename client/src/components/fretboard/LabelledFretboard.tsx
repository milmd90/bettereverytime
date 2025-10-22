import Fretboard from "../fretboard/Fretboard";
import { IFingers, IScale,} from '../../helpers/common';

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
  function getOffset() {
    // Find fretboard center
    const frame = document.getElementById(fretboardId);
    if (!frame) return 0;

    const frameRect = frame.getBoundingClientRect();
    const center = (frameRect.left + frameRect.right) / 2;

    // Find center position of visible tones
    console.log({fretboard:document.querySelectorAll(`#${fretboardId}`)})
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
    const offset = toneCenter ? center - toneCenter : 0;

    // console.log({center, toneCenter, leftTonePos, rightTonePos, numTones: allTones.length, allTones})
    return offset;
  }

  return (
    <div className='labelled-fretboard'>
      <h4 className='fretboard-label'>
        {label}
      </h4>
      <div id={`${fretboardId}`} className={`fretboard-window ${qualityPatternClasses}`}>
        <div className='fretboard-offset' style={{left: getOffset()}}>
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