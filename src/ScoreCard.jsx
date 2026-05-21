export default function ScoreCard({gameDetails}) {
  return (
    <div>
      <div>
        {gameDetails.strHomeTeam} {gameDetails.intHomeScore} - {gameDetails.strAwayTeam} {gameDetails.intAwayScore}
      </div>
    </div>
  )
}