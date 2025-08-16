import {
  IChordTab
} from '../../helpers/common';
import { getTransposeValue, transposeScale } from '../../helpers/scales';
import Fretboard from '../fretboard/Fretboard';


function ChordDiagram(props: {
  tab: IChordTab;
  hide?: boolean
  root: string
  scale: string
  pattern: string
}) {
  const { tab, hide } = props;



  return (
    <div className={`chord-diagram ${hide ? 'hide' : ''}`}>
      {/* <Fretboard
        start={startFret}
        end={endFret}
        frets={transposeScale(scales[shapeLabel].frets, getTransposeValue(root, scale))}
        fingers={scales[shapeLabel].fingers}
        root={root}
        scale={scale}
        pattern={pattern}
      /> */}
    </div>
  )
}

export default ChordDiagram;