// Task 1: Import your question components and add state-based navigation
// Task 2: Add a nav bar with one button per question

import { useState } from 'react'
import Q1 from '../questions/Q1.jsx'
import Q2 from '../questions/Q2.jsx'
import Q3 from '../questions/Q3.jsx'
import Q4 from '../questions/Q4.jsx'
import Q5 from '../questions/Q5.jsx'

export default function App() {
  // Task 1: remember which question is showing (starts at question 1)
  const [activeQuestion, setActiveQuestion] = useState(1)

  return (
    <div className="app">
      <h1>React Native Reflection</h1>
      {/* TODO Task 2: nav bar with five buttons goes here */}

      {/* Task 1: show the component that matches the active question */}
      {activeQuestion === 1 && <Q1 />}
      {activeQuestion === 2 && <Q2 />}
      {activeQuestion === 3 && <Q3 />}
      {activeQuestion === 4 && <Q4 />}
      {activeQuestion === 5 && <Q5 />}
    </div>
  )
}