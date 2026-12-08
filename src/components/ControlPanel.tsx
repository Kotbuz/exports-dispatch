import { useDispatchContext } from "../context/DispatchContext";
import type { Discipline, Stage, ViewMode } from "../types/tournament";
const DISCIPLINES: Discipline[] = ['All', 'CS2', 'Dota 2', 'Valorant'];
const STAGES: Stage[] = ['All', 'Группа А', 'Плэй-Офф']


export function ControlPanel() {
    const { discipline, setDiscipline, stage, setStage, viewMode, setViewMode } = useDispatchContext();

    return (<section style={{
        display: 'flex', gap: '16px', padding: '16px', background: '#ede2f0ff', borderRadius: '10px',
        marginBottom: '20px'
    }}>
        <div>
            <label>Дисциплина</label>
            <select value={discipline} onChange={(e) => setDiscipline(e.target.value as Discipline)}>
                {DISCIPLINES.map((d) => (
                    <option key={d} value={d}>
                        {d}
                    </option>
                ))}
            </select>
        </div>
        <div>
            <label>Этап турнира</label>
            <select value={stage} onChange={(e) => setStage(e.target.value as Stage)}>
                {STAGES.map((s) => (
                    <option key={s} value={s}>
                        {s}
                    </option>
                ))}
            </select>
        </div>
        <div>
            <label>Режим диспетчерской</label>
            <button onClick={() => setViewMode(viewMode === 'Broadcast' ? 'referee' : 'Broadcast')} style={{
                padding: '6px 12px', borderRadius: '6px', background: viewMode === 'referee' ? '#dc2626' : '#0f172a', color: '#fff'
            }}>{viewMode === 'Broadcast' ? 'Турнирная сетка' : 'Судейский просмотр'}</button>
        </div>
    </section>)
}