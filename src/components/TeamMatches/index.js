import {Component} from 'react'
import { withRouter} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

class TeamMatches extends Component {
  state = {
    teamMatchesData: {},
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const formattedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: {
        id: data.latest_match_details.id,
        competingTeam: data.latest_match_details.competing_team,
        competingTeamLogo: data.latest_match_details.competing_team_logo,
        date: data.latest_match_details.date,
        firstInnings: data.latest_match_details.first_innings,
        manOfTheMatch: data.latest_match_details.man_of_the_match,
        matchStatus: data.latest_match_details.match_status,
        result: data.latest_match_details.result,
        secondInnings: data.latest_match_details.second_innings,
        umpires: data.latest_match_details.umpires,
        venue: data.latest_match_details.venue,
      },
      recentMatches: data.recent_matches.map(item => ({
        id: item.id,
        competingTeam: item.competing_team,
        competingTeamLogo: item.competing_team_logo,
        date: item.date,
        firstInnings: item.first_innings,
        manOfTheMatch: item.man_of_the_match,
        matchStatus: item.match_status,
        result: item.result,
        secondInnings: item.second_innings,
        umpires: item.umpires,
        venue: item.venue,
      })),
    }

    this.setState({teamMatchesData: formattedData, isLoading: false})
  }

  handleBackButton = () => {
    const {history} = this.props
    history.push('/')
  }

  getTeamClassName = () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    switch (id) {
      case 'RCB':
        return 'rcb'
      case 'KKR':
        return 'kkr'
      case 'KXP':
        return 'kxp'
      case 'CSK':
        return 'csk'
      case 'RR':
        return 'rr'
      case 'MI':
        return 'mi'
      case 'SH':
        return 'srh'
      case 'DC':
        return 'dc'
      default:
        return ''
    }
  }

  render() {
    const {teamMatchesData, isLoading} = this.state
    const {teamBannerUrl, latestMatchDetails, recentMatches} = teamMatchesData
    const teamClassName = `team-matches-container ${this.getTeamClassName()}`

    return (
      <div className={teamClassName}>
        {isLoading ? (
          <div data-testid="loader" className="loader-container">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <div className="responsive-container">
            <button
              type="button"
              className="back-button"
              onClick={this.handleBackButton}
            >
              Back
            </button>
            <img
              src={teamBannerUrl}
              alt="team banner"
              className="team-banner"
            />
            <h3 className="latest-matches-heading">Latest Matches</h3>
            <LatestMatch latestMatchData={latestMatchDetails} />
            <ul className="recent-matches-list">
              {recentMatches.map(recentMatch => (
                <MatchCard key={recentMatch.id} matchDetails={recentMatch} />
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}

export default withRouter(TeamMatches)
