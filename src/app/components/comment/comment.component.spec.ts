import { of } from 'rxjs'
import { CommentComponent } from './comment.component'
import { CommentsService } from '../../services/comments.service'
import { beforeEach, describe, expect, it, vi } from 'vitest'

// Validates CommentComponent behavior with Vitest-friendly class-level tests.
describe('CommentComponent', () => {
  let commentsService: {
    getAllComments: ReturnType<typeof vi.fn>
    postComment: ReturnType<typeof vi.fn>
  }
  let component: CommentComponent

  // Builds a fresh component instance with mocked service methods before each test.
  beforeEach(() => {
    commentsService = {
      getAllComments: vi.fn(),
      postComment: vi.fn(),
    }

    component = new CommentComponent(commentsService as unknown as CommentsService)
  })

  // Verifies component starts with expected initial state values.
  it('should initialize with empty text and comments', () => {
    expect(component.text).toBe('')
    expect(component.allComments.length).toBe(0)
  })

  // Verifies ngOnInit loads comments into component state.
  it('should load comments on initialization', () => {
    const comments = [{ id: 1, text: 'Comment 1' }, { id: 2, text: 'Comment 2' }]
    commentsService.getAllComments.mockReturnValue(of(comments))

    component.ngOnInit()

    expect(commentsService.getAllComments).toHaveBeenCalledTimes(1)
    expect(component.allComments.length).toBe(2)
  })

  // Verifies empty submissions are blocked and an alert is shown.
  it('should display alert if comment text is empty on submission', () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})
    component.text = ''

    component.handleSubmit()

    expect(alertSpy).toHaveBeenCalledTimes(1)
    expect(alertSpy).toHaveBeenCalledWith('Please add a comment')
    expect(commentsService.postComment).not.toHaveBeenCalled()
  })

  // Verifies typing then submitting posts and appends the saved comment in state.
  it('should add comment when user types and submits', () => {
    const comment = { id: 1, text: 'Nice pic dear' }
    commentsService.postComment.mockReturnValue(of(comment))
    vi.spyOn(Date, 'now').mockReturnValue(1)

    component.handleChange({ target: { value: comment.text } } as unknown as Event)
    component.handleSubmit()

    expect(commentsService.postComment).toHaveBeenCalledTimes(1)
    expect(commentsService.postComment).toHaveBeenCalledWith(comment)
    expect(component.allComments.length).toBe(1)
    expect(component.allComments[0].text).toBe(comment.text)
    expect(component.text).toBe('')
  })
})
