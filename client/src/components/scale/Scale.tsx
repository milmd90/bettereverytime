import { useEffect, useState } from "react";
import LabelledFretboard from '../fretboard/LabelledFretboard';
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

  useEffect(() => {
    setScale(getScale(root, quality, pattern, shape));
  }, [root, quality, pattern, shape])

  const rootQualityPattern = `${root} ${quality} ${pattern}`;
  const adjustedShapeName = getScaleLabel(shape, quality);

  return (
    <div className='left'>
      <LabelledFretboard
        label={`${rootQualityPattern}: ${adjustedShapeName}`}
        root={root}
        quality={quality}
        pattern={pattern}
        shape={adjustedShapeName}
        frets={scale.frets}
        fingers={scale.fingers}
      />
    </div>
  )
}