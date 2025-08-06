import './scales.css';
import { ChangeEvent, useState } from 'react';
import ColorKey from '../../components/tabulator/color-key/ColorKey';
import Fretboard from '../../components/fretboard/';
import { scales } from './scaleArrays';
import { getShapeName, getTransposeValue, transposeScale } from '../../helpers/scales';

export default function Scales() {
  const [key, setKey] = useState('D');
  const [patternValue, setPatternValue] = useState('Major');
  const [scale, setScale] = useState('Major');
  const [pattern, setPattern] = useState('Scale');
  const startFret = 1;
  const endFret = 18;

  function onKeyChange(v: ChangeEvent<HTMLSelectElement>) {
    setKey(v.target.value);
  }

  function onPatternChange(v: ChangeEvent<HTMLSelectElement>) {
    const patternValue = v.target.value;
    setPatternValue(patternValue);

    setScale(patternValue.includes('major') ? 'Major' : 'Minor');

    let pattern = '';
    if (patternValue.includes('penta')) {
      pattern = 'Pentatonic Scale';
    } else if (patternValue.includes('arp')) {
      pattern = 'Arpeggio';
    } else if (patternValue.includes('7')) {
      pattern = 'Seventh Arpeggio';
    } else {
      pattern = 'Scale';
    }
    setPattern(pattern);
  }

  // function getTransposeValue(): number {
  //   const value = pitchDifference('D', key);
  //   return scale.includes('Minor') ? value + 3 : value;
  // }

  const data = scales;
  const keyScalePattern = `${key} ${scale} ${pattern}`;

  return (
    <div id='scales-page' className="page center">
      <h2>Guitar Scale Patterns</h2>
      <div className='column narrow'>
        <div className='item left'>
          <h4 id='scale-overview'>
            Overview
          </h4>
          <p>
            Below are 6 common patterns for playing major and minor scales and arpeggios.
            Each colored circle shows the string and fret location of a note in the pattern.
            The color of the circle represents the scale degree of that note (key at the bottom).
            The number on the circle shows the finger used to play that note in the pattern
            (1: Index, 2: Middle, 3: Ring, 4: Pinky, 0: Open).
            Note: The values for which finger to use are based on the scales 
            and are sometimes awkward for the arpeggios. 
          </p>
        </div>
        <div className='item left'>
          <h4>Use the dropdowns to choose your key and scale/arpeggio</h4>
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
            <select className='pattern' onChange={onPatternChange} value={patternValue}>
              <option value='major'>Major Scale</option>
              <option value='major-penta'>Major Pentatonic Scale</option>
              <option value='major-7'>Major 7th Arpeggio</option>
              <option value='major-arp'>Major Arpeggio</option>
              <option value='minor'>Minor Scale</option>
              <option value='minor-penta'>Minor Pentatonic</option>
              <option value='minor-7'>Minor 7th Arpeggio</option>
              <option value='minor-arp'>Minor Arpeggio</option>
            </select>
          </p>
        </div>
        <div className='item left'>
          <h4>
            {keyScalePattern}: {getShapeName("C", scale)} Shape (5, 4)
          </h4>
          <Fretboard
            id='c-shape'
            start={startFret}
            end={endFret}
            frets={transposeScale(data['C Shape'].frets, getTransposeValue(key, scale))}
            fingers={data['C Shape'].fingers}
            root={key}
            scale={scale}
            pattern={pattern}
          />
        </div>
        <div className='item left'>
          <h4>
            {keyScalePattern}: {getShapeName("A", scale)} Shape (5, 2)
          </h4>
          <Fretboard
            id='a-shape'
            start={startFret}
            end={endFret}
            frets={transposeScale(data['A Shape'].frets, getTransposeValue(key, scale))}
            fingers={data['A Shape'].fingers}
            root={key}
            scale={scale}
            pattern={pattern}
          />
        </div>
        <div className='item left'>
          <h4>
            {keyScalePattern}: {getShapeName("A/G", scale)} Shape (5, 1)
          </h4>
          <Fretboard
            id='a-g-shape'
            start={startFret}
            end={endFret}
            frets={transposeScale(data['A/G Shape'].frets, getTransposeValue(key, scale))}
            fingers={data['A/G Shape'].fingers}
            root={key}
            scale={scale}
            pattern={pattern}
          />
        </div>
        <div className='item left'>
          <h4>
            {keyScalePattern}: {getShapeName('G', scale)} Shape (6, 4)
          </h4>
          <Fretboard
            id='g-shape'
            start={startFret}
            end={endFret}
            frets={transposeScale(data['G Shape'].frets, getTransposeValue(key, scale))}
            fingers={data['G Shape'].fingers}
            root={key}
            scale={scale}
            pattern={pattern}
          />
        </div>
        <div className='item left'>
          <h4>
            {keyScalePattern}: {getShapeName('E', scale)} Shape (6, 2)
          </h4>
          <Fretboard
            id='e-shape'
            start={startFret}
            end={endFret}
            frets={transposeScale(data['E Shape'].frets, getTransposeValue(key, scale))}
            fingers={data['E Shape'].fingers}
            root={key}
            scale={scale}
            pattern={pattern}
          />
        </div>
        <div className='item left'>
          <h4>
            {keyScalePattern}: {getShapeName('D', scale)} Shape (6, 1)
          </h4>
          <Fretboard
            id='d-shape'
            start={startFret}
            end={endFret}
            frets={transposeScale(data['D Shape'].frets, getTransposeValue(key, scale))}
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
            The first is by the open chord shape contained in the pattern.
            This is the most common way to refer to these patterns and is the basis for the CAGED system.
            The second way is simply by the lowest root string and the finger used to play it.
          </p><p>
            For example, let's consider the pattern labelled C Shape (5, 4).
            Notice how playing a major arpeggio using this pattern resembles an open C?
            Alternatively, we can also refer to the pattern as (5, 4), because we play the bottom root on the 
            A string (5) using our pinky (4) finger.
          </p><p>
            When practicing in a minor key, note that the shape name is based on the relative major scale.
            This means, unlike the major arpeggios, the minor arpeggios do not look like the open chord shapes.
          </p>
          <p>
            If any of the above is confusing, don't worry!
            The names of the patterns are not important for playing.
            The important thing to understand how to use these patterns to play in any key, anywhere on the fretboard.
          </p>
        </div>
        <div className='item left'>
          <h4 id='scale-practice'>
            Practicing
          </h4>
          <p>
            Each one of these patterns can be used to play a major or minor scale in any key.
            Use the dropsdown above to practice these patterns in all 12 keys.
            I plan on improving this page by include more detailed instructions for practicing scale patterns.
            If you found this information useful, please send me a message!
          </p>
        </div>
      </div>
    </div>
  );
}