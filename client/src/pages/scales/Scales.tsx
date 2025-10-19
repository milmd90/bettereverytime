import './scales.css';
import { ChangeEvent, useEffect, useState } from 'react';
import ColorKey from '../../components/tabulator/color-key/ColorKey';
import Scale from '../../components/scale/Scale';
import { IScalePattern, IScaleQuality } from '../../helpers/common';
import { useSearchParams } from 'react-router-dom';

export default function Scales() {
  const [searchParams] = useSearchParams();
  const [root, setRoot] = useState('D');
  const [dropdownValue, setDropdownValue] = useState('major-scale');
  const [quality, setQuality] = useState<IScaleQuality>('Major');
  const [pattern, setPattern] = useState<IScalePattern>('Scale');

  useEffect(() => {
    const page = searchParams.get('page');
    handleDropdownChange(page || 'major-scale');
  }, [searchParams]);

  function onRootChange(e: ChangeEvent<HTMLSelectElement>) {
    setRoot(e.target.value);
  }

  function onDropdownChange(e: ChangeEvent<HTMLSelectElement>) {
    handleDropdownChange(e.target.value);
  }

  function handleDropdownChange(dropdownValue: string) {
    setDropdownValue(dropdownValue);

    setQuality(dropdownValue.includes('major') ? 'Major' : 'Minor');

    let pattern: IScalePattern = 'Scale';
    if (dropdownValue.includes('penta')) {
      pattern = 'Pentatonic Scale';
    } else if (dropdownValue.includes('arp')) {
      pattern = 'Arpeggio';
    } else if (dropdownValue.includes('7')) {
      pattern = '7th Arpeggio';
    }
    setPattern(pattern);
  }

  return (
    <div id='scales-page' className="page center">
      <h2>Guitar Scale Patterns</h2>
      <div className='column narrow'>
        <div className='item left'>
          <h4 id='scale-overview'>
            Overview
          </h4>
          <p>
            Below are 6 common patterns for playing scales and arpeggios.
            Each colored circle shows the string and fret location of a note in the pattern.
            The color of the circle represents the scale degree of that note (key at the bottom).
            The number on the circle shows the finger used to play that note in the pattern
              (1: Index, 2: Middle, 3: Ring, 4: Pinky, 0: Open).
            Note: The values for which finger to use are based on the major and minor scales 
              and are sometimes awkward for the other patterns. 
          </p>
        </div>
        <div className='item left'>
          <h4>Use the dropdowns to choose your key and pattern</h4>
          <p>
            <select className='root' onChange={onRootChange} value={root}>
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
            <select className='pattern' onChange={onDropdownChange} value={dropdownValue}>
              <option value='major-scale'>Major Scale</option>
              <option value='major-penta'>Major Pentatonic Scale</option>
              <option value='major-7'>Major 7th Arpeggio</option>
              <option value='major-arp'>Major Arpeggio</option>
              <option value='minor-scale'>Minor Scale</option>
              <option value='minor-penta'>Minor Pentatonic</option>
              <option value='minor-7'>Minor 7th Arpeggio</option>
              <option value='minor-arp'>Minor Arpeggio</option>
            </select>
          </p>
        </div>
        {['C', 'A', 'A/G', 'G', 'E', 'D'].map(shape => {
          return (
            <div key={shape} className='item center'>
              <Scale
                root={root} 
                quality={quality} 
                pattern={pattern} 
                shape={shape} 
              />
            </div>
          )
        })}
        <div className='item left'>
          <ColorKey showColors={true} />
        </div>
        {/* <div className='item left'> */}
          {/* <h4 id='scale-names'>
            Pattern Names
          </h4> */}
          {/* <p>
            There are two ways to refer to each of these patterns.
            The first is by the open chord shape contained in the pattern.
            This is the most common way to refer to these patterns and is the basis for the CAGED system.
            The second way is simply by the lowest root string and the finger used to play it.
          </p>
          <p>
            For example, let's consider the pattern labelled C Shape (5, 4).
            Notice how playing a major arpeggio using this pattern resembles an open C?
            Alternatively, we can also refer to the pattern as (5, 4), because we play the bottom root on the 
            A string (5) using our pinky (4) finger.
          </p> */}
          {/* <p>
            If any of the above is confusing, don't worry!
            The names of the patterns are not important for playing.
            The important thing to understand how to use these patterns to play in any key, anywhere on the fretboard.
          </p> */}
        {/* </div> */}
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

function isinstance(paramQuality: string, IScalePattern: any) {
  throw new Error('Function not implemented.');
}
