const test = require("node:test");
const assert = require("node:assert/strict");
const { getEpisodesCached, CACHE_PREFIX } = require("./episodeCacheCore");

const episode = (id) => ({ id: Number(id), name: `Episode ${id}`, episode: `S01E${id}`, characters: [], air_date: "Jan 1, 2000" });
const url = (id) => `https://rickandmortyapi.com/api/episode/${id}`;

test("persists individual episodes and serves them from storage on the next call", async () => {
  const values = new Map();
  const storage = { getItem: async (key) => values.get(key) ?? null, setItem: async (key, value) => values.set(key, value) };
  let networkCalls = 0;
  const fetchEpisode = async (requestUrl) => { networkCalls++; return episode(requestUrl.split("/").pop()); };

  assert.deepEqual(await getEpisodesCached([url(2), url(1), url(2)], { storage, fetchEpisode }), [episode(2), episode(1)]);
  assert.equal(networkCalls, 2);
  assert.deepEqual([...values.keys()].sort(), [`${CACHE_PREFIX}1`, `${CACHE_PREFIX}2`]);
  assert.ok(CACHE_PREFIX.includes("victor"));
  assert.deepEqual(await getEpisodesCached([url(1), url(2)], { storage, fetchEpisode }), [episode(1), episode(2)]);
  assert.equal(networkCalls, 2);
});

test("combines cached episodes 1 and 3 with misses 2 and 4 in input order", async () => {
  const values = new Map([[`${CACHE_PREFIX}1`, JSON.stringify(episode(1))], [`${CACHE_PREFIX}3`, JSON.stringify(episode(3))]]);
  const reads = { hits: 0, misses: 0 };
  const fetched = [];
  const storage = {
    getItem: async (key) => {
      const value = values.get(key) ?? null;
      reads[value === null ? "misses" : "hits"]++;
      return value;
    },
    setItem: async (key, value) => values.set(key, value),
    removeItem: async (key) => values.delete(key),
  };
  const result = await getEpisodesCached([1, 2, 3, 4].map(url), {
    storage,
    fetchEpisode: async (requestUrl) => {
      const id = requestUrl.split("/").pop();
      fetched.push(id);
      return episode(id);
    },
  });

  assert.deepEqual(result, [1, 2, 3, 4].map(episode));
  assert.deepEqual(reads, { hits: 2, misses: 2 });
  assert.deepEqual(fetched.sort(), ["2", "4"]);
});

test("rejects a partially cached list when the API is unavailable for a miss", async () => {
  const values = new Map([[`${CACHE_PREFIX}1`, JSON.stringify(episode(1))]]);
  const reads = { hits: 0, misses: 0 };
  const storage = {
    getItem: async (key) => {
      const value = values.get(key) ?? null;
      reads[value === null ? "misses" : "hits"]++;
      return value;
    },
    setItem: async () => {},
    removeItem: async () => {},
  };
  let networkAttempts = 0;
  await assert.rejects(getEpisodesCached([url(1), url(2)], {
    storage,
    fetchEpisode: async () => { networkAttempts++; throw new Error("API indisponível"); },
  }), /API indisponível/);

  assert.deepEqual(reads, { hits: 1, misses: 1 });
  assert.equal(networkAttempts, 1);
});

test("removes corrupt or incompatible cache entries before fetching", async () => {
  const removed = [];
  const storage = {
    getItem: async (key) => key.endsWith(":1") ? "not-json" : JSON.stringify(episode(99)),
    removeItem: async (key) => { removed.push(key); if (key.endsWith(":2")) throw new Error("remove failed"); },
    setItem: async () => { throw new Error("write failed"); },
  };
  let calls = 0;
  const result = await getEpisodesCached([url(1), url(2)], { storage, fetchEpisode: async (requestUrl) => { calls++; return episode(requestUrl.split("/").pop()); } });
  assert.deepEqual(result, [episode(1), episode(2)]);
  assert.equal(calls, 2);
  assert.deepEqual(removed.sort(), [`${CACHE_PREFIX}1`, `${CACHE_PREFIX}2`]);
});

test("tolerates storage read and write failures", async () => {
  const storage = { getItem: async () => { throw new Error("read failed"); }, removeItem: async () => {}, setItem: async () => { throw new Error("write failed"); } };
  const result = await getEpisodesCached([url(1)], { storage, fetchEpisode: async () => episode(1) });
  assert.deepEqual(result, [episode(1)]);
});

test("rejects invalid network results and malformed episode URLs", async () => {
  let calls = 0;
  await assert.rejects(getEpisodesCached(["https://example.com/api/episode/1", url(2)], {
    storage: { getItem: async () => null, setItem: async () => {} },
    fetchEpisode: async () => { calls++; return episode(3); },
  }), /episódio inválido/);
  assert.equal(calls, 1);
  assert.deepEqual(await getEpisodesCached(["https://example.com/api/episode/1"], {
    storage: { getItem: async () => null, setItem: async () => {} }, fetchEpisode: async () => assert.fail("URL inválida consultou a rede"),
  }), []);
});

test("respects bounded concurrency and propagates cancellation", async () => {
  let active = 0;
  let peak = 0;
  const storage = { getItem: async () => null, setItem: async () => {} };
  await getEpisodesCached([1, 2, 3, 4, 5, 6].map(url), {
    storage,
    concurrency: 2,
    fetchEpisode: async (requestUrl) => {
      active++;
      peak = Math.max(peak, active);
      await new Promise((resolve) => setTimeout(resolve, 3));
      active--;
      return episode(requestUrl.split("/").pop());
    },
  });
  assert.equal(peak, 2);

  const controller = new AbortController();
  await assert.rejects(getEpisodesCached([url(1)], {
    storage: { getItem: async () => null, setItem: async () => {} }, signal: controller.signal,
    fetchEpisode: async () => { controller.abort(); return episode(1); },
  }), { name: "AbortError" });
});
