import { useEffect, useRef, useState } from 'react'

function MemoryWall() {
  const photoInputRef = useRef(null)
  const photoUrls = useRef([])
  const [photo, setPhoto] = useState(null)
  const [caption, setCaption] = useState('')
  const [memories, setMemories] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => {
    return () => {
      photoUrls.current.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [])

  function choosePhoto(event) {
    const selectedPhoto = event.target.files?.[0]
    if (!selectedPhoto) return

    if (!selectedPhoto.type.startsWith('image/')) {
      setMessage('Please choose an image file.')
      event.target.value = ''
      return
    }

    setPhoto(selectedPhoto)
    setMessage('')
  }

  function addMemory(event) {
    event.preventDefault()

    if (!photo || !caption.trim()) {
      setMessage('Choose a photo and write a caption before adding your memory.')
      return
    }

    const photoUrl = URL.createObjectURL(photo)
    photoUrls.current.push(photoUrl)
    setMemories((currentMemories) => [
      { id: Date.now(), photoUrl, caption: caption.trim() },
      ...currentMemories,
    ])
    setPhoto(null)
    setCaption('')
    setMessage('')
    photoInputRef.current.value = ''
  }

  function removeMemory(memoryToRemove) {
    URL.revokeObjectURL(memoryToRemove.photoUrl)
    photoUrls.current = photoUrls.current.filter(
      (photoUrl) => photoUrl !== memoryToRemove.photoUrl,
    )
    setMemories((currentMemories) =>
      currentMemories.filter((memory) => memory.id !== memoryToRemove.id),
    )
  }

  return (
    <section className="memory-wall">
      <div className="memory-wall-inner">
        <p className="eyebrow">SAVE THE MOMENTS</p>
        <h2>Your Memory Wall</h2>
        <p className="memory-wall-intro">
          Add a photo and a caption to keep a favorite moment from the new year.
        </p>

        <form className="memory-form" onSubmit={addMemory}>
          <label className="memory-field-label" htmlFor="memory-photo">
            Choose a photo
          </label>
          <input
            ref={photoInputRef}
            id="memory-photo"
            className="memory-file-input"
            type="file"
            accept="image/*"
            onChange={choosePhoto}
          />
          {photo && <p className="selected-photo">{photo.name}</p>}

          <label className="memory-field-label" htmlFor="memory-caption">
            Caption
          </label>
          <textarea
            id="memory-caption"
            value={caption}
            onChange={(event) => setCaption(event.target.value)}
            placeholder="Write a caption for this moment"
            rows="3"
          />
          <button className="add-memory-button" type="submit">
            Add to Memory Wall
          </button>
          {message && <p className="memory-form-message" role="status">{message}</p>}
        </form>

        {memories.length > 0 ? (
          <div className="memory-grid">
            {memories.map((memory) => (
              <article className="memory-post" key={memory.id}>
                <img src={memory.photoUrl} alt={memory.caption} />
                <p>{memory.caption}</p>
                <button type="button" onClick={() => removeMemory(memory)}>
                  Remove
                </button>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-memory-wall">Your added memories will appear here.</p>
        )}
      </div>
    </section>
  )
}

export default MemoryWall
