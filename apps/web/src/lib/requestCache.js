const entries = new Map();

export function cachedRequest(key, loader, { ttl = 60_000 } = {}) {
  const now = Date.now();
  const current = entries.get(key);

  if (current?.value !== undefined && current.expiresAt > now) {
    return Promise.resolve(current.value);
  }

  if (current?.promise) return current.promise;

  const promise = Promise.resolve()
    .then(loader)
    .then((value) => {
      entries.set(key, { value, expiresAt: Date.now() + ttl });
      return value;
    })
    .catch((error) => {
      entries.delete(key);
      throw error;
    });

  entries.set(key, { ...current, promise });
  return promise;
}

export function invalidateRequestCache(prefix = "") {
  for (const key of entries.keys()) {
    if (!prefix || key.startsWith(prefix)) entries.delete(key);
  }
}
