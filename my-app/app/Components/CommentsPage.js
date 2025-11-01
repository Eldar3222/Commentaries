'use client'
import { useState } from 'react'
import CommentList from './CommentList'
import CommentForm from './CommentForm'

export default function CommentsPage() {
  const [comments, setComments] = useState([])

  const handleCommentAdded = (newComment) => {
    setComments((prev) => [...prev, newComment])
  }

  return (
    <div>
      <h2>Комментарии</h2>
      <CommentForm onCommentAdded={handleCommentAdded} />

      <ul>
        {comments.map((c) => (
          <li key={c.id}>
            <strong>{c.name}:</strong> {c.text}
          </li>
        ))}
      </ul>
    </div>
  )
}
