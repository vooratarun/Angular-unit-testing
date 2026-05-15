import '@angular/compiler'
import type { HttpClient } from '@angular/common/http'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { of, throwError } from 'rxjs'
import { CommentsService } from './comments.service'
import { API_URL } from '../utils/resources'
import COMMENTS_DATA from '../../../db.json'

type HttpClientMock = {
  get: ReturnType<typeof vi.fn>
  post: ReturnType<typeof vi.fn>
}

// Covers HTTP wrapper behavior of CommentsService with mocked HttpClient calls.
describe('CommentService', () => {
  let commService: CommentsService
  let httpClientMock: HttpClientMock

  // Creates a fresh service and HttpClient mock before each test.
  beforeEach(() => {
    httpClientMock = {
      get: vi.fn(),
      post: vi.fn(),
    }

    commService = new CommentsService(httpClientMock as unknown as HttpClient)
  })

  // Verifies fetching all comments uses GET and returns expected list data.
  it('should give all comments', () => {
    const commnetData = COMMENTS_DATA.comments.slice(0, 2)
    httpClientMock.get.mockReturnValue(of(commnetData))

    commService.getAllComments().subscribe((allcomments: any) => {
      expect(allcomments).toBeTruthy()
      expect(allcomments.length).toBe(2)
    })

    expect(httpClientMock.get).toHaveBeenCalledTimes(1)
    expect(httpClientMock.get).toHaveBeenCalledWith(`${API_URL}/comments`)
  })

  // Verifies fetching one comment by id uses GET with id-based endpoint.
  it('should give a comment by ID', () => {
    const commnetData = COMMENTS_DATA.comments[0]
    const ID = 1
    httpClientMock.get.mockReturnValue(of(commnetData))

    commService.getCommentById(ID).subscribe((comment: any) => {
      expect(comment).toBeTruthy()
      expect(comment.text).toBe('a comment about post 1')
    })

    expect(httpClientMock.get).toHaveBeenCalledTimes(1)
    expect(httpClientMock.get).toHaveBeenCalledWith(`${API_URL}/comments/${ID}`)
  })

  // Verifies creating a comment uses POST and returns saved payload.
  it('should save a comment', () => {
    const commnetData = {
      id: 10,
      text: 'Comment added by testing',
    }
    httpClientMock.post.mockReturnValue(of(commnetData))

    commService.postComment(commnetData).subscribe((comment: any) => {
      expect(comment).toBeTruthy()
      expect(comment.text).toBe(commnetData.text)
    })

    expect(httpClientMock.post).toHaveBeenCalledTimes(1)
    expect(httpClientMock.post).toHaveBeenCalledWith(`${API_URL}/comments`, commnetData)
  })

  // Verifies POST errors are forwarded with the expected 500 status.
  it('should give error if save a comment fails', () => {
    const commnetData = {
      id: 11,
      text: 'Comment added by testing',
    }
    const error = {
      status: 500,
      statusText: 'Internal server error',
      error: 'FAILED!!',
    }
    httpClientMock.post.mockReturnValue(throwError(() => error))

    commService.postComment(commnetData).subscribe({
      next: () => {
        throw new Error('Save comment should have failed')
      },
      error: (err: { status: number }) => {
        expect(err.status).toBe(500)
      },
    })

    expect(httpClientMock.post).toHaveBeenCalledTimes(1)
    expect(httpClientMock.post).toHaveBeenCalledWith(`${API_URL}/comments`, commnetData)
  })
})
