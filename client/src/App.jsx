import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/Layout'
import Dashboard from '@/pages/Dashboard'
import Mods from '@/pages/Mods'
import Maps from '@/pages/Maps'
import DownloadPage from '@/pages/Download'
import Config from '@/pages/Config'
import Logs from '@/pages/Logs'
import SystemInfo from '@/pages/SystemInfo'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="mods" element={<Mods />} />
        <Route path="maps" element={<Maps />} />
        <Route path="download" element={<DownloadPage />} />
        <Route path="config" element={<Config />} />
        <Route path="logs" element={<Logs />} />
        <Route path="system" element={<SystemInfo />} />
      </Route>
    </Routes>
  )
}

export default App
