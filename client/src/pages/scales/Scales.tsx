import './scales.css';
import { ChangeEvent, useState } from 'react';
import ColorKey from '../../components/tabulator/color-key/ColorKey';
import Fretboard from '../../components/fretboard/';
import { scales } from './scaleArrays';
import { transposeScale } from '../../helpers/scales';
import { pitchDifference } from '../../helpers/pitchTones';



export default function Scales() {
  const [key, setKey] = useState('D');
  const [scale, setScale] = useState('Major');
  const [pattern, setPattern] = useState('Scale');
  const startFret = 1;
  const endFret = 18;

  function onKeyChange(v: ChangeEvent<HTMLSelectElement>) {
    setKey(v.target.value);
  }

  function onScaleChange(v: ChangeEvent<HTMLSelectElement>) {
    setScale(v.target.value);
  }

  function onPatternChange(v: ChangeEvent<HTMLSelectElement>) {
    setPattern(v.target.value);
  }

  function getTransposeValue(): number {
    const value = pitchDifference('D', key);
    return scale === 'Minor' ? value + 3 : value;
  }

  const data = scales;


  return (
    <div id='scales-page' className="page center">
      <h2>Guitar Scale Patterns</h2>
      <div className='column narrow'>
        <div className='item left'>
          <h4 id='scale-overview'>
            Overview
          </h4>
          <p>
            Below are 6 common patterns for playing major and minor scales.
            Each colored circle shows the string and fret location of a note in the pattern.
            The color of the circle represents the scale degree of that note (key at the bottom).
            The number on the circle shows the finger used to play that note in the pattern
            (1: Index, 2: Middle, 3: Ring, 4: Pinky, 0: Open).
          </p>
        </div>
        <div className='item left'>
          <h4>Use the dropdowns to choose your key and pattern</h4>
          <p>
            <select className='key' onChange={onKeyChange} value={key}>
              <option value='Ab'>A♭</option>
              <option value='A'>A</option>
              <option value='A#'>A#</option>
              <option value='Bb'>B♭</option>
              <option value='B'>B</option>
              <option value='C'>C</option>
              <option value='C#'>C#</option>
              <option value='Db'>D♭</option>
              <option value='D'>D</option>
              <option value='D#'>D#</option>
              <option value='Eb'>E♭</option>
              <option value='E'>E</option>
              <option value='F'>F</option>
              <option value='F#'>F#</option>
              <option value='Gb'>G♭</option>
              <option value='G'>G</option>
              <option value='G#'>G#</option>
            </select> &nbsp; 
            <select className='scale' onChange={onScaleChange} value={scale}>
              <option>Major</option>
              <option>Minor</option>
            </select> &nbsp; 
            <select className='pattern' onChange={onPatternChange} value={pattern}>
              <option>Scale</option>
              <option>Arpeggio</option>
            </select>
          </p>
        </div>
        <div className='item left'>
          <h4>
            {`${key} ${scale}`} Scale: C Shape (5, 4)
          </h4>
          <Fretboard
            id='c-shape'
            start={startFret}
            end={endFret}
            frets={transposeScale(data['C Shape'].frets, getTransposeValue())}
            fingers={data['C Shape'].fingers}
            root={key}
            scale={scale}
            pattern={pattern}
          />
        </div>
        <div className='item left'>
          <h4>
            {`${key} ${scale}`} Scale: A Shape (5, 2)
          </h4>
          <Fretboard
            id='a-shape'
            start={startFret}
            end={endFret}
            frets={transposeScale(data['A Shape'].frets, getTransposeValue())}
            fingers={data['A Shape'].fingers}
            root={key}
            scale={scale}
            pattern={pattern}
          />
        </div>
        <div className='item left'>
          <h4>
            {`${key} ${scale}`} Scale: A/G Shape (5, 1)
          </h4>
          <Fretboard
            id='a-g-shape'
            start={startFret}
            end={endFret}
            frets={transposeScale(data['A/G Shape'].frets, getTransposeValue())}
            fingers={data['A/G Shape'].fingers}
            root={key}
            scale={scale}
            pattern={pattern}
          />
        </div>
        <div className='item left'>
          <h4>
            {`${key} ${scale}`} Scale: G Shape (6, 4)
          </h4>
          <Fretboard
            id='g-shape'
            start={startFret}
            end={endFret}
            frets={transposeScale(data['G Shape'].frets, getTransposeValue())}
            fingers={data['G Shape'].fingers}
            root={key}
            scale={scale}
            pattern={pattern}
          />
        </div>
        <div className='item left'>
          <h4>
            {`${key} ${scale}`} Scale: E Shape (6, 2)
          </h4>
          <Fretboard
            id='e-shape'
            start={startFret}
            end={endFret}
            frets={transposeScale(data['E Shape'].frets, getTransposeValue())}
            fingers={data['E Shape'].fingers}
            root={key}
            scale={scale}
            pattern={pattern}
          />
        </div>
        <div className='item left'>
          <h4>
            {`${key} ${scale}`} Scale: D Shape (6, 1)
          </h4>
          <Fretboard
            id='d-shape'
            start={startFret}
            end={endFret}
            frets={transposeScale(data['D Shape'].frets, getTransposeValue())}
            fingers={data['D Shape'].fingers}
            root={key}
            scale={scale}
            pattern={pattern}
          />
        </div>
        <div className='item left'>
          <ColorKey showColors={true} />
        </div>
        <div className='item left'>
          <h4 id='scale-names'>
            Pattern Names
          </h4>
          <p>
            There are two ways to refer to each of these patterns.
            The first is by the open chord contained in the pattern.
            The second is by the lowest root string and the finger used to play it.
          </p><p>
            For example, let's consider the pattern labelled C Shape (5, 4).
            Notice how playing a major arpeggio using this pattern resembles an open C?
            Alternatively, we can also refer to the pattern as 5, 4, because we play the bottom root on the A string (5) using our pinky (4) finger.
          </p>
        </div>
        <div className='item left'>
          <h4 id='scale-practice'>
            Practicing
          </h4>
          <p>
            Each one of these patterns can be used to play a major scale in any key.
            Use the dropsdown below to practice these patterns in all 12 keys.
            I plan on improving this page by include more detailed instructions for practicing scale patterns.
            If you found this information useful, please send me a message!
          </p>
        </div>
      </div>
    </div>
  );
}