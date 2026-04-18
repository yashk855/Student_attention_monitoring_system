const SimpleProblem = () => {
  return (
    <section style={{ padding: '80px 20px', background: '#f9fafb' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '24px', color: '#1e40af' }}>
            Problem Statement
          </h2>
          <p style={{ fontSize: '18px', color: '#4b5563', maxWidth: '800px', margin: '0 auto' }}>
            Traditional teaching methods lack real-time feedback mechanisms, making it difficult for educators to adjust their teaching style dynamically.
          </p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '12px', borderLeft: '4px solid #ef4444' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#1f2937' }}>
              No Real-time Feedback
            </h3>
            <p style={{ color: '#6b7280' }}>
              Traditional teaching methods lack immediate feedback mechanisms.
            </p>
          </div>
          
          <div style={{ background: 'white', padding: '30px', borderRadius: '12px', borderLeft: '4px solid #ef4444' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#1f2937' }}>
              Limited Metrics
            </h3>
            <p style={{ color: '#6b7280' }}>
              Schools rely solely on attendance records and exam scores.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SimpleProblem
