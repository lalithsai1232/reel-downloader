import { useState } from 'react'
import axios from 'axios'

export default function App() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  const handleDownload = async () => {
    try {
      setLoading(true)
      setError('')

      const res = await axios.post('http://127.0.0.1:5000/api/download', {
        url,
      })

      if (res.data.success) {
        setData(res.data)
      } else {
        setError(res.data.error)
      }
    } catch (err) {
      setError('Failed to fetch reel')
    }

    setLoading(false)
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0f0f0f',
        color: 'white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        fontFamily: 'Arial',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '500px',
          background: '#1c1c1c',
          padding: '30px',
          borderRadius: '20px',
        }}
      >
        <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>
          Instagram Reels Downloader
        </h1>

        <input
          type='text'
          placeholder='Paste Instagram Reel URL'
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{
            width: '100%',
            padding: '15px',
            borderRadius: '10px',
            border: 'none',
            marginBottom: '15px',
          }}
        />

        <button
          onClick={handleDownload}
          style={{
            width: '100%',
            padding: '15px',
            border: 'none',
            borderRadius: '10px',
            background: '#e1306c',
            color: 'white',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          {loading ? 'Downloading...' : 'Download Reel'}
        </button>

        {error && (
          <p style={{ color: 'red', marginTop: '15px' }}>{error}</p>
        )}

        {data && (
          <div style={{ marginTop: '20px' }}>
            <img
              src={data.thumbnail}
              alt='thumbnail'
              style={{
                width: '100%',
                borderRadius: '15px',
                marginBottom: '15px',
              }}
            />

            <p>{data.caption}</p>

            <a
              href={`http://127.0.0.1:5000${data.download_url}`}
              style={{
                display: 'block',
                marginTop: '15px',
                background: 'green',
                padding: '15px',
                borderRadius: '10px',
                textAlign: 'center',
                color: 'white',
                textDecoration: 'none',
                fontWeight: 'bold',
              }}
            >
              Download Video
            </a>
          </div>
        )}
      </div>
    </div>
  )
}