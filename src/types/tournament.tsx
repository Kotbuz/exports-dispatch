export type Discipline = 'All' | 'CS2' | 'Dota 2' | 'Valorant';

export type Stage = 'All' | 'Группа А' | 'Плэй-Офф';

export type ViewMode = 'Broadcast' | 'referee';

export interface Match {
    id: string;
    discipline: Discipline;
    stage: Stage;
    teamA: string;
    teamB: string;
    scoreA: number;
    scoreB: number;
    startTime: string;
    status: 'LIVE' | 'SCHEDULED' | 'FINISHED';
    refereeNote: string;
}