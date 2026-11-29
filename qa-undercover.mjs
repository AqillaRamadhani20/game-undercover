import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import assert from 'node:assert/strict';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const { Leaderboard } = await server.ssrLoadModule('/src/components/common/Leaderboard.tsx');
  const render = players => renderToStaticMarkup(React.createElement(Leaderboard, { players }));
  const empty = render([{ id: 'a', name: 'Ayu', score: 0, games: 0 }, { id: 'b', name: 'Bima', score: 0, games: 0 }]);
  assert.match(empty, /Belum ada skor/);
  assert.doesNotMatch(empty, /ranking-row--1/);
  const ranked = render([{ id: 'a', name: 'Ayu', avatarImage: 'data:image/png;base64,abc', score: 2, games: 2, wins: 1 }, { id: 'b', name: 'Bima', score: 8, games: 2, wins: 1 }, { id: 'c', name: 'Cici', score: 8, games: 2, wins: 1 }]);
  assert.ok(ranked.indexOf('Bima') < ranked.indexOf('Ayu'));
  assert.match(ranked, /data:image\/png;base64,abc/);
  assert.equal((ranked.match(/Peringkat 1/g) || []).length, 2);
  assert.match(ranked, /2 permainan/);
  const { gameReducer, INITIAL_STATE, INITIAL_CONFIG } = await server.ssrLoadModule('/src/engine/gameReducer.ts');
  const config = { ...INITIAL_CONFIG, playerCount: 3, undercoverCount: 1, mrWhiteCount: 0 };
  const rawPlayers = ['Ayu','Bima','Cici'].map((name,i) => ({ id:`id-${i}`, name, avatar:'', avatarImage:`photo-${i}`, score: 0 }));
  let state = gameReducer(INITIAL_STATE, { type:'START_GAME', config, rawPlayers });
  for (let i=0; i<3; i++) { const person=rawPlayers[i]; state=gameReducer(state,{ type:'CLAIM_CARD_AND_NEXT', cardIndex:2-i, playerName:person.name, avatarImage:person.avatarImage, playerId:person.id, score:0 }); }
  assert.equal(state.phase, 'DESCRIPTION');
  for (const person of rawPlayers) assert.equal(state.players.find(p => p.id === person.id)?.avatarImage,person.avatarImage);
  state=gameReducer({...state, phase:'GAME_OVER'}, {type:'REPLAY_GAME'});
  assert.equal(new Set(state.revealOrderIds).size,3);
  for (const id of state.revealOrderIds) assert.ok(rawPlayers.some(p => p.id === id));
  console.log('PASS: scoreboard empty state, ordering, ties, avatar, statistics; claim identities, photos and replay order');
} finally { await server.close(); }
