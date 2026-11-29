import React from 'react';
import { Award, RotateCcw, ShieldCheck, Trophy } from 'lucide-react';

export interface RankingPlayer {
  id: string;
  name: string;
  avatarImage?: string;
  score: number;
  games?: number;
  wins?: number;
  detail?: string;
  delta?: number;
}

interface LeaderboardProps {
  players: RankingPlayer[];
  onReset?: () => void;
  caption?: string;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ players, onReset, caption = 'Skor terkumpul dari permainan bersama' }) => {
  const ranked = [...players].sort((a, b) => b.score - a.score || (b.wins ?? 0) - (a.wins ?? 0));
  const hasResults = ranked.some(p => p.score !== 0 || (p.games ?? 0) > 0 || (p.delta ?? 0) > 0);
  return (
    <section className="ranking-board" aria-label="Papan peringkat pemain">
      <div className="ranking-intro">
        <div className="ranking-intro-icon"><Trophy size={23} aria-hidden="true" /></div>
        <div className="min-w-0"><p className="ranking-eyebrow">UNDERCOVER · HALL OF FAME</p><h3>Papan Peringkat</h3><p>{caption}</p></div>
        <ShieldCheck className="ranking-watermark" aria-hidden="true" />
      </div>
      <div className="ranking-meta"><span>{ranked.length} PEMAIN</span><span>URUT BERDASARKAN SKOR</span></div>
      {!hasResults && <div className="ranking-empty-note">Belum ada skor. Selesaikan permainan pertama untuk membuka peringkat.</div>}
      {ranked.length === 0 ? <div className="ranking-empty-note">Belum ada pemain yang terdaftar.</div> : (
        <ol className="ranking-list">
          {ranked.map((p, index) => {
            const previous = ranked[index - 1];
            const tied = previous && previous.score === p.score && (previous.wins ?? 0) === (p.wins ?? 0);
            const rank = tied ? ranked.findIndex(q => q.score === p.score && (q.wins ?? 0) === (p.wins ?? 0)) + 1 : index + 1;
            const name = p.name.trim() || `Pemain ${index + 1}`;
            return <li key={p.id} className={`ranking-row ${hasResults && rank <= 3 ? `ranking-row--${rank}` : ''}`}>
              <div className="ranking-number" aria-label={`Peringkat ${rank}`}>{hasResults ? String(rank).padStart(2, '0') : '—'}</div>
              <div className="ranking-avatar">{p.avatarImage ? <img src={p.avatarImage} alt="" onError={e => { e.currentTarget.style.display = 'none'; }} /> : null}<span>{name.charAt(0).toUpperCase()}</span></div>
              <div className="ranking-player"><div className="ranking-name">{name}{hasResults && rank === 1 && <Award size={15} aria-label="Peringkat pertama" />}</div><div className="ranking-detail">{p.detail || (p.games !== undefined ? `${p.games} permainan · ${p.wins ?? 0} menang` : 'Siap bermain')}</div></div>
              <div className="ranking-score"><strong>{p.score}</strong><span>POIN</span>{p.delta !== undefined && p.delta > 0 && <small>+{p.delta} ronde ini</small>}</div>
            </li>;
          })}
        </ol>
      )}
      {onReset && <button type="button" onClick={onReset} className="ranking-reset"><RotateCcw size={15} /> Reset skor</button>}
    </section>
  );
};
