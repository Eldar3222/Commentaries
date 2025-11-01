'use client'
import { useState } from 'react'

export default function CommentForm({ onCommentAdded }) {
  
  const [text, setText] = useState('')

  
  const handleSubmit = async (e) => {
    e.preventDefault() 

  
    const newComment = {
      id: Date.now(), 
      text,           
      name: 'User',   
    }

  
    const res = await fetch('/api/comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newComment),
    })

    const data = await res.json() 

    onCommentAdded(data)

 
    setText('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Введите комментарий"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Отправить</button>
    </form>
  )
}
