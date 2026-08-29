import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../lib/api'
import { useAuthStore } from '../store/authStore'

export default function Register() {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const response = await api.post('/users/register', { name, email, password })
      login(response.data.user, response.data.token)
      navigate('/products')
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Unable to create the account.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md bg-white p-8 shadow-xl shadow-slate-200/60">
      <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-rose-500">Create account</p>
      <h1 className="mb-6 text-3xl font-bold">Join AzureShop</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm font-semibold">
          Name
          <input required value={name} onChange={(event) => setName(event.target.value)} className="mt-1 w-full border border-slate-200 px-3 py-3" />
        </label>
        <label className="block text-sm font-semibold">
          Email
          <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 w-full border border-slate-200 px-3 py-3" />
        </label>
        <label className="block text-sm font-semibold">
          Password
          <input required minLength={6} type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1 w-full border border-slate-200 px-3 py-3" />
        </label>
        {error && <p className="text-sm text-rose-600">{error}</p>}
        <button disabled={loading} className="w-full bg-slate-900 py-3 font-bold text-white disabled:opacity-60">
          {loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>
      <p className="mt-5 text-sm text-slate-500">
        Already have an account? <Link to="/login" className="font-semibold text-rose-500">Sign in</Link>
      </p>
    </div>
  )
}
