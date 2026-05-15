import { CalculatorService } from "./calculator.service"
import { LoggerService } from "./logger.service"
import {TestBed} from '@angular/core/testing'

// Test suite for CalculatorService
describe("CalculatorService",()=>{
    // Declare a spy object for LoggerService to mock its methods
    let logger: jasmine.SpyObj<LoggerService>
    let calService : CalculatorService

    // Runs before each test case to set up a fresh testing environment
    beforeEach(()=>{
        // Create a spy for LoggerService, mocking the 'log' method
        const loggerSpy = jasmine.createSpyObj("LoggerService",["log"])

        // Configure the Angular testing module with the real CalculatorService
        // and the mocked LoggerService spy
        TestBed.configureTestingModule({
            providers:[
                CalculatorService,
                {
                  provide:LoggerService,
                  useValue:loggerSpy
                }
            ]
         })

        // Inject the CalculatorService instance from the testing module
        calService = TestBed.inject(CalculatorService)

        // Inject the mocked LoggerService spy for assertion purposes
        logger = TestBed.inject(LoggerService) as jasmine.SpyObj<LoggerService>
    })

    // Test case: verifies that the add method returns the correct sum
    // and that the logger is called exactly once
    it("should add 2 nos",()=>{
      const res = calService.add(1,2)
      expect(res).toBe(3)
      expect(logger.log).toHaveBeenCalledTimes(1)
    })

    // Test case: verifies that the multiply method returns the correct product
    // and that the logger is called exactly once
    it("should multiply 2 nos",()=>{
        const res = calService.multiply(3,2)
        expect(res).toBe(6)
        expect(logger.log).toHaveBeenCalledTimes(1)
    })
})
