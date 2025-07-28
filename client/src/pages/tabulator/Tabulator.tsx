import './tabulator.css';
import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_PROFILE } from '../../utils/queries';
import Config from '../../components/tabulator/config/Config';
import ColorKey from '../../components/tabulator/color-key/ColorKey';
import Tab from '../../components/tabulator/tab/Tab';
import { IChordTab } from '../../helpers/common';
import { getTabsFromChordTabArray } from '../../helpers/export';
import Modal from '../../components/modal/Modal';

export default function Tabulator() {
  const [numColumns, setNumColumns] = useState<number>(8);
  const [numRows, setNumRows] = useState<number>(1);
  const [showColors, toggleShowColors] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState(false);
  const { loading, data } = useQuery(GET_PROFILE);

  if (loading) return <div>Loading...</div>;

  const tabColumns: IChordTab[][] = [];
  function onChange(rowNum: number) {
    return function (columnNum: number) {
      return function (data: IChordTab) {
        if (!tabColumns[rowNum]) {
          tabColumns[rowNum] = [];
        }
        tabColumns[rowNum][columnNum] = data;
      }
    }
  }

  // function saveTab() {
  //   // Next, require a paid subscription
  //   const canExport = data && data.profile.type !== 'basic';

  //   if (!canExport) {
  //     setModalOpen(true);
  //     return;
  //   }
  // }

  function downloadTab() {
    getTabsFromChordTabArray(tabColumns);
  }

  function renderModal() {
    if (modalOpen) {
      return (
        <Modal 
          title="Chord Types and Abreviations"
          messages={["test"]}
          closeModal={() => setModalOpen(false)}
        />
      );
    }
    return null;
  }

  return (
    <div id="tabulator" className=''>
      {renderModal()}
      <div id='tab-mobile' className='container'>
        <Tab
          onChange={onChange}
          showColors={showColors}
          numRows={1}
          numColumns={1}
          toggleChordTypeModal={() => setModalOpen(!modalOpen)}
        />
      </div>
      <div id='tab' className='container'>
        <Tab
          onChange={onChange}
          showColors={showColors}
          numRows={numRows}
          numColumns={numColumns}
          toggleChordTypeModal={() => setModalOpen(!modalOpen)}
        />
      </div>
      <div id='sidebar' className='column'>
        <Config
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
  );
}