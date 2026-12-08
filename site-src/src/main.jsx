import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/inter'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import './styles.css'
import App from './App.jsx'

// SplitText measures lines, so wait for the web fonts (but never more than 1.2 s).
const load = document.fonts
  ? Promise.all([
      document.fonts.load('700 1em "Bricolage Grotesque Variable"'),
      document.fonts.load('400 1em "Inter Variable"'),
      document.fonts.load('italic 400 1em "Instrument Serif"'),
    ]).catch(() => {})
  : Promise.resolve()
const fontsReady = Promise.race([load, new Promise((r) => setTimeout(r, 1200))])
fontsReady.then(() => createRoot(document.getElementById('root')).render(<App />))
