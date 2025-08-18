import './chord-diagram.css';
import { getFretsFromTab } from '../../helpers/chords';
import { getChordDiagramFretRange, IChordTab } from '../../helpers/common';
import LabelledFretboard from '../fretboard/LabelledFretboard';
import { getScaleFingers } from '../../helpers/fingers/fingers';


function ChordDiagram(props: {
  tab: IChordTab;
  hide?: boolean;
  root?: string,
  quality?: string,
}) {

  const frets = getFretsFromTab(props.tab);
  const { min, max } = getChordDiagramFretRange(props.tab);
  const fingers = getScaleFingers(frets);

  return (
    <div className={`chord-diagram ${props.hide ? 'hide' : ''}`}>
      <LabelledFretboard
        frets={frets}
        fingers={fingers}
        root={props.root}
        quality={props.quality}
        startFret={min}
        endFret={max}
      />
    </div>
  )
}

export default ChordDiagram;