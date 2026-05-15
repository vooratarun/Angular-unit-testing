import { ComponentFixture, TestBed } from "@angular/core/testing"
import { CommentComponent } from "./comment.component"
import { CommentsService } from "../../services/comments.service"
import { DebugElement, input } from "@angular/core"
import { By } from "@angular/platform-browser"
import { of } from "rxjs"



// Validates template rendering and submit behavior for CommentComponent.
describe("CommentComponent",()=>{

    let commentsService: jasmine.SpyObj<CommentsService>
    let fixture:ComponentFixture<CommentComponent>
    let component:CommentComponent;
    let el:DebugElement;

    // Builds a fresh test module and component instance before every test.
    beforeEach(async ()=>{
        // Mock only the service methods used by this component.
        const commSpy = jasmine.createSpyObj("CommentsService",["getAllComments","postComment"])
        await TestBed.configureTestingModule({
            imports:[CommentComponent],
            providers:[
                {provide:CommentsService,useValue:commSpy}
            ]
        }).compileComponents()

        commentsService = TestBed.inject(CommentsService) as  jasmine.SpyObj<CommentsService>
        fixture = TestBed.createComponent(CommentComponent)
        component = fixture.componentInstance;
        el = fixture.debugElement

    })


    // Verifies static form elements required for posting comments are rendered.
    it("should have input and button present",()=>{

         expect(el.query(By.css("h1")).nativeElement.innerText).toBe("welcome to comments section")
        // expect(fixture.nativeElement.querySelector("h1").innerText).toBe("welcome to comments section")
        expect(fixture.nativeElement.querySelector("input")).withContext("Can't find input").toBeTruthy()
        expect(fixture.nativeElement.querySelector("button")).withContext("Can't find button").toBeTruthy()
    })

    // Verifies ngOnInit loads comments and renders them as list items.
    it("should load comments on initialization",()=>{
        const comments = [{ id: 1, text: 'Comment 1' }, { id: 2, text: 'Comment 2' }];
        commentsService.getAllComments.and.returnValue(of(comments))
        // Triggers lifecycle hooks and template binding updates.
        fixture.detectChanges()
        expect(el.queryAll(By.css("li")).length).toBe(2)

    })

    // Verifies empty submissions are blocked and an alert is shown.
    it("should display alert if comment text is empty on submition",()=>{
        spyOn(window,"alert")
        component.text = ""
        component.handleSubmit()
        expect(window.alert).toHaveBeenCalledOnceWith("Please add a comment")
        expect(commentsService.postComment).not.toHaveBeenCalled()
    })

    // Verifies typing text and clicking post appends a new comment in the UI.
    it("should add comment on UI when user types and click on post btn",()=>{
        const comment = {id:1,text:"Nice pic dear"}
        commentsService.getAllComments.and.returnValue(of([]))
        fixture.detectChanges()

        commentsService.postComment.and.returnValue(of(comment))
        spyOn(Date,"now").and.returnValue(1)

        // Simulate user typing a comment into the input field.
        const inputElemet:HTMLInputElement = fixture.nativeElement.querySelector("input")
        inputElemet.value = comment.text
        inputElemet.dispatchEvent(new Event("input"))

        // Simulate submit action through the post button click.
        const buttonElement:HTMLButtonElement = fixture.nativeElement.querySelector("button")
        buttonElement.click()
        // Apply DOM updates after the click handler runs.
        fixture.detectChanges()

        const commentsLiElements = fixture.nativeElement.querySelectorAll("li")


        expect(commentsLiElements.length).toBe(1)
        expect(commentsLiElements[0].innerText).toBe(comment.text)
        expect(commentsService.postComment).toHaveBeenCalledWith(comment)

    })
})
