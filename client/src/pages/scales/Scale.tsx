import Fretboard from "../../components/fretboard/Fretboard"
import { getShapeName, getTransposeValue, transposeScale } from "../../helpers/scales";
import { scales } from './scaleArrays';

export default function Scale(props: {
  root: string,
  shape: string,
  quality: string,
  pattern: string,
}) {
  const {
    root,
    shape,
    quality,
    pattern
  } = props;

  const rootScalePattern = `${root} ${quality} ${pattern}`;
  const shapeLabel = `${shape} Shape`;
  const adjustedShapeName = getShapeName(shape, quality);

  const scale = scales[shapeLabel];
  const frets = transposeScale(scale.frets, getTransposeValue(root, scale))
  const fingers = scale.fingers;

  return (
    <div className='item left'>
      <h4>
        {rootScalePattern}: {adjustedShapeName}
      </h4>
      <Fretboard
        frets={frets}
        fingers={fingers}
        root={root}
        scale={scale}
        pattern={pattern}
      />
    </div>
  )
}