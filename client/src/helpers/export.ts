import {ITab, getStringName, strings} from '../helpers/common';

function getTabArrayText(tabArray: ITab[], numColumns: number, includeSpaces=true ): string {
  const tabObject: any = {};
  strings.forEach((string) => {
    tabObject[string] = [];
  })

  // we have to 
  for (let i = 0; i < numColumns; i++) {
    const tab = tabArray[i];
    strings.forEach((string) => {
      const fretValue = tab ? tab[string].fret : null;
      let cellValue = fretValue === null ? '-' : `${fretValue}`;
      cellValue = includeSpaces && cellValue.length === 1 ? ' ' + cellValue : cellValue;
      tabObject[string].push(cellValue);
    })
  }

  let tabTxt: string = '';
  strings.forEach((string) => {
    const stringNote = getStringName(string);
    tabTxt = tabTxt + `${stringNote} | ` + tabObject[string].join(' ') + ' |\n';
  })

  tabTxt += '\n\n';

  return tabTxt;
}

function getTabulatorText(tabulator: ITab[][], numRows: number, numColumns: number) {
  let tabTxt: string = '';
  for (let i = 0; i < numRows; i++) {
    tabTxt += getTabArrayText(tabulator[i], numColumns)+ '\n';
  }
  return tabTxt;
}

export function getTabsFromChordTabArray(tabulator: ITab[][], numRows: number, numColumns: number): void {
  const tabTxt = getTabulatorText(tabulator, numRows, numColumns);
  const blob = new Blob([tabTxt], { type: "text/plain" });
  const filename = 'tab.txt'; 
  const elem = window.document.createElement('a');
  elem.href = window.URL.createObjectURL(blob);
  elem.download = filename;        
  document.body.appendChild(elem);
  elem.click();        
  document.body.removeChild(elem);
}