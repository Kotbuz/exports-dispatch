import type { Match } from "../types/tournament"

export const INITIAL_MATCHES: Match[] = [
    {
        id: 'Navalniy',
        discipline: 'CS2',
        stage: 'Группа А',
        teamA: 'Тонна Стирки',
        teamB: 'Дьявол носит Demix',
        scoreA: 11,
        scoreB: 9,
        startTime: '14:00',
        status: 'LIVE',
        refereeNote: 'Использован таймаут на 18-ой минуте'
    },
    {
        id: 'MKAD',
        discipline: 'Dota 2',
        stage: 'Плэй-Офф',
        teamA: 'Mr.MAKROTA',
        teamB: 'Победимые',
        scoreA: 14,
        scoreB: 1,
        startTime: '18:00',
        status: 'LIVE',
        refereeNote: ''
    }
]