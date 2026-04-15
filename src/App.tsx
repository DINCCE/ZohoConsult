import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { BusquedaPage } from '@/pages/BusquedaPage'
import { PersonaPage } from '@/pages/PersonaPage'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<BusquedaPage />} />
          <Route path="/personas/:id" element={<PersonaPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
