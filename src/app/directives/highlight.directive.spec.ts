import { Component } from "@angular/core";
import { HighlightDirective } from "./highlight.directive";
import { ComponentFixture, TestBed } from "@angular/core/testing";


// Host component used to test HighlightDirective behavior in a real template.
@Component({
    selector: 'test-comment',
    standalone: true,
    template: `
      <div appHighlight>testing</div>
    `,
    imports: [HighlightDirective]
})
class TestComponent { }

// Verifies default and hover-driven style changes applied by HighlightDirective.
describe("HighlightDirective", () => {
    let fixture: ComponentFixture<TestComponent>
    let divElemet: HTMLElement

    // Creates host component, queries directive target element, then applies bindings.
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TestComponent]
        }).compileComponents()

        fixture = TestBed.createComponent(TestComponent);
        divElemet = fixture.nativeElement.querySelector("div")
        fixture.detectChanges()
    })

    // Confirms directive sets the initial background color.
    it("should have red bg color",()=>{
        expect(divElemet.style.backgroundColor).toBe("red")
    })

    // Confirms mouseenter handler increases font size.
    it("should increase font size when mouseenter",()=>{
        divElemet.dispatchEvent(new Event("mouseenter"))
        expect(divElemet.style.fontSize).toBe("30px")
    })

    // Confirms mouseleave handler resets font size to the default value.
    it("should reset font size when mouseleave",()=>{
        divElemet.dispatchEvent(new Event("mouseenter"))
        divElemet.dispatchEvent(new Event("mouseleave"))
        expect(divElemet.style.fontSize).toBe("20px")
    })

})
