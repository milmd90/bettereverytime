import { useEffect, useState } from "react";
import Fretboard from "../../components/fretboard/Fretboard"
import { getShapeName, getTransposeValue, transposeScale } from "../../helpers/scales";
import { scales } from './scaleArrays';

export default function Scale(props: {
  root: string,
  quality: string,
  pattern: string,
  shape: string,
}) {
  const {
    root,
    quality,
    pattern,
    shape,
  } = props;

  const [offset, setOffset] = useState(0);

  const rootScalePattern = `${root} ${quality} ${pattern}`;
  const shapeLabel = `${shape} Shape`;
  const adjustedShapeName = getShapeName(shape, quality);

  const scale = scales[shapeLabel];
  const frets = transposeScale(scale.frets, getTransposeValue(root, scale))
  const fingers = scale.fingers;

  const fretboardId = adjustedShapeName.replace('/', ' ').split(' ').join('-')

  const scaleClasses = `${quality}`.toLowerCase();
  const patternClasses = `${pattern}`.toLowerCase();
  const scalePatternClasses = `${scaleClasses} ${patternClasses}`;


  // Adjusts the fretboard position so the notes are visible in mobile
  useEffect(() => {
    // Find fretboard center
    const frame = document.getElementById(fretboardId);
    if (!frame) return;
    const frameRect = frame.getBoundingClientRect();
    const center = (frameRect.left + frameRect.right) / 2;

    // Find center position of visible tones
    const allTones = document.querySelectorAll(`#${fretboardId} .fretboard-strings .finger-value`);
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
  }, [root, scale, pattern])
  

  return (
    <div className='item left'>
      <h4>
        {rootScalePattern}: {adjustedShapeName}
      </h4>
      <div id={`${fretboardId}`} className={`${scalePatternClasses}`}>
        <div style={{ left: offset }}>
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