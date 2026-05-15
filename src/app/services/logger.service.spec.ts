import { LoggerService } from "./logger.service"

// Groups all unit tests related to LoggerService behavior.
describe("LoggerService",()=>{

  // Verifies that log() writes the expected prefixed message to console.log once.
  it("should log the message",()=>{
    // Spy on console.log so we can assert calls without printing real output.
    spyOn(console,"log")
    const message = "angular unit testing"
    const logger = new LoggerService()
    logger.log(message)
    // assertion
    expect(console.log).withContext("should have been called only once").toHaveBeenCalledTimes(1)
    expect(console.log).toHaveBeenCalledWith(`LOGGER LOG:${message}`)
  })
})
