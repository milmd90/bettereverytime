import './chord-diagram.css';
import { getChordFromTab, getScaleFromChord } from '../../helpers/chords';
import { getChordDiagramFretRange, IChord, ITab, strings } from '../../helpers/common';
import LabelledFretboard from '../fretboard/LabelledFretboard';
import { getFingersFromChord } from '../../helpers/fingers/fingers';

function ChordDiagram(props: {
  tab: ITab
  hiddenStrings: string[]
  hide?: boolean
  root?: string
  quality?: string
}) {
  function removeHiddenStrings(chord: IChord, hiddenStrings: string[]) {
    strings.forEach(string => {
      if (hiddenStrings.includes(string)) {
        chord[string] = null 
      }
    })

    return chord;
  }

  const chord = getChordFromTab(props.tab);
  const chord2 = removeHiddenStrings(chord, props.hiddenStrings);
  const scale = getScaleFromChord(chord2);
  const fingers = getFingersFromChord(chord);
  const { min, max } = getChordDiagramFretRange(props.tab);

  return (
    <div className={`chord-diagram ${props.hide ? 'hide' : ''}`}>
      <LabelledFretboard
        frets={scale}
        fingers={fingers}
        root={props.root}
        quality={props.quality}
        startFret={min}
        endFret={max}
        referenceFret={true}
      />
    </div>
  )
}

export default ChordDiagram;