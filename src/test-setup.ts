import '@angular/compiler'
import { getTestBed } from '@angular/core/testing'
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing'

const globalForAngular = globalThis as typeof globalThis & {
  __angular_testbed_initialized__?: boolean
}

if (!globalForAngular.__angular_testbed_initialized__) {
  getTestBed().initTestEnvironment(
	BrowserDynamicTestingModule,
	platformBrowserDynamicTesting(),
  )
  globalForAngular.__angular_testbed_initialized__ = true
}
