import { describe, expect, it } from 'vitest'
import { embedUrl, safeExternalUrl } from './video'
describe('video URL helpers', () => { it('accepts only HTTP(S) URLs', () => { expect(safeExternalUrl('javascript:alert(1)')).toBeNull(); expect(safeExternalUrl('https://example.com/a')).toBe('https://example.com/a') }); it('converts Aparat and YouTube URLs to embeds', () => { expect(embedUrl('https://www.aparat.com/v/abc12')).toContain('/videohash/abc12/'); expect(embedUrl('https://youtu.be/abc12')).toBe('https://www.youtube.com/embed/abc12') }) })
