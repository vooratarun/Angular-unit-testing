import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { UserComponent } from './user.component'
import * as rxjsAjax from 'rxjs/ajax'
import { of } from 'rxjs'

// Validates async username fetch behavior in UserComponent.
describe('UserComponent', () => {
  let component: UserComponent

  // Creates a fresh component instance before each test.
  beforeEach(() => {
    component = new UserComponent()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  // Verifies showUserName() sets username from the first user in the API response.
  it('should show username after showUserName is called', () => {
    const mockResponse = {
      response: [{ name: 'Leanne Graham' }],
    }
    vi.spyOn(rxjsAjax, 'ajax').mockReturnValue(of(mockResponse) as any)

    component.showUserName()

    expect(component.username).toBe('Leanne Graham')
  })

  // Verifies component starts with empty username before any fetch.
  it('should have empty username initially', () => {
    expect(component.username).toBe('')
  })

  // Verifies username updates when ajax returns a different user.
  it('should update username from ajax response', () => {
    const mockResponse = {
      response: [{ name: 'Ervin Howell' }],
    }
    vi.spyOn(rxjsAjax, 'ajax').mockReturnValue(of(mockResponse) as any)

    component.showUserName()

    expect(component.username).toBe('Ervin Howell')
  })
})
