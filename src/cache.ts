class CacheClass {

    private cache = new Map<string, any>()

    get(key: string){
        const el = this.cache.get(key)

        if(!el) return null

        if(el.expiresAt < Date.now()) {
            this.cache.delete(key)
            return null
        }

        return el.value
    }

    set(key: string, value: any, ttl: number){

        this.cache.set(key, {
            value: value,
            expiresAt: Date.now() + ttl
        })
    }
}