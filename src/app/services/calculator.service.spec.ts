import { beforeEach, describe, expect, it, vi } from 'vitest'
import { CalculatorService } from './calculator.service'
import { LoggerService } from './logger.service'

// Test suite for CalculatorService
describe('CalculatorService', () => {
  // Declare a mock logger object for LoggerService.log method
  let logger: Pick<LoggerService, 'log'>
  let calService: CalculatorService

  // Runs before each test case to set up a fresh testing environment
  beforeEach(() => {
    logger = {
      log: vi.fn(),
    }

    // Create the service with mocked LoggerService dependency
    calService = new CalculatorService(logger as LoggerService)
  })

  // Test case: verifies that the add method returns the correct sum
  // and that the logger is called exactly once
  it('should add 2 nos', () => {
    const res = calService.add(1, 2)
    expect(res).toBe(3)
    expect(logger.log).toHaveBeenCalledTimes(1)
    expect(logger.log).toHaveBeenCalledWith('Adding 1 and 2')
  })

  // Test case: verifies that the multiply method returns the correct product
  // and that the logger is called exactly once
  it('should multiply 2 nos', () => {
    const res = calService.multiply(3, 2)
    expect(res).toBe(6)
    expect(logger.log).toHaveBeenCalledTimes(1)
    expect(logger.log).toHaveBeenCalledWith('multiplying 3 and 2')
  })
})
