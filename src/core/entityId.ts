import type { MaybeRefOrGetter } from 'vue'

export type EntityId<T extends string | undefined = string> = MaybeRefOrGetter<T>
