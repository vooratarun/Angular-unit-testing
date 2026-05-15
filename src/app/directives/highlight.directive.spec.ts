import { ElementRef } from '@angular/core'
import { beforeEach, describe, expect, it } from 'vitest'
import { HighlightDirective } from './highlight.directive'

// Verifies default and hover-driven style changes applied by HighlightDirective.
describe('HighlightDirective', () => {
  let directive: HighlightDirective
  let divElement: HTMLElement

  // Creates a real DOM element and injects it via ElementRef before each test.
  beforeEach(() => {
    divElement = document.createElement('div')
    directive = new HighlightDirective(new ElementRef(divElement))
  })

  // Confirms directive sets the initial background color configuration.
  it('should have red bg color', () => {
    expect(directive.bgColor).toBe('red')
  })

  // Confirms mouseenter handler increases font size.
  it('should increase font size when mouseenter', () => {
    directive.changeFontSize()
    expect(divElement.style.fontSize).toBe('30px')
  })

  // Confirms mouseleave handler resets font size to the default value.
  it('should reset font size when mouseleave', () => {
    directive.changeFontSize()
    directive.resetFontSize()
    expect(divElement.style.fontSize).toBe('20px')
  })
})
