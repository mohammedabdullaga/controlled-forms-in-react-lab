import { useState } from 'react'

const Bookshelf = () => {
  const [books, setBooks] = useState([
    { title: 'Fourth Wing', author: 'Rebecca Yarros' },
    { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
  ])

  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
  })

  const handleInputChange = (event) => {
    setNewBook({
      ...newBook,
      [event.target.name]: event.target.value,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    setBooks([...books, newBook])

    setNewBook({
      title: '',
      author: '',
    })
  }

  return (
    <div>
      <h3>Add a Book</h3>

      <form onSubmit={handleSubmit}>
        <input type="text"
          name="title" value={newBook.title} onChange={handleInputChange} placeholder="Title"/>

        <input type="text" name="author" value={newBook.author} onChange={handleInputChange} placeholder="Author"/>
        <button>Add</button>
      </form>

      <h3>Books</h3>

      {books.map((bookItem, index) => (
        <div key={index}>
          <p>{bookItem.title}</p>
          <p>{bookItem.author}</p>
        </div>
      ))}
    </div>
  )
}

export default Bookshelf
