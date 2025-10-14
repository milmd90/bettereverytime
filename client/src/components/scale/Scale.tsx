import './scale.css';
import { useEffect, useState } from "react";
import Fretboard from "../fretboard/Fretboard"
import { getScale, getScaleLabel } from "../../helpers/scales";
import { IScalePattern, IScaleQuality } from '../../helpers/common';

export default function Scale(props: {
  root: string,
  quality: IScaleQuality,
  pattern: IScalePattern,
  shape: string,
}) {
  const {
    root,
    quality,
    pattern,
    shape,
  } = props;
  const [scale, setScale] = useState(getScale(root, quality, pattern, shape));
  const [offset, setOffset] = useState(0);

  const rootQualityPattern = `${root} ${quality} ${pattern}`;
  const adjustedShapeName = getScaleLabel(shape, quality);

  const qualityClasses = `${quality}`.toLowerCase();
  const patternClasses = `${pattern.replace('7', 'seven')}`.toLowerCase();
  const qualityPatternClasses = `${qualityClasses} ${patternClasses}`;
  const fretboardId = adjustedShapeName.replace('/', ' ').split(' ').join('-');

  // console.log({root, quality, pattern, shape, scale});

  useEffect(() => {
    setScale(getScale(root, quality, pattern, shape));
  }, [root, quality, pattern, shape])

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
            frets={scale.frets}
            fingers={scale.fingers}
            root={root}
          />
        </div>
      </div>
    </div>
  )
}