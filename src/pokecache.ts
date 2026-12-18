export class PokeCache {
    #cache: Map<string, CacheEntry<unknown>>;
    #interval: number;
    #reapIntervalId: NodeJS.Timeout | undefined

    constructor(interval: number) {
        this.#cache = new Map<string, CacheEntry<unknown>>();
        this.#interval = interval;

        //Start the timer
        this.#reapIntervalId = setInterval(() => { this.#reap() }, this.#interval);
    }

    add<T>(key: string, val: CacheEntry<T>) {
        this.#cache.set(key, val);
    }

    get(key: string): CacheEntry<unknown> | undefined {
        return this.#cache.get(key);
    }

    #reap(): void {
        for (const [key, cancheEntry] of this.#cache) {
            if(Date.now() - cancheEntry.createdAt > this.#interval) {
                this.#cache.delete(key);
            }
        }
    }

    stopReapLoop(): void {
        clearInterval(this.#reapIntervalId);
    }
}

export type CacheEntry<T> = {
    createdAt: number,
    val: T
}