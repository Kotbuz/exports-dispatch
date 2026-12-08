import type { Match } from "../types/tournament";
import { ScoreBoard } from "./ScoreBoard";

interface MatchCardProps {
    match: Match;
}

export function MatchCard({ match }: MatchCardProps) {
    return (
        <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            margin: '12px 0'
        }}>
            <span>{match.discipline}</span>
            <span>{match.stage}</span>
            <ScoreBoard teamA={match.teamA} teamB={match.teamB} scoreA={match.scoreA} scoreB={match.scoreB} />
            <span>{match.startTime}</span>
        </div>
    )
}