'use client'
import { useEffect, useState } from 'react'

export default function CommentList() {
  const [comments, setComments] = useState([])

  useEffect(() => {
    const fetchComments = async () => {
      const res = await fetch('/api/comments')
      const data = await res.json()
      setComments(data)
    }
    fetchComments()
  }, [])

  return (
    <ul>
      {comments.map((c) => (
        <li key={c.id}>
          <strong>{c.name}:</strong> {c.text}
        </li>
      ))}
    </ul>
  )
}
