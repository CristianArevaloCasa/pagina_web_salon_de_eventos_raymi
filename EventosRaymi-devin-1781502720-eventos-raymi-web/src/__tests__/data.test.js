import { describe, it, expect } from 'vitest'
import {
  CONTACT,
  packages,
  services,
  heroFeatures,
  gallery,
  galleryCategories,
} from '../data'

describe('CONTACT', () => {
  it('exposes the expected contact fields', () => {
    expect(CONTACT).toMatchObject({
      brand: 'SALON DE EVENTOS',
      name: 'RAYMI',
      capacity: '300 personas',
    })
  })

  it('has a phoneRaw made only of digits usable for wa.me links', () => {
    expect(CONTACT.phoneRaw).toMatch(/^\d+$/)
  })

  it('has a well-formed email address', () => {
    expect(CONTACT.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)
  })
})

describe('packages', () => {
  it('contains the three offered packages', () => {
    expect(packages.map((p) => p.name)).toEqual(['BÁSICO', 'PREMIUM', 'VIP'])
  })

  it('marks exactly one package as featured', () => {
    expect(packages.filter((p) => p.featured)).toHaveLength(1)
    expect(packages.find((p) => p.featured).name).toBe('PREMIUM')
  })

  it('gives every package a price, image and non-empty feature list', () => {
    for (const p of packages) {
      expect(p.price).toMatch(/^S\/\s/)
      expect(p.img).toMatch(/^\/images\/.+\.jpg$/)
      expect(Array.isArray(p.features)).toBe(true)
      expect(p.features.length).toBeGreaterThan(0)
    }
  })
})

describe('services', () => {
  it('lists six services each with icon, title and text', () => {
    expect(services).toHaveLength(6)
    for (const s of services) {
      expect(s.icon).toBeTruthy()
      expect(s.title).toBeTruthy()
      expect(s.text).toBeTruthy()
    }
  })
})

describe('heroFeatures', () => {
  it('lists five hero features each with icon, title and text', () => {
    expect(heroFeatures).toHaveLength(5)
    for (const f of heroFeatures) {
      expect(f).toHaveProperty('icon')
      expect(f).toHaveProperty('title')
      expect(f).toHaveProperty('text')
    }
  })
})

describe('gallery', () => {
  it('has twelve unique image sources', () => {
    expect(gallery).toHaveLength(12)
    const srcs = gallery.map((g) => g.src)
    expect(new Set(srcs).size).toBe(srcs.length)
  })

  it('only uses categories that exist in galleryCategories (excluding "Todos")', () => {
    const selectable = galleryCategories.filter((c) => c !== 'Todos')
    for (const g of gallery) {
      expect(selectable).toContain(g.cat)
    }
  })
})

describe('galleryCategories', () => {
  it('starts with "Todos" and has no duplicates', () => {
    expect(galleryCategories[0]).toBe('Todos')
    expect(new Set(galleryCategories).size).toBe(galleryCategories.length)
  })
})
