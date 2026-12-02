import { BrowserRouter } from 'react-router-dom'

import { LanguageProvider } from './i18n'
import Rotas from './routes'
import { GlobalCss } from './styles'

function App() {
  return (
    <LanguageProvider>
    <BrowserRouter>
      <GlobalCss />
      <Rotas />
    </BrowserRouter>
    </LanguageProvider>
  )
}

export default App