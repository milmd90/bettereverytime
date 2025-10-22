import LabelledFretboard from '../fretboard/LabelledFretboard';
import { getScale } from "../../helpers/scales";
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

  const scale = getScale(root, quality, pattern, shape);

  return (
    <div className='left'>
      <LabelledFretboard
        root={root}
        quality={quality}
        pattern={pattern}
        shape={shape}
        frets={scale.frets}
        fingers={scale.fingers}
      />
    </div>
  )
}