import {ITab, getStringName, strings} from '../helpers/common';

function getTabsFromChordTab(tab: ITab, numRows: number, includeSpaces=true ): string {
  const tabObject: any = {};
  strings.forEach((string) => {
    tabObject[string] = [];
  })

  strings.forEach((string) => {
    const fretValue = tab[string].fret;
    let cellValue = isNaN(fretValue) ? '-' : `${fretValue}`;
    cellValue = includeSpaces && cellValue.length === 1 ? cellValue + ' ' : cellValue;
    tabObject[string].push(cellValue);
  })

  let tabTxt: string = '';
  strings.forEach((string) => {
    const stringNote = getStringName(string);
    tabTxt = tabTxt + `${stringNote} | ` + tabObject[string].join('') + '|\n';
  })

  return tabTxt;
}

function getTabsFromChordTabRow(tabArray: ITab[], numRows: number): string {
  let tabTxt = '';
  for (let i = 0; i < numRows; i++) {
    tabTxt += getTabsFromChordTab(tabArray[i], numRows)+ '\n\n';
  }
  return tabTxt;
}

function getTabText(tabArray: ITab[][], numRows: number, numColumns: number) {
  let tabTxt: string = '';
  for (let i = 0; i < numColumns; i++) {
    tabTxt += getTabsFromChordTabRow(tabArray[i], numRows)+ '\n';
  }
  return tabTxt;
}

export function getTabsFromChordTabArray(tabArray: ITab[][], numRows: number, numColumns: number): void {
  const tabTxt = getTabText(tabArray, numRows, numColumns);
  const blob = new Blob([tabTxt], { type: "text/plain" });
  const filename = 'tab.txt'; 
  const elem = window.document.createElement('a');
  elem.href = window.URL.createObjectURL(blob);
  elem.download = filename;        
  document.body.appendChild(elem);
  elem.click();        
  document.body.removeChild(elem);
}