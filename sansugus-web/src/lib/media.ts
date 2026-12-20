import { SUPABASE_URL } from './supabaseConfig'

/**
 * Imágenes subidas desde el panel (Supabase Storage) servidas desde el propio dominio
 * de la web: netlify.toml reenvía /media/* al bucket público «sansugus». Así cargan
 * igual que las de /resources aunque el navegador o un bloqueador del móvil corte las
 * imágenes de otros dominios (pasaba en el iPhone de un jugador: veía la camiseta
 * genérica en lugar de la subida). En desarrollo no hay reenvío y se usa la URL original.
 */
const STORAGE_PREFIX = `${SUPABASE_URL}/storage/v1/object/public/sansugus/`

export function mediaUrl<T extends string | null | undefined>(url: T): T | string {
    if (!import.meta.env.PROD || !url || !url.startsWith(STORAGE_PREFIX)) return url
    return `/media/${url.slice(STORAGE_PREFIX.length)}`
}
