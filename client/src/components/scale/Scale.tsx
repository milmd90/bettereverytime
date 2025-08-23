import './scale.css';
import { useEffect, useState } from "react";
import Fretboard from "../fretboard/Fretboard"
import { getShapeName, getTransposeValue, transposeScale } from "../../helpers/scales";
import { scales } from '../../pages/scales/scaleArrays';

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

  const rootQualityPattern = `${root} ${quality} ${pattern}`;
  const adjustedShapeName = getShapeName(shape, quality);

  const qualityClasses = `${quality}`.toLowerCase();
  const patternClasses = `${pattern}`.toLowerCase();
  const qualityPatternClasses = `${qualityClasses} ${patternClasses}`;
  const fretboardId = adjustedShapeName.replace('/', ' ').split(' ').join('-');

  const shapeLabel = `${shape} Shape`;
  const scale = scales[shapeLabel];
  const frets = transposeScale(scale.frets, getTransposeValue(root, quality))
  const fingers = scale.fingers;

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
  }, [root, quality, pattern])
  

  return (
    <div className='item left'>
      <h4 className='scale-header'>
        {rootQualityPattern}: {adjustedShapeName}
      </h4>
      <div id={`${fretboardId}`} className={`pattern ${qualityPatternClasses}`}>
        <div className='scale-offset' style={{ left: offset }}>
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