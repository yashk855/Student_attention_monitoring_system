import { useState, useEffect } from 'react'

const StudyNotes = ({ attentionScore, sessionData }) => {
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [isEditing, setIsEditing] = useState(null)
  const [editText, setEditText] = useState('')
  
  const categories = {
    'concepts': { name: 'Concepts', color: '#3b82f6', icon: 'lightbulb' },
    'questions': { name: 'Questions', color: '#f59e0b', icon: 'help' },
    'reminders': { name: 'Reminders', color: '#10b981', icon: 'bell' },
    'summaries': { name: 'Summaries', color: '#8b5cf6', icon: 'book' },
    'ideas': { name: 'Ideas', color: '#ef4444', icon: 'sparkles' }
  }
  
  useEffect(() => {
    // Load sample notes
    const sampleNotes = [
      {
        id: 1,
        text: 'React hooks use state management for functional components',
        category: 'concepts',
        timestamp: new Date(Date.now() - 3600000),
        attentionScore: 85
      },
      {
        id: 2,
        text: 'How does virtual DOM improve performance?',
        category: 'questions',
        timestamp: new Date(Date.now() - 7200000),
        attentionScore: 72
      },
      {
        id: 3,
        text: 'Review useEffect dependency array rules',
        category: 'reminders',
        timestamp: new Date(Date.now() - 10800000),
        attentionScore: 90
      }
    ]
    setNotes(sampleNotes)
  }, [])
  
  const addNote = () => {
    if (newNote.trim()) {
      const note = {
        id: Date.now(),
        text: newNote,
        category: selectedCategory === 'all' ? 'concepts' : selectedCategory,
        timestamp: new Date(),
        attentionScore: attentionScore || 75
      }
      setNotes([note, ...notes])
      setNewNote('')
    }
  }
  
  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id))
  }
  
  const startEdit = (note) => {
    setIsEditing(note.id)
    setEditText(note.text)
  }
  
  const saveEdit = (id) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, text: editText } : note
    ))
    setIsEditing(null)
    setEditText('')
  }
  
  const cancelEdit = () => {
    setIsEditing(null)
    setEditText('')
  }
  
  const filteredNotes = notes.filter(note => {
    const matchesCategory = selectedCategory === 'all' || note.category === selectedCategory
    const matchesSearch = note.text.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })
  
  const getCategoryIcon = (category) => {
    const icons = {
      concepts: 'lightbulb',
      questions: 'help',
      reminders: 'bell',
      summaries: 'book',
      ideas: 'sparkles'
    }
    return icons[category] || 'note'
  }
  
  const formatTimestamp = (timestamp) => {
    const now = new Date()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)
    
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }
  
  const getAttentionColor = (score) => {
    if (score >= 80) return '#10b981'
    if (score >= 60) return '#f59e0b'
    return '#ef4444'
  }
  
  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', margin: '0 0 8px 0' }}>
          Study Notes
        </h3>
        <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
          Capture important concepts while maintaining focus
        </p>
      </div>
      
      {/* Add Note Section */}
      <div style={{
        background: '#f9fafb',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '24px'
      }}>
        <div style={{ marginBottom: '12px' }}>
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Type your note here..."
            style={{
              width: '100%',
              minHeight: '80px',
              padding: '12px',
              border: '1px solid #e5e7eb',
              borderRadius: '6px',
              fontSize: '14px',
              resize: 'vertical',
              fontFamily: 'inherit'
            }}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{
              padding: '8px 12px',
              border: '1px solid #e5e7eb',
              borderRadius: '6px',
              fontSize: '14px',
              background: 'white'
            }}
          >
            <option value="all">All Categories</option>
            {Object.entries(categories).map(([key, cat]) => (
              <option key={key} value={key}>{cat.name}</option>
            ))}
          </select>
          
          <button
            onClick={addNote}
            style={{
              padding: '8px 16px',
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer'
            }}
          >
            Add Note
          </button>
        </div>
      </div>
      
      {/* Filters */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search notes..."
          style={{
            flex: 1,
            minWidth: '200px',
            padding: '8px 12px',
            border: '1px solid #e5e7eb',
            borderRadius: '6px',
            fontSize: '14px'
          }}
        />
        
        <div style={{ display: 'flex', gap: '4px' }}>
          <button
            onClick={() => setSelectedCategory('all')}
            style={{
              padding: '6px 12px',
              background: selectedCategory === 'all' ? '#3b82f6' : '#f3f4f6',
              color: selectedCategory === 'all' ? 'white' : '#374151',
              border: 'none',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: '500',
              cursor: 'pointer'
            }}
          >
            All
          </button>
          {Object.entries(categories).map(([key, cat]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              style={{
                padding: '6px 12px',
                background: selectedCategory === key ? cat.color : '#f3f4f6',
                color: selectedCategory === key ? 'white' : '#374151',
                border: 'none',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: '500',
                cursor: 'pointer'
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>
      
      {/* Notes List */}
      <div style={{ spaceY: '12px' }}>
        {filteredNotes.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            color: '#6b7280'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>notes</div>
            <p>No notes found. Start adding your study notes!</p>
          </div>
        ) : (
          filteredNotes.map(note => (
            <div
              key={note.id}
              style={{
                background: '#f9fafb',
                borderRadius: '8px',
                padding: '16px',
                border: `1px solid ${categories[note.category]?.color}20`,
                borderLeft: `4px solid ${categories[note.category]?.color}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    background: categories[note.category]?.color,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '12px'
                  }}>
                    {getCategoryIcon(note.category)[0].toUpperCase()}
                  </div>
                  <span style={{ fontSize: '12px', color: categories[note.category]?.color, fontWeight: '500' }}>
                    {categories[note.category]?.name}
                  </span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '2px 6px',
                    background: `${getAttentionColor(note.attentionScore)}20`,
                    borderRadius: '4px'
                  }}>
                    <div style={{
                      width: '6px',
                      height: '6px',
                      background: getAttentionColor(note.attentionScore),
                      borderRadius: '50%'
                    }}></div>
                    <span style={{ fontSize: '10px', color: getAttentionColor(note.attentionScore) }}>
                      {note.attentionScore}%
                    </span>
                  </div>
                  
                  <span style={{ fontSize: '11px', color: '#6b7280' }}>
                    {formatTimestamp(note.timestamp)}
                  </span>
                </div>
              </div>
              
              {isEditing === note.id ? (
                <div>
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    style={{
                      width: '100%',
                      minHeight: '60px',
                      padding: '8px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '4px',
                      fontSize: '14px',
                      marginBottom: '8px',
                      resize: 'vertical'
                    }}
                  />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => saveEdit(note.id)}
                      style={{
                        padding: '4px 8px',
                        background: '#10b981',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEdit}
                      style={{
                        padding: '4px 8px',
                        background: '#6b7280',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <p style={{ fontSize: '14px', color: '#374151', margin: '0 0 12px 0', lineHeight: '1.5' }}>
                    {note.text}
                  </p>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => startEdit(note)}
                      style={{
                        padding: '4px 8px',
                        background: '#f3f4f6',
                        color: '#374151',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteNote(note.id)}
                      style={{
                        padding: '4px 8px',
                        background: '#ef4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
      
      {/* Stats */}
      <div style={{
        marginTop: '24px',
        padding: '16px',
        background: '#f9fafb',
        borderRadius: '8px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
        gap: '16px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#3b82f6' }}>
            {notes.length}
          </div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>Total Notes</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981' }}>
            {notes.filter(n => n.attentionScore > 70).length}
          </div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>High Focus</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#f59e0b' }}>
            {notes.filter(n => n.attentionScore >= 40 && n.attentionScore <= 70).length}
          </div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>Medium Focus</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#ef4444' }}>
            {notes.filter(n => n.attentionScore < 40).length}
          </div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>Low Focus</div>
        </div>
      </div>
    </div>
  )
}

export default StudyNotes
