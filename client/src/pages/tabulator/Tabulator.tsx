import './tabulator.css';
import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_PROFILE } from '../../utils/queries';
import Config from '../../components/tabulator/config/Config';
import ColorKey from '../../components/tabulator/color-key/ColorKey';
import Tab from '../../components/tabulator/tab/Tab';
import { ITab } from '../../helpers/common';
import { getTabsFromChordTabArray } from '../../helpers/export';
import QualitiesModal from '../../components/qualities-modal/QualitiesModal';

export default function Tabulator() {
  const [numColumns, setNumColumns] = useState<number>(12);
  const [numRows, setNumRows] = useState<number>(1);
  const [allowMissing, toggleAllowMissing] = useState<boolean>(false);
  const [showColors, toggleShowColors] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState('');
  const { loading, data } = useQuery(GET_PROFILE);

  if (loading) return <div>Loading...</div>;

  const tabColumns: ITab[][] = [];
  function onChange(rowNum: number) {
    return function (columnNum: number) {
      return function (data: ITab) {
        if (!tabColumns[rowNum]) {
          tabColumns[rowNum] = [];
        }
        tabColumns[rowNum][columnNum] = data;
      }
    }
  }

  function downloadTab() {
    getTabsFromChordTabArray(tabColumns);
  }

  function toggleModal(modalName: string) {
    setModalOpen(modalOpen === modalName ? '' : modalName);
  }

  return (
    <div id="tabulator-page" className='page center'>
      {modalOpen === 'qualities' && (
        <QualitiesModal 
          closeModal={() => setModalOpen('')} 
          ignoreClickSelectors={['.quality-icon']}
        />
      )}
      <h2 className='tabulator-title'>Tabulator</h2>
      <div id='tabulator'>
        <div id='tab-mobile' className='container container-panel'>
          <Tab
            onChange={onChange}
            allowMissing={allowMissing}
            showColors={showColors}
            numRows={1}
            numColumns={1}
            handleClick={(modalName) => toggleModal(modalName)}
          />
        </div>
        <div id='tab' className='container container-panel'>
          <Tab
            onChange={onChange}
            allowMissing={allowMissing}
            showColors={showColors}
            numRows={numRows}
            numColumns={numColumns}
            handleClick={(modalName) => toggleModal(modalName)}
          />
        </div>
        <div id='sidebar' className='column'>
          <Config
            allowMissing={allowMissing}
            toggleAllowMissing={() => toggleAllowMissing(!allowMissing)}
            showColors={showColors}
            toggleShowColors={() => toggleShowColors(!showColors)}
            numColumns={numColumns}
            setNumColumns={setNumColumns}
            numRows={numRows}
            setNumRows={setNumRows}
            downloadTab={downloadTab}
          />
          <ColorKey
            showColors={showColors}
          />
        </div>
      </div>
    </div>
  );
}