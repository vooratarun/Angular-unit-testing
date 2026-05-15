import { describe, expect, it } from "vitest"
import { FormatMobPipe } from "./format-mob.pipe"


// Verifies mobile number formatting for default and country-specific prefixes.
describe("FormatMobPipe",()=>{
    // Confirms the default transform uses INR prefix when country is not provided.
    it("Should format no to INR by default",()=>{
        const pipe = new FormatMobPipe()
        const res = pipe.transform(12345)
        expect(res).toEqual("+91-12345")
    })

    // Confirms passing USA selects the +1 country prefix.
    it("Should format no to USA",()=>{
        const pipe = new FormatMobPipe()
        const res = pipe.transform(12345,"USA")
        expect(res).toEqual("+1-12345")
    })
})
