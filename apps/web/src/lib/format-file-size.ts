import { BYTES_PER_KB, BYTES_PER_MB } from './format-file-size.constants'

export function formatFileSize(bytes: number) {
  return bytes >= BYTES_PER_MB
    ? `${(bytes / BYTES_PER_MB).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / BYTES_PER_KB))} KB`
}
