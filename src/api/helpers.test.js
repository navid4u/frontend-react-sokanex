import { describe, expect, it } from 'vitest'
import { fieldErrors, mediaUrl, toFormData } from './helpers'

describe('API helpers', () => {
  it('builds an absolute media URL and preserves absolute URLs', () => {
    expect(mediaUrl('/media/a.jpg')).toMatch(/^https?:\/\/[^/]+\/media\/a\.jpg$/)
    expect(mediaUrl('https://cdn.example/a.jpg')).toBe('https://cdn.example/a.jpg')
  })
  it('creates multipart data without empty values', () => {
    const data = toFormData({ title: 'نمونه', active: true, empty: '' })
    expect(data.get('title')).toBe('نمونه')
    expect(data.get('active')).toBe('true')
    expect(data.has('empty')).toBe(false)
  })
  it('normalizes backend validation errors by field', () => {
    expect(fieldErrors({ response: { data: { image: ['فرمت فایل معتبر نیست.'] } } })).toEqual({ image: 'فرمت فایل معتبر نیست.' })
  })
})
