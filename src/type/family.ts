import display from './Display.json'
import studio from './Studio.json'
const displayZip = '/fonts/LuzirDisplay.zip'
const studioZip = '/fonts/LuzirStudio.zip'
const displayFont = '/fonts/LuzirDisplay-Regular.woff2'
const studioFont = '/fonts/LuzirStudio-Regular.woff2'
const bodoniLicense = '/fonts/Bodoni-OFL.txt'
const outfitLicense = '/fonts/Outfit-OFL.txt'

export function family(url: URL) {
  const serif = url.pathname.includes('display')
  return {
    serif,
    name: serif ? 'Luzir Display' : 'Luzir Studio',
    font: serif ? displayFont : studioFont,
    download: serif ? displayZip : studioZip,
    license: serif ? bodoniLicense : outfitLicense,
    catalog: serif ? display : studio,
    initial: serif ? 'R' : 'O',
  }
}
