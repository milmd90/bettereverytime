import '../../components/lessons/lessons.css';
import CustomLink from '../../components/CustomLink';

function ScaleLesson(): React.ReactElement {
  return (
    <div id='scales-lesson' className="lesson page center">
      <h2>Scales and Arpeggios</h2>
      <div className='column narrow'>
        <div className='item left'>
          <p>
            Practicing songs and riffs is a great place to start learning guitar.
            As you learn more songs, you will start to notice certain patterns.
            By practicing these underlying patterns, we can build the skills that 
              will help us to move beyond learning songs note by note.
          </p>
          <p>
            The table below lists many of these common patterns: scales and arpeggios.
            Each scale and arpeggio has links to both a practice page and a theory page.
            On each practice page, you will find 6 different shapes for playing that scale or arpeggio.
            Practice each shape in all 12 keys using the dropdowns at the top of the page.
          </p>
          <div id='scales-and-arpeggios-table' className='center'>
            <table>
              <tbody>
                <tr>
                  <td className='pattern-column'>
                    Major Scale
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=major-scale`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/lessons/music-theory#major-scale`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
                <tr>
                  <td className='pattern-column'>
                    Major Pentatonic Scale
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=major-pentatonic`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/lessons/music-theory#pentatonic-scale`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
                <tr>
                  <td className='pattern-column'>
                    Major Arpeggio
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=major-arpeggio`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/lessons/music-theory#arpeggios`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
                <tr>
                  <td className='pattern-column'>
                    Major 7th Arpeggio
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=major-7-arpeggio`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/lessons/music-theory#arpeggios`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
                <tr>
                  <td className='pattern-column'>
                    Minor Scale
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=minor-scale`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/lessons/music-theory#minor-scale`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
                <tr>
                  <td className='pattern-column'>
                    Minor Pentatonic Scale
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=minor-pentatonic`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/lessons/music-theory#pentatonic-scale`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
                <tr>
                  <td className='pattern-column'>
                    Minor Arpeggio
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=minor-arpeggio`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/lessons/music-theory#arpeggios`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
                <tr>
                  <td className='pattern-column'>
                    Minor 7th Arpeggio
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=minor-7-arpeggio`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/lessons/music-theory#arpeggios`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ScaleLesson;
