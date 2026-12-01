const CACHE_PREFIX = "rick-morty-victor:episode:v1:";
const MAX_CONCURRENT_REQUESTS = 4;

function episodeIdFromUrl(url) {
  try {
    const parsed = new URL(url);
    if (parsed.origin !== "https://rickandmortyapi.com" || !/^\/api\/episode\/\d+$/.test(parsed.pathname)) return null;
    return parsed.pathname.split("/").pop();
  } catch {
    return null;
  }
}

function isEpisode(value, id) {
  return value && typeof value === "object" && !Array.isArray(value)
    && String(value.id) === id && typeof value.name === "string"
    && typeof value.episode === "string" && typeof value.air_date === "string"
    && Array.isArray(value.characters);
}

function abortIfNeeded(signal) {
  if (signal?.aborted) {
    const error = new Error("A operação foi cancelada.");
    error.name = "AbortError";
    throw error;
  }
}

async function getEpisodesCached(urls, { storage, fetchEpisode, signal, concurrency = MAX_CONCURRENT_REQUESTS }) {
  const ids = [...new Set(urls.map(episodeIdFromUrl).filter(Boolean))];
  const results = new Map();
  let cursor = 0;

  async function loadNext() {
    while (true) {
      abortIfNeeded(signal);
      const index = cursor++;
      if (index >= ids.length) return;
      const id = ids[index];
      const key = `${CACHE_PREFIX}${id}`;
      let episode = null;
      let invalidCacheEntry = false;
      try {
        const raw = await storage.getItem(key);
        if (raw !== null) {
          const cached = JSON.parse(raw);
          if (isEpisode(cached, id)) episode = cached;
          else invalidCacheEntry = true;
        }
      } catch {
        // Falhas e dados inválidos no cache não impedem a consulta à API.
        invalidCacheEntry = true;
      }
      if (invalidCacheEntry) {
        try {
          await storage.removeItem(key);
        } catch {
          // A remoção é best-effort; a consulta à API continua.
        }
      }
      abortIfNeeded(signal);
      if (!episode) {
        episode = await fetchEpisode(`https://rickandmortyapi.com/api/episode/${id}`, signal);
        abortIfNeeded(signal);
        if (!isEpisode(episode, id)) throw new Error("A API retornou um episódio inválido.");
        try {
          await storage.setItem(key, JSON.stringify(episode));
        } catch {
          // O resultado da rede continua disponível mesmo sem persistência.
        }
      }
      results.set(id, episode);
    }
  }

  const workerCount = Math.max(1, Math.min(ids.length, Math.floor(concurrency) || 1));
  await Promise.all(Array.from({ length: workerCount }, () => loadNext()));
  abortIfNeeded(signal);
  return ids.map((id) => results.get(id));
}

module.exports = { getEpisodesCached, episodeIdFromUrl, isEpisode, CACHE_PREFIX, MAX_CONCURRENT_REQUESTS };
