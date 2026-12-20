import display from '../Display.json'
import studio from '../Studio.json'

const catalog = document.documentElement.classList.contains('display') ? display : studio
export const { path, points: nodes } = catalog
const { 'A–Z': latin, Extended, Figures, Punctuation, Symbols } = catalog.groups
const space = ([char]) => /[\p{Z}\p{Cc}\p{Cf}]/u.test(char)
export const groups = {
  Uppercase: latin.filter(([char]) => /[A-Z]/.test(char)),
  Lowercase: latin.filter(([char]) => /[a-z]/.test(char)),
  Extended, Figures, Punctuation,
  Symbols: Symbols.filter(pair => !space(pair)).map(([char, name]) =>
    [char, ({'\uf8e8':'Alternate registered sign','\uf8e9':'Alternate copyright sign'})[char] ?? name]),
  Spacing: Symbols.filter(space).map(([char,name])=>[char,char==='\r'?'Carriage return':name]),
}
