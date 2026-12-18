import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PokeAPI } from "../pokeapi.js";
import { PokeCache } from "../pokecache.js";

describe("PokeAPI caching", () => {
  it("reuses cached pages", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ results: [] }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const api = new PokeAPI(300_000);
    await api.fetchLocations();
    await api.fetchLocations();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    api.CloseCache();
  });
});

describe("PokeCache", () => {
  const interval = 1000;
  let cache: PokeCache;

  beforeEach(() => {
    vi.useFakeTimers();
    cache = new PokeCache(interval);
  });

  afterEach(() => {
    cache.stopReapLoop();
    vi.useRealTimers();
  });

  it("returns a previously added entry", () => {
    const entry = { createdAt: Date.now(), val: "Pikachu" };
    cache.add("pokemon", entry);

    expect(cache.get("pokemon")).toEqual(entry);
  });

  it("returns undefined for a missing key", () => {
    expect(cache.get("missing")).toBeUndefined();
  });

  it("overwrites an existing entry with the same key", () => {
    cache.add("pokemon", { createdAt: Date.now(), val: "Pikachu" });
    cache.add("pokemon", { createdAt: Date.now(), val: "Charmander" });

    expect(cache.get("pokemon")?.val).toBe("Charmander");
  });

  it("retains entries before expiration", () => {
    cache.add("pokemon", { createdAt: Date.now(), val: "Pikachu" });

    vi.advanceTimersByTime(interval / 2);

    expect(cache.get("pokemon")?.val).toBe("Pikachu");
  });

  it("retains entries exactly at the expiration interval", () => {
    cache.add("pokemon", { createdAt: Date.now(), val: "Pikachu" });

    vi.advanceTimersByTime(interval);

    expect(cache.get("pokemon")).toBeDefined();
  });

  it("removes expired entries during the reap loop", () => {
    cache.add("pokemon", { createdAt: Date.now(), val: "Pikachu" });

    vi.advanceTimersByTime(2 * interval);

    expect(cache.get("pokemon")).toBeUndefined();
  });

  it("removes expired entries while retaining newer ones", () => {
    cache.add("first", { createdAt: Date.now(), val: "Pikachu" });
    vi.advanceTimersByTime(1.5 * interval);
    cache.add("second", { createdAt: Date.now(), val: "Charmander" });

    vi.advanceTimersByTime(interval / 2);

    expect(cache.get("first")).toBeUndefined();
    expect(cache.get("second")?.val).toBe("Charmander");
  });

  it("stops removing entries after stopReapLoop is called", () => {
    cache.add("pokemon", { createdAt: Date.now(), val: "Pikachu" });
    cache.stopReapLoop();

    vi.advanceTimersByTime(5 * interval);

    expect(cache.get("pokemon")?.val).toBe("Pikachu");
  });

  it("supports storing complex objects", () => {
    const pokemon = { name: "Pikachu", id: 25, types: ["electric"] };
    cache.add("pokemon", { createdAt: Date.now(), val: pokemon });

    expect(cache.get("pokemon")?.val).toEqual(pokemon);
  });
});
