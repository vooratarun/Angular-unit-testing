import { HttpErrorResponse, provideHttpClient } from "@angular/common/http";
import { provideHttpClientTesting, HttpTestingController } from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { CommentsService } from "./comments.service";
import { API_URL } from "../utils/resources";
import COMMENTS_DATA from '../../../db.json'


// Covers HTTP behavior of CommentsService using mocked backend requests.
describe("CommentService", () => {
    let commService: CommentsService;
    let httpTesting: HttpTestingController;

    // Creates a fresh testing injector and HTTP mock controller before each test.
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                CommentsService,
                provideHttpClient(),
                provideHttpClientTesting(),
            ],
        });
        commService = TestBed.inject(CommentsService)
        httpTesting = TestBed.inject(HttpTestingController);
    })

    // Ensures every expected HTTP request has been asserted in each test.
    afterEach(()=>{
        httpTesting.verify()
    })

    // Verifies fetching all comments with a GET request and array response.
    it("should give all comments", () => {
        const commnetData = COMMENTS_DATA.comments.slice(0, 2)
        commService.getAllComments().subscribe((allcomments: any) => {
            // Validate that the subscriber receives exactly two records.
            expect(allcomments).toBeTruthy()
            expect(allcomments.length).withContext("should have 2 items").toBe(2)
        })

        const req = httpTesting.expectOne(`${API_URL}/comments`)
        expect(req.request.method).toEqual("GET");
        req.flush(commnetData)
    })

    // Verifies fetching a single comment by id with the expected GET endpoint.
    it("should give a comment by ID", () => {
        const commnetData = COMMENTS_DATA.comments[0]
        const ID = 1
        commService.getCommentById(ID).subscribe((comment: any) => {
            // Validate that the expected comment payload is returned.
            expect(comment).toBeTruthy()
            expect(comment.text).toBe("a comment about post 1")
        })

        const req = httpTesting.expectOne(`${API_URL}/comments/${ID}`)
        expect(req.request.method).toEqual("GET");
        req.flush(commnetData)

    })

    // Verifies creating a comment via POST and receiving the saved payload.
    it("should save a comment", () => {
        const commnetData = {
            id: 10,
            text: "Comment added by testing"
        }

        commService.postComment(commnetData).subscribe((comment: any) => {
            // Validate successful response data from the POST call.
            expect(comment).toBeTruthy()
            expect(comment.text).toBe(commnetData.text)
        })

        const req = httpTesting.expectOne(`${API_URL}/comments`)
        expect(req.request.method).toEqual("POST");
        req.flush(commnetData)
    })

    // Verifies error propagation when the POST request fails on the server.
    it("should give error if save a comment fails", () => {
        const commnetData = {
            id: 11,
            text: "Comment added by testing"
        }

        commService.postComment(commnetData).subscribe(
            {
                next: () => {
                    // This branch should never run for a forced 500 response.
                    fail("Save comment should have failed")
                },
                error:(err:HttpErrorResponse)=>{
                    // Validate HTTP status from the simulated backend failure.
                    expect(err.status).toBe(500)
                }
            }
        )

        const req = httpTesting.expectOne(`${API_URL}/comments`)
        expect(req.request.method).toEqual("POST");
        req.flush("FAILED!!",{status:500,statusText:"Internal server error"})
    })


})
