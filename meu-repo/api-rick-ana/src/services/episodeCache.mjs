export const EPISODE_CACHE_PREFIX = "api-rick-ana:episode:v1:";
const DEFAULT_CONCURRENCY = 5;

function episodeIdFromUrl(url) {
  const match = typeof url === "string" && url.match(/^https:\/\/rickandmortyapi\.com\/api\/episode\/(\d+)\/?$/);
  if (!match) return null;
  const id = Number(match[1]);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function isEpisode(value, id) {
  return value && value.id === id && typeof value.name === "string" &&
    typeof value.air_date === "string" && typeof value.episode === "string" &&
    Array.isArray(value.characters) && value.characters.every((url) => typeof url === "string");
}

function throwIfAborted(signal) {
  if (!signal?.aborted) return;
  const error = new Error("A operação foi cancelada.");
  error.name = "AbortError";
  throw error;
}

export function createEpisodeLoader({ storage, fetchEpisode, concurrency = DEFAULT_CONCURRENCY }) {
  return async function loadEpisodes(urls, signal) {
    const ids = [...new Set(urls.map(episodeIdFromUrl).filter((id) => id !== null))];
    const results = new Array(ids.length);
    let cursor = 0;

    async function loadOne(index) {
      const id = ids[index];
      throwIfAborted(signal);
      let cached = null;
      let raw = null;
      try {
        raw = await storage.getItem(`${EPISODE_CACHE_PREFIX}${id}`);
      } catch (_) {
        // Storage is optional: a read failure falls back to the API.
      }
      if (raw !== null && raw !== undefined) {
        try {
          const parsed = JSON.parse(raw);
          if (isEpisode(parsed, id)) cached = parsed;
        } catch (_) {
          // Invalid JSON is treated like any other invalid cache entry.
        }
        if (!cached) {
          try {
            await storage.removeItem(`${EPISODE_CACHE_PREFIX}${id}`);
          } catch (_) {
            // Not all storage adapters implement removeItem or remain writable.
          }
        }
      }
      throwIfAborted(signal);
      if (cached) {
        results[index] = cached;
        return;
      }

      const episode = await fetchEpisode(id, signal);
      throwIfAborted(signal);
      if (!isEpisode(episode, id)) throw new Error("A API retornou um episódio inválido.");
      results[index] = episode;
      try {
        await storage.setItem(`${EPISODE_CACHE_PREFIX}${id}`, JSON.stringify(episode));
      } catch (_) {
        // Storage is optional: a write failure must not hide a valid response.
      }
    }

    async function worker() {
      while (true) {
        throwIfAborted(signal);
        const index = cursor++;
        if (index >= ids.length) return;
        await loadOne(index);
      }
    }

    await Promise.all(Array.from({ length: Math.min(Math.max(1, concurrency), ids.length) }, worker));
    return results;
  };
}
