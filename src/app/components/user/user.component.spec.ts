import { ComponentFixture, TestBed, fakeAsync, flush, flushMicrotasks, tick, waitForAsync } from "@angular/core/testing";
import { UserComponent } from "./user.component";
import { DebugElement } from "@angular/core";



// Validates async username rendering behavior in UserComponent.
describe("UserComponent",()=>{
    let fixture:ComponentFixture<UserComponent>
    let component:UserComponent;

    // Creates a fresh component instance and initializes the template before each test.
    beforeEach(async ()=>{

        await TestBed.configureTestingModule({
            imports:[UserComponent]
        }).compileComponents()

        fixture = TestBed.createComponent(UserComponent)
        component = fixture.componentInstance;
        fixture.detectChanges()
    })

    // Uses Jasmine done() to wait for the setTimeout-driven username update.
    it("should show username after button click - (done)",(done)=>{
          const buttonElement:HTMLButtonElement = fixture.nativeElement.querySelector("button")
          buttonElement.click()

          setTimeout(()=>{
            expect(component.username).toBe("Leanne Graham")
            done()
          },1000)

    })

    // Demonstrates fakeAsync/flush approach for timer-based async code (intentionally skipped).
    xit("should show username after button click - (fakeAsync)",fakeAsync(()=>{
          const buttonElement:HTMLButtonElement = fixture.nativeElement.querySelector("button")
          buttonElement.click()
          flush()
          expect(component.username).toBe("Ramesh Verma")

    }))

    // Uses waitForAsync + whenStable() to assert after pending async tasks settle.
    it("should show username after button click - (waitForAsync)",waitForAsync(()=>{
          const buttonElement:HTMLButtonElement = fixture.nativeElement.querySelector("button")
          buttonElement.click()
          fixture.whenStable().then(()=>{
             expect(component.username).toBe("Leanne Graham")
          })

    }))





})
