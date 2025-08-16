import { getFretsFromTab } from '../../helpers/chords';
import { IChordTab } from '../../helpers/common';
import { getTransposeValue, transposeScale } from '../../helpers/scales';
import Fretboard from '../fretboard/Fretboard';


function ChordDiagram(props: {
  tab: IChordTab;
  hide?: boolean
  root: string
  scale: string
  pattern: string
}) {

  // const frets = transposeScale(scales[shapeLabel].frets, getTransposeValue(root, scale))
  const frets = getFretsFromTab(props.tab);

  return (
    <div className={`chord-diagram ${props.hide ? 'hide' : ''}`}>
      <Fretboard
        frets={frets}
        root={props.root}
        scale={props.scale}
        pattern={props.pattern}
      />
    </div>
  )
}

export default ChordDiagram;