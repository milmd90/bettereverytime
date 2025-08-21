import {IChord, ITab, getStringName, strings} from '../helpers/common';

function getTabsFromChordTabRow(chordTabArray: ITab[], includeSpaces=true ): string {
  const tabObject: any = {};
  strings.forEach((string) => {
    tabObject[string] = [];
  })
  chordTabArray.forEach((chordTab) => {
    strings.forEach((string) => {
      const fretValue = chordTab[string].fret;
      let cellValue = fretValue === null ? '-' : `${fretValue}`;
      cellValue = includeSpaces && cellValue.length === 1 ? cellValue + ' ' : cellValue;
      tabObject[string].push(cellValue);
    })
  })

  let tabTxt: string = '';
  strings.forEach((string) => {
    const stringNote = getStringName(string);
    tabTxt = tabTxt + `${stringNote} | ` + tabObject[string].join('') + '|\n';
  })

  return tabTxt;
}

export function getTabsFromChordTabArray(chordTabArray: ITab[][]): void {

  let tabTxt: string = '';
  chordTabArray.forEach((chordRow) => {
    tabTxt += getTabsFromChordTabRow(chordRow)+ '\n';
  })

  const blob = new Blob([tabTxt], { type: "text/plain" });
  const filename = 'tab.txt'
  const elem = window.document.createElement('a');
  elem.href = window.URL.createObjectURL(blob);
  elem.download = filename;        
  document.body.appendChild(elem);
  elem.click();        
  document.body.removeChild(elem);
}