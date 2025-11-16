import { useState } from 'react'
import './App.css'
import { FizzBuzzFibonacci } from './FizzBuzzFibonacci'

function App() {
  // FizzBuzz inputs
  const [divisor1, setDivisor1] = useState<string>('3')
  const [divisor2, setDivisor2] = useState<string>('5')
  const [phrase1, setPhrase1] = useState<string>('fizz')
  const [phrase2, setPhrase2] = useState<string>('buzz')

  // Fibonacci inputs
  const [x, setX] = useState<string>('6')
  const [y, setY] = useState<string>('1')
  const [z, setZ] = useState<string>('2')

  // Output
  const [sequence, setSequence] = useState<(string | number)[]>([])
  const [error, setError] = useState<string>('')

  const handleGenerate = () => {
    try {
      setError('')
      
      // Parse inputs with defaults
      const xValue = parseInt(x) || 6
      const yValue = parseInt(y) || 1
      const zValue = parseInt(z) || 2
      const div1 = parseInt(divisor1) || 3
      const div2 = parseInt(divisor2) || 5
      const p1 = phrase1 || 'fizz'
      const p2 = phrase2 || 'buzz'

      // Create instance and generate sequence
      const combo = new FizzBuzzFibonacci(xValue, yValue, zValue, div1, div2, p1, p2)
      const result = combo.generateSequence()
      setSequence(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setSequence([])
    }
  }

  return (
    <div className="app-container">
      <h1>FizzBuzz Fibonacci Combo</h1>
      
      <div className="input-section">
        <div className="input-group">
          <h2>FizzBuzz Configuration</h2>
          <div className="input-row">
            <label>
              Divisor 1 (Fizz):
              <input
                type="number"
                value={divisor1}
                onChange={(e) => setDivisor1(e.target.value)}
                placeholder="3"
              />
            </label>
            <label>
              Phrase 1:
              <input
                type="text"
                value={phrase1}
                onChange={(e) => setPhrase1(e.target.value)}
                placeholder="fizz"
              />
            </label>
          </div>
          <div className="input-row">
            <label>
              Divisor 2 (Buzz):
              <input
                type="number"
                value={divisor2}
                onChange={(e) => setDivisor2(e.target.value)}
                placeholder="5"
              />
            </label>
            <label>
              Phrase 2:
              <input
                type="text"
                value={phrase2}
                onChange={(e) => setPhrase2(e.target.value)}
                placeholder="buzz"
              />
            </label>
          </div>
        </div>

        <div className="input-group">
          <h2>Fibonacci Configuration</h2>
          <div className="input-row">
            <label>
              x:
              <input
                type="number"
                value={x}
                onChange={(e) => setX(e.target.value)}
                placeholder="6"
              />
            </label>
            <label>
              y:
              <input
                type="number"
                value={y}
                onChange={(e) => setY(e.target.value)}
                placeholder="1"
              />
            </label>
            <label>
              z:
              <input
                type="number"
                value={z}
                onChange={(e) => setZ(e.target.value)}
                placeholder="2"
              />
            </label>
          </div>
        </div>

        <button className="generate-button" onClick={handleGenerate}>
          Generate Sequence
        </button>
      </div>

      {error && (
        <div className="error-message">
          Error: {error}
        </div>
      )}

      {sequence.length > 0 && (
        <div className="output-section">
          <h2>Generated Sequence</h2>
          <div className="sequence-display">
            {sequence.join(', ')}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
