import './chord-diagram.css';
import { getFretsFromTab } from '../../helpers/chords';
import { IChordTab } from '../../helpers/common';
import Fretboard from '../fretboard/Fretboard';


function ChordDiagram(props: {
  tab: IChordTab;
  hide?: boolean;
  root: string
}) {

  const frets = getFretsFromTab(props.tab);

  return (
    <div className={`chord-diagram ${props.hide ? 'hide' : ''}`}>
      <Fretboard
        frets={frets}
        root={props.root}
        startFret={1}
        endFret={5}
      />
    </div>
  )
}

export default ChordDiagram;