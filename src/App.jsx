import {useState, useEffect, Fragment} from 'react'
import ScoreCard from './ScoreCard'

function App() {
  const [scores, setScores] = useState([])

  useEffect(() => {
    fetch('https://www.thesportsdb.com/api/v1/json/3/eventsday.php?d=2024-02-11&s=Soccer')
      .then(res => res.json())
      .then(data => setScores(data.events))
  }, [])

  const score = scores.map(score => (
    <ScoreCard key={score.idEvent} gameDetails={score} />
  ))

  console.log(scores)

  return (
    <>
      <h1>Matchday</h1>
      {score}
    </>

  )
}

export default App