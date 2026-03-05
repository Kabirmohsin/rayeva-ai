import { useState } from 'react'
import axios from 'axios'

export default function CategoryPage() {
  const [form, setForm] = useState({ name: '', description: '' })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!form.name || !form.description) { setError('Both fields are required'); return }
    setError(''); setLoading(true)
    try {
      const res = await axios.post('http://localhost:5000/api/categorize', form)
      setResult(res.data.data)
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong')
    }
    setLoading(false)
  }

  return (
    <div className="grid2col">
      {/* FORM */}
      <div className="card">
        <div className="card-hd">
          <div className="card-ico">🏷️</div>
          <div className="card-hd-info">
            <h3>Product Input</h3>
            <p>Enter product details to generate tags</p>
          </div>
        </div>
        <div className="card-bd">
          <div className="field">
            <label>Product Name</label>
            <input type="text" placeholder="e.g. Bamboo Toothbrush" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          </div>
          <div className="field">
            <label>Product Description</label>
            <textarea rows={6} placeholder="Describe the product, materials, sustainability features..." value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
          </div>
          {error && <div className="err">⚠ {error}</div>}
          <button className="btn" onClick={handleSubmit} disabled={loading}>
            {loading ? <><div className="spin"/>Analyzing...</> : <>→ Generate Tags & Category</>}
          </button>
        </div>
      </div>

      {/* RESULT */}
      {result ? (
        <div className="result">
          <div className="result-hd">
            <div className="result-hd-l">
              <div className="rdot"/>
              <span>Analysis Result</span>
            </div>
            <time>{new Date().toLocaleTimeString()}</time>
          </div>
          <div className="result-bd">
            <div className="info-row">
              <div className="ibox">
                <div className="il">Primary Category</div>
                <div className="iv">{result.primary_category}</div>
              </div>
              <div className="ibox">
                <div className="il">Sub Category</div>
                <div className="iv">{result.sub_category}</div>
              </div>
            </div>
            <div className="sec">SEO Tags</div>
            <div className="tags">
              {result.seo_tags.map((t,i) => <span key={i} className="tag">{t}</span>)}
            </div>
            <div className="div"/>
            <div className="sec">Sustainability Filters</div>
            <div className="tags">
              {result.sustainability_filters.map((f,i) => <span key={i} className="gtag">🌿 {f}</span>)}
            </div>
          </div>
        </div>
      ) : (
        <div className="empty">
          <div className="ei">🏷️</div>
          <p>No results yet</p>
          <span>Fill in the form and click Generate</span>
        </div>
      )}
    </div>
  )
}