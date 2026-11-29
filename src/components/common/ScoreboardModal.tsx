import React from 'react';
import { Modal } from './Modal';
import { Leaderboard } from './Leaderboard';
import type { PlayerProfile } from '../../types/game';
import { soundEffects } from '../../utils/audio';

interface ScoreboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  profiles: PlayerProfile[];
  onResetScores?: () => void;
}

export const ScoreboardModal: React.FC<ScoreboardModalProps> = ({ isOpen, onClose, profiles, onResetScores }) => (
  <Modal isOpen={isOpen} onClose={onClose} title="Peringkat pemain" maxWidth="max-w-md">
    <Leaderboard players={profiles.map(p => ({ id: p.id, name: p.name, avatarImage: p.avatarImage, score: p.totalScore, games: p.totalGames, wins: p.totalWins }))} onReset={onResetScores ? () => {
      if (window.confirm('Yakin ingin mereset seluruh akumulasi skor pemain?')) { soundEffects.playClick(); onResetScores(); }
    } : undefined} />
  </Modal>
);
