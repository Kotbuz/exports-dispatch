import { useDispatchContext } from "../context/DispatchContext";
import type { Match } from "../types/tournament";
import { MatchCard } from "./MatchCard";




interface MatchListProps {
    matches: Match[];
    onIncrementScore: (matchId: string, team: 'A' | 'B') => void;
}
export function MatchList({ matches, onIncrementScore }: MatchListProps) {
    const { discipline, stage } = useDispatchContext();
    const filteredMatches = matches.filter((m) => {
        const matchesDiscipline = discipline === 'All' || m.discipline === discipline;
        const matchesStage = stage === 'All' || m.stage === stage;
        return matchesDiscipline && matchesStage
    });
    if (filteredMatches.length === 0) {
        return <p>Матчи не найдены</p>
    }
    return (
        <div>
            {filteredMatches.map((match) => (
                <MatchCard key={match.id} match={match} onIncrementScore={onIncrementScore} />
            ))}
        </div>
    )
}