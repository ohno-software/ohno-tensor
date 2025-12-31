import { useState, useEffect } from 'react'
import './App.css'
import CategorySelector from './components/CategorySelector'
import Game from './components/Game'
import About from './components/About'
import type { CategoryManifestItem } from './types'

function App() {
  const [categories, setCategories] = useState<(CategoryManifestItem | string)[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [showAbout, setShowAbout] = useState(false)

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/categories.json?v=${new Date().getTime()}`)
      .then(res => res.json())
      .then(data => setCategories(data))
  }, [])

  return (
    <div className="app-container">
      <header>
        <h1>ohno-tensor</h1>
        <p className="subtitle">Human Completion Engine</p>
        <p className="powered-by">powered by real intelligence</p>
      </header>

      <main>
        {showAbout ? (
          <About onBack={() => setShowAbout(false)} />
        ) : !selectedCategory ? (
          <CategorySelector 
            categories={categories} 
            onSelect={(cat) => setSelectedCategory(cat)} 
          />
        ) : (
          <Game 
            categoryFile={selectedCategory} 
            onBack={() => setSelectedCategory(null)} 
          />
        )}
      </main>

      <footer>
        <p>&copy; 2025 ohno-tensor | <button className="link-button" onClick={() => setShowAbout(true)}>About this game</button></p>
      </footer>
    </div>
  )
}

export default App
