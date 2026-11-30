import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import assert from 'node:assert/strict';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const memory = new Map();
  globalThis.localStorage = { getItem: k => memory.get(k) ?? null, setItem: (k, v) => memory.set(k, String(v)), removeItem: k => memory.delete(k) };
  const storage = await server.ssrLoadModule('/src/utils/storage.ts');
  const profiles = storage.DEFAULT_PLAYER_PROFILES.map((p, i) => ({ ...p, name: `Pemain ${i}`, avatarImage: `photo-${i}` }));
  storage.savePlayerProfiles(profiles);
  assert.equal(storage.loadSavedProfiles()[0].avatarImage, 'photo-0');
  storage.resetCumulativeScores(profiles);
  assert.equal(storage.loadSavedProfiles()[0].avatarImage, 'photo-0');
  storage.resetAllProfilesToDefault();
  assert.ok(storage.loadSavedProfiles().every(p => !p.avatarImage));
  assert.ok(![...memory.values()].some(value => value.includes('photo-0')));
  const { DEFAULT_WORD_PAIRS, CATEGORIES } = await server.ssrLoadModule('/src/data/wordPairs.ts');
  const ids = new Set();
  const pairs = new Set();
  for (const pair of DEFAULT_WORD_PAIRS) {
    assert.ok(!ids.has(pair.id), `Duplicate ID: ${pair.id}`);
    ids.add(pair.id);
    assert.ok(CATEGORIES.includes(pair.category));
    assert.ok(pair.wordA.trim() && pair.wordB.trim());
    assert.notEqual(pair.wordA.toLowerCase(), pair.wordB.toLowerCase());
    const key = [pair.wordA.toLowerCase(), pair.wordB.toLowerCase()].sort().join('|');
    assert.ok(!pairs.has(key), `Duplicate pair: ${key}`);
    pairs.add(key);
    assert.ok(pair.hint?.trim());
  }
  console.log(`PASS: ${DEFAULT_WORD_PAIRS.length} word pairs; unique IDs, distinct words, no duplicate pairs, valid categories`);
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
  for (let cycle = 0; cycle < 10; cycle++) {
    const order = [...state.revealOrderIds];
    for (let i = 0; i < order.length; i++) {
      const person = rawPlayers.find(p => p.id === order[i]);
      state = gameReducer(state, { type: 'CLAIM_CARD_AND_NEXT', cardIndex: (i + 1) % order.length, playerName: person.name, playerId: person.id, avatarImage: person.avatarImage, score: 0 });
    }
    assert.equal(state.phase, 'DESCRIPTION');
    for (const person of rawPlayers) assert.equal(state.players.find(p => p.id === person.id)?.avatarImage, person.avatarImage);
    const ranking = render(state.players.map(p => ({ id: p.id, name: p.name, avatarImage: p.avatarImage, score: p.score })));
    for (const person of rawPlayers) assert.ok(ranking.includes(person.avatarImage));
    state = gameReducer({ ...state, phase: 'GAME_OVER' }, { type: 'REPLAY_GAME' });
  }
  console.log('PASS: scoreboard empty state, ordering, ties, avatar, statistics; claim identities, photos and replay order');
} finally { await server.close(); }

