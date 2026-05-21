import {useState, useEffect, Fragment} from 'react'
import ScoreCard from './ScoreCard'

function App() {
  const [scores, setScores] = useState([])

  useEffect(() => {
    const date = new Date();
    const formattedDate = date.toLocaleDateString('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
    }).replace(/\//g, '-');

    fetch(`https://www.thesportsdb.com/api/v1/json/3/eventsday.php?d=${formattedDate}&s=Soccer`)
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