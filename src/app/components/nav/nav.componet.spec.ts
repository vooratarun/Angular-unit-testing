import { describe, expect, it } from 'vitest'
import { routes } from '../../app.routes'

// Verifies router configuration and navigation behavior for NavComponent.
describe('NavComponent', () => {

  // Ensures the routes configuration includes the expected targets.
  it('Should have 2 configured routes', () => {
    expect(routes.length).toBe(2)
  })

  // Verifies the home route is mapped to the correct path.
  it('Should have default route of home as empty path', () => {
    const homeRoute = routes.find(r => r.path === '')
    expect(homeRoute).toBeDefined()
  })

  // Verifies the about route is mapped to the correct path.
  it('Should have an about route at /about', () => {
    const aboutRoute = routes.find(r => r.path === 'about')
    expect(aboutRoute).toBeDefined()
  })
})
