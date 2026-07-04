import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SidebarLayout from './components/SidebarLayout'
import Vocabulary from './pages/Vocabulary'
import Speaking from './pages/Speaking'
import Listening from './pages/Listening'
import Grammar from './pages/Grammar'
import IPA from './pages/IPA'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SidebarLayout />}>
          <Route index element={<Vocabulary />} />
          <Route path="speaking" element={<Speaking />} />
          <Route path="listening" element={<Listening />} />
          <Route path="grammar" element={<Grammar />} />
          <Route path="ipa" element={<IPA />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
