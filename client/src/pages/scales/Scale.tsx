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

  const rootScalePattern = `${root} ${quality} ${pattern}`;
  const shapeLabel = `${shape} Shape`;
  console.log('shapeLabel', shapeLabel);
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