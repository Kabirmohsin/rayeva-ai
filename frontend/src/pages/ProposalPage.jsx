import { useState } from 'react'
import axios from 'axios'

export default function ProposalPage() {
  const [form, setForm] = useState({ company: '', industry: '', headcount: '', budget: '' })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!form.company || !form.industry || !form.headcount || !form.budget) { setError('All fields required'); return }
    setError(''); setLoading(true)
    try {
      const res = await axios.post('http://localhost:5000/api/proposal', {
        ...form, headcount: Number(form.headcount), budget: Number(form.budget)
      })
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
          <div className="card-ico">📋</div>
          <div className="card-hd-info">
            <h3>Company Details</h3>
            <p>Enter details to generate a proposal</p>
          </div>
        </div>
        <div className="card-bd">
          <div className="field">
            <label>Company Name</label>
            <input type="text" placeholder="e.g. GreenTech Solutions" value={form.company} onChange={e => setForm({...form, company: e.target.value})} />
          </div>
          <div className="field">
            <label>Industry</label>
            <input type="text" placeholder="e.g. Technology, Healthcare..." value={form.industry} onChange={e => setForm({...form, industry: e.target.value})} />
          </div>
          <div className="frow">
            <div className="field">
              <label>Team Size</label>
              <input type="number" placeholder="e.g. 50" value={form.headcount} onChange={e => setForm({...form, headcount: e.target.value})} />
            </div>
            <div className="field">
              <label>Budget (USD)</label>
              <input type="number" placeholder="e.g. 1000" value={form.budget} onChange={e => setForm({...form, budget: e.target.value})} />
            </div>
          </div>
          {error && <div className="err">⚠ {error}</div>}
          <button className="btn" onClick={handleSubmit} disabled={loading}>
            {loading ? <><div className="spin"/>Building proposal...</> : <>→ Generate Proposal</>}
          </button>
        </div>
      </div>

      {/* RESULT */}
      {result ? (
        <div className="result">
          <div className="result-hd">
            <div className="result-hd-l">
              <div className="rdot"/>
              <span>{result.company}</span>
            </div>
            <time>{result.industry}</time>
          </div>
          <div className="result-bd">
            <div className="brow">
              <div className="bbox">
                <div className="bl">Total Budget</div>
                <div className="bv">${result.budget_allocation.total}</div>
              </div>
              <div className="bbox">
                <div className="bl">Spent</div>
                <div className="bv">${result.budget_allocation.spent}</div>
              </div>
              <div className="bbox hi">
                <div className="bl">Remaining</div>
                <div className="bv">${result.budget_allocation.remaining}</div>
              </div>
            </div>
            <div className="sec">Recommended Products</div>
            <table className="tbl">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {result.recommended_products.map((p,i) => (
                  <tr key={i}>
                    <td>{p.name}</td>
                    <td className="td">{p.category}</td>
                    <td>${p.unit_price}</td>
                    <td>{p.quantity}</td>
                    <td className="tg">${p.subtotal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="impact">
              <div className="itl">🌍 Impact Summary</div>
              <p>{result.impact_summary}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="empty">
          <div className="ei">📋</div>
          <p>No proposal yet</p>
          <span>Fill in company details and click Generate</span>
        </div>
      )}
    </div>
  )
}