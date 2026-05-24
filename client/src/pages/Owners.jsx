import { useState, useEffect } from 'react'
import api from '../api/axios'
import Table from '../components/ui/Table'
import StatusBadge from '../components/ui/StatusBadge'
import Input from '../components/ui/Input'
import { PageLoader } from '../components/ui/Loader'
import { formatDate } from '../utils/formatDate'

export default function Owners() {
  const [owners,  setOwners]  = useState([])
  const [loading, setLoading] = useState(true)
  const [search,  setSearch]  = useState('')

  useEffect(() => {
    api.get('/api/users?role=owner')
      .then(({ data }) => setOwners(Array.isArray(data) ? data : data.users || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = owners.filter(o =>
    !search ||
    o.name?.toLowerCase().includes(search.toLowerCase()) ||
    o.email?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'name',           label: 'Name',        render: (v) => <span className="font-semibold text-white">{v}</span> },
    { key: 'email',          label: 'Email' },
    { key: 'phone',          label: 'Phone',       render: (v) => v || '—' },
    { key: 'propertyCount',  label: 'Properties',  render: (v) => v ?? '—' },
    { key: 'status',         label: 'Status',      render: (v) => <StatusBadge status={v || 'active'} dot /> },
    { key: 'createdAt',      label: 'Joined',      render: (v) => formatDate(v) },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display font-bold text-white text-2xl">Owners</h1>
          <p className="text-muted text-sm mt-0.5">{owners.length} registered owners</p>
        </div>
        <Input
          placeholder="Search owners…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          wrapperClass="w-64"
        />
      </div>

      {loading
        ? <PageLoader />
        : <Table columns={columns} data={filtered} emptyMessage="No owners found" />
      }
    </div>
  )
}