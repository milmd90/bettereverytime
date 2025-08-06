import Fretboard from "../../components/fretboard"
import { getShapeName, getTransposeValue, transposeScale } from "../../helpers/scales";
import { scales } from './scaleArrays';

export default function Scale(props: {
  root: string,
  scale: string,
  pattern: string,
  shape: string,
  startFret: number,
  endFret: number
}) {
  const {
    root,
    scale,
    pattern,
    shape,
    startFret,
    endFret
  } = props;

  const rootScalePattern = `${root} ${scale} ${pattern}`;
  const shapeLabel = `${shape} Shape`;

  return (
    <div className='item left'>
      <h4>
        {rootScalePattern}: {getShapeName(shape, scale)}
      </h4>
      <Fretboard
        id={shapeLabel.toLowerCase().replace('/', ' ').split(' ').join('-')}
        start={startFret}
        end={endFret}
        frets={transposeScale(scales[shapeLabel].frets, getTransposeValue(root, scale))}
        fingers={scales[shapeLabel].fingers}
        root={root}
        scale={scale}
        pattern={pattern}
      />
    </div>
  )
}