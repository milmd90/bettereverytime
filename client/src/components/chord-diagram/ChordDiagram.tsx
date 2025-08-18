import './chord-diagram.css';
import { getFretsFromTab } from '../../helpers/chords';
import { getChordDiagramFretRange, IChordTab } from '../../helpers/common';
import LabelledFretboard from '../fretboard/LabelledFretboard';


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
      <LabelledFretboard
        frets={frets}
        root={props.root}
        quality={props.quality}
        startFret={min}
        endFret={max}
      />
    </div>
  )
}

export default ChordDiagram;