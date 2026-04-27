import { useState } from 'react'
import { AppContext } from './app-context'

export function AppProvider({ children }) {
  const [modsCount, setModsCount] = useState(0)
  const [mapsCount, setMapsCount] = useState(0)

  return (
    <AppContext.Provider value={{ modsCount, setModsCount, mapsCount, setMapsCount }}>
      {children}
    </AppContext.Provider>
  )
}
