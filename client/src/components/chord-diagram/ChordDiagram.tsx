import './chord-diagram.css';
import { getFretsFromTab } from '../../helpers/chords';
import { getChordDiagramFretRange, IChordTab } from '../../helpers/common';
import Fretboard from '../fretboard/Fretboard';


function ChordDiagram(props: {
  tab: IChordTab;
  hide?: boolean;
  root?: string,
  quality?: string,
}) {

  const frets = getFretsFromTab(props.tab);
  const { min, max } = getChordDiagramFretRange(props.tab);

  return (
    <div className={`chord-diagram ${props.hide ? 'hide' : ''}`}>
      <div className="chord-diagram-content">
        <h3 className="chord-diagram-header">
          {props.root} {props.quality}
        </h3>
        <Fretboard
          frets={frets}
          root={props.root}
          startFret={min}
          endFret={max}
        />
      </div>
    </div>
  )
}

export default ChordDiagram;