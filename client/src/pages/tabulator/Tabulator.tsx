import './tabulator.css';
import { useEffect, useState } from 'react';
// import { useQuery } from '@apollo/client';
// import { GET_PROFILE } from '../../utils/queries';
import { TABULATOR_WELCOME_FLAG, TESTING_FLAG, hasLocalFlag, setLocalFlag } from '../../utils/localHostHelper';
import Config from '../../components/tabulator/config/Config';
import ColorKey from '../../components/tabulator/color-key/ColorKey';
import Tutorial from '../../components/tabulator/tutorial/Tutorial';
import Tab from '../../components/tabulator/tab/Tab';
import { ITab } from '../../helpers/common';
import { getTabsFromChordTabArray } from '../../helpers/export';
import WelcomeModal from '../../components/tabulator/welcome-modal/WelcomeModal';
import QualitiesModal from '../../components/tabulator/qualities-modal/QualitiesModal';
import VideoModal from '../../components/tabulator/video-modal/VideoModal';

export default function Tabulator() {
  const [numColumns, setNumColumns] = useState<number>(12);
  const [numRows, setNumRows] = useState<number>(1);
  const [showColors, setShowColors] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState(showWelcome() ? 'welcome' : '');

  useEffect(() => {
    // TODO: uncomment
    // setLocalFlag(TABULATOR_WELCOME_FLAG);
  })

  // const { loading, data } = useQuery(GET_PROFILE);
  // if (loading) return <div>Loading...</div>;

  const tabColumns: ITab[][] = [];
  function onChange(rowNum: number) {
    return function (columnNum: number) {
      return function (tab: ITab) {
        if (!tabColumns[rowNum]) {
          tabColumns[rowNum] = [];
        }
        tabColumns[rowNum][columnNum] = tab;
      }
    }
  }

  function handleChangeNumColumns(numColumns) {
    setNumColumns(numColumns < 1 ? 1 : numColumns);
  }

  function handleChangeNumRows(numRows) {
    setNumRows(numRows < 1 ? 1 : numRows);
  }

  function downloadTab() {
    getTabsFromChordTabArray(tabColumns, numRows, numColumns);
  }

  function toggleModal(modalName: string) {
    setModalOpen(modalOpen === modalName ? '' : modalName);
  }

  function showWelcome() {
    const isTesting = hasLocalFlag(TESTING_FLAG);
    // const hasWelcomeFlag = hasLocalFlag(TABULATOR_WELCOME_FLAG);

    // TODO: swap
    // return !hasWelcomeFlag || isTesting;
    return isTesting;
  }

  return (
    <div id="tabulator-page" className='page center'>
      {modalOpen === 'welcome' && (
        <WelcomeModal 
          closeModal={() => setModalOpen('')} 
          onClick={() => setModalOpen('tutorial')}
        />
      )}
      {modalOpen === 'tutorial' && (
        <VideoModal
          title="Tabulator Tutorial"
          videoUrl="https://www.youtube.com/embed/XPSs_8GmXZk?si=PXuzObH8gaieGc7y"
          width={1920/3}
          height={1080/3}
          closeModal={() => setModalOpen('')} 
          ignoreClickSelectors={['#tutorial-button']}
        />
      )}
      {modalOpen === 'qualities' && (
        <QualitiesModal 
          closeModal={() => setModalOpen('')} 
          ignoreClickSelectors={['#quality-icon']}
        />
      )}
      <h2 className='tabulator-title'>Tabulator</h2>
      <div id='tabulator'>
        <div id='tab-mobile' className='container container-panel'>
          <Tab
            onChange={onChange}
            showColors={showColors}
            numRows={1}
            numColumns={1}
            handleClick={(modalName) => toggleModal(modalName)}
          />
        </div>
        <div id='tab' className='container container-panel'>
          <Tab
            onChange={onChange}
            showColors={showColors}
            numRows={numRows}
            numColumns={numColumns}
            handleClick={(modalName) => toggleModal(modalName)}
          />
        </div>
        <div id='sidebar' className='column'>
          <Config
            showColors={showColors}
            toggleShowColors={() => setShowColors(!showColors)}
            numColumns={numColumns}
            setNumColumns={handleChangeNumColumns}
            numRows={numRows}
            setNumRows={handleChangeNumRows}
            downloadTab={downloadTab}
          />
          <ColorKey
            showColors={showColors}
          />
          <Tutorial
            onClick={() => toggleModal('tutorial')}
          />
        </div>
      </div>
    </div>
  );
}