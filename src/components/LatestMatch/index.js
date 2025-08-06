import './index.css'

const LatestMatch = props => {
  const {latestMatchData} = props
  const {
    competingTeam,
    competingTeamLogo,
    date,
    firstInnings,
    manOfTheMatch,
    result,
    secondInnings,
    umpires,
    venue,
  } = latestMatchData

  return (
    <div className="latest-match-container">
      <div className="latest-match-details">
        <p className="latest-match-team-name">{competingTeam}</p>
        <p className="latest-match-date">{date}</p>
        <p className="latest-match-venue">{venue}</p>
        <p className="latest-match-result">{result}</p>
      </div>
      <div className="latest-match-logo-container">
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="latest-match-logo"
        />
      </div>
      <div className="latest-match-additional-details">
        <h1 className="latest-match-additional-details-heading">
          First Innings
        </h1>
        <p className="latest-match-additional-details-value">{firstInnings}</p>
        <h1 className="latest-match-additional-details-heading">
          Second Innings
        </h1>
        <p className="latest-match-additional-details-value">{secondInnings}</p>
        <h1 className="latest-match-additional-details-heading">
          Man Of The Match
        </h1>
        <p className="latest-match-additional-details-value">{manOfTheMatch}</p>
        <h1 className="latest-match-additional-details-heading">Umpires</h1>
        <p className="latest-match-additional-details-value">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
