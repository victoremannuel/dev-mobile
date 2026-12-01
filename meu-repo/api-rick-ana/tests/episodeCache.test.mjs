import assert from "node:assert/strict";
import test from "node:test";
import { createEpisodeLoader, EPISODE_CACHE_PREFIX } from "../src/services/episodeCache.mjs";

const url = (id) => `https://rickandmortyapi.com/api/episode/${id}`;
const episode = (id) => ({ id, name: `Episode ${id}`, air_date: "January 1, 2000", episode: `S01E${String(id).padStart(2, "0")}`, characters: [] });

function memoryStorage(seed = {}) {
  const values = new Map(Object.entries(seed));
  return {
    values,
    async getItem(key) { return values.get(key) ?? null; },
    async setItem(key, value) { values.set(key, value); },
  };
}

test("reuses values in the storage adapter on a later loader call", async () => {
  const storage = memoryStorage();
  let requests = 0;
  const load = createEpisodeLoader({ storage, fetchEpisode: async (id) => { requests += 1; return episode(id); } });
  assert.deepEqual(await load([url(1)]), [episode(1)]);
  assert.equal(storage.values.get(`${EPISODE_CACHE_PREFIX}1`), JSON.stringify(episode(1)));
  assert.deepEqual(await load([url(1)]), [episode(1)]);
  assert.equal(requests, 1);
});

test("loads only missing IDs from a partial cache and keeps request order", async () => {
  const storage = memoryStorage({
    [`${EPISODE_CACHE_PREFIX}1`]: JSON.stringify(episode(1)),
    [`${EPISODE_CACHE_PREFIX}3`]: JSON.stringify(episode(3)),
  });
  const calls = [];
  const load = createEpisodeLoader({ storage, fetchEpisode: async (id) => { calls.push(id); return episode(id); } });
  assert.deepEqual(await load([url(1), url(2), url(3), url(4)]), [episode(1), episode(2), episode(3), episode(4)]);
  assert.deepEqual(calls.sort((a, b) => a - b), [2, 4]);
});

test("serves a cache hit during API outage and propagates the outage on a miss", async () => {
  const storage = memoryStorage({ [`${EPISODE_CACHE_PREFIX}1`]: JSON.stringify(episode(1)) });
  let requests = 0;
  const load = createEpisodeLoader({
    storage,
    fetchEpisode: async () => { requests += 1; throw new Error("API indisponível"); },
  });
  assert.deepEqual(await load([url(1)]), [episode(1)]);
  assert.equal(requests, 0);
  await assert.rejects(load([url(2)]), /API indisponível/);
  assert.equal(requests, 1);
});

test("preserves input order and removes duplicate and invalid URLs", async () => {
  const calls = [];
  const load = createEpisodeLoader({ storage: memoryStorage(), concurrency: 2, fetchEpisode: async (id) => { calls.push(id); return episode(id); } });
  assert.deepEqual(await load([url(3), url(1), url(3), "https://example.com/episode/9"]), [episode(3), episode(1)]);
  assert.deepEqual(calls.sort(), [1, 3]);
});

test("limits concurrent episode requests", async () => {
  let active = 0;
  let peak = 0;
  const load = createEpisodeLoader({
    storage: memoryStorage(), concurrency: 2,
    fetchEpisode: async (id) => {
      active += 1;
      peak = Math.max(peak, active);
      await new Promise((resolve) => setTimeout(resolve, 5));
      active -= 1;
      return episode(id);
    },
  });
  await load([1, 2, 3, 4, 5].map(url));
  assert.equal(peak, 2);
});

test("ignores malformed cached values and storage read or write failures", async () => {
  const removed = [];
  const storage = {
    async getItem(key) {
      if (key.endsWith(":1")) {
        const malformed = { ...episode(1) };
        delete malformed.characters;
        return JSON.stringify(malformed);
      }
      throw new Error("storage unavailable");
    },
    async removeItem(key) { removed.push(key); },
    async setItem() { throw new Error("storage unavailable"); },
  };
  const calls = [];
  const load = createEpisodeLoader({ storage, fetchEpisode: async (id) => { calls.push(id); return episode(id); } });
  assert.deepEqual(await load([url(1), url(2)]), [episode(1), episode(2)]);
  assert.deepEqual(calls.sort(), [1, 2]);
  assert.deepEqual(removed, [`${EPISODE_CACHE_PREFIX}1`]);
});

test("removes corrupt JSON when supported and tolerates adapters without removeItem", async () => {
  let stored = "{invalid json";
  const storage = {
    async getItem() { return stored; },
    async removeItem() { stored = null; },
    async setItem(_key, value) { stored = value; },
  };
  const load = createEpisodeLoader({ storage, fetchEpisode: async (id) => episode(id) });
  assert.deepEqual(await load([url(1)]), [episode(1)]);
  assert.equal(stored, JSON.stringify(episode(1)));

  const noRemove = createEpisodeLoader({
    storage: { getItem: async () => "{invalid json", setItem: async () => {} },
    fetchEpisode: async (id) => episode(id),
  });
  assert.deepEqual(await noRemove([url(1)]), [episode(1)]);
});

test("propagates abort without requesting an episode", async () => {
  const controller = new AbortController();
  controller.abort();
  const load = createEpisodeLoader({ storage: memoryStorage(), fetchEpisode: async () => assert.fail("must not fetch") });
  await assert.rejects(load([url(1)], controller.signal), { name: "AbortError" });
});

test("rejects an API payload whose episode ID does not match the requested endpoint", async () => {
  const load = createEpisodeLoader({ storage: memoryStorage(), fetchEpisode: async () => episode(2) });
  await assert.rejects(load([url(1)]), /episódio inválido/);
});
