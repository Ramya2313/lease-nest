import { useState, useEffect, useCallback } from 'react'
import { toast } from 'react-hot-toast'
import api from '../api/axios'
import Table from '../components/ui/Table'
import StatusBadge from '../components/ui/StatusBadge'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Modal from '../components/ui/Modal'
import { PageLoader } from '../components/ui/Loader'
import { formatDate } from '../utils/formatDate'
import { roleLabel } from '../utils/roleHelper'

const ROLES    = ['admin', 'owner', 'tenant']
const STATUSES = ['active', 'inactive', 'suspended']

const EMPTY_FORM = {
  name: '', email: '', password: '', role: 'tenant', phone: '', status: 'active',
}

export default function Users() {
  const [users,      setUsers]      = useState([])
  const [loading,    setLoading]    = useState(true)
  const [search,     setSearch]     = useState('')
  const [roleFilter, setRoleFilter] = useState('all')

  // Modal state
  const [modalMode,    setModalMode]    = useState(null) // 'create' | 'edit' | 'view' | 'delete'
  const [selectedUser, setSelectedUser] = useState(null)
  const [form,         setForm]         = useState(EMPTY_FORM)
  const [formErrors,   setFormErrors]   = useState({})
  const [saving,       setSaving]       = useState(false)

  // ── Fetch ──────────────────────────────────────────────────────────────────
  const fetchUsers = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/api/users')
      setUsers(Array.isArray(data) ? data : data.users || [])
    } catch {
      toast.error('Failed to load users')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchUsers() }, [fetchUsers])

  // ── Derived list ───────────────────────────────────────────────────────────
  const filtered = users.filter((u) => {
    const matchSearch =
      !search ||
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase()) ||
      u.phone?.includes(search)
    const matchRole = roleFilter === 'all' || u.role === roleFilter
    return matchSearch && matchRole
  })

  // ── Helpers ────────────────────────────────────────────────────────────────
  const openCreate = () => {
    setForm(EMPTY_FORM)
    setFormErrors({})
    setSelectedUser(null)
    setModalMode('create')
  }

  const openEdit = (user) => {
    setSelectedUser(user)
    setForm({
      name:   user.name   || '',
      email:  user.email  || '',
      password: '',               // leave blank = don't change
      role:   user.role   || 'tenant',
      phone:  user.phone  || '',
      status: user.status || 'active',
    })
    setFormErrors({})
    setModalMode('edit')
  }

  const openView = (user) => {
    setSelectedUser(user)
    setModalMode('view')
  }

  const openDelete = (user) => {
    setSelectedUser(user)
    setModalMode('delete')
  }

  const closeModal = () => {
    setModalMode(null)
    setSelectedUser(null)
    setForm(EMPTY_FORM)
    setFormErrors({})
  }

  const set = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  // ── Validate ───────────────────────────────────────────────────────────────
  const validate = (isCreate) => {
    const e = {}
    if (!form.name.trim())  e.name  = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email address'
    if (isCreate && !form.password) e.password = 'Password is required'
    if (isCreate && form.password && form.password.length < 6)
      e.password = 'Password must be at least 6 characters'
    setFormErrors(e)
    return Object.keys(e).length === 0
  }

  // ── Create ─────────────────────────────────────────────────────────────────
  const handleCreate = async (e) => {
    e.preventDefault()
    if (!validate(true)) return
    setSaving(true)
    try {
      await api.post('/api/users', form)
      toast.success('User created successfully')
      closeModal()
      fetchUsers()
    } catch (err) {
      toast.error(err?.message || 'Failed to create user')
    } finally {
      setSaving(false)
    }
  }

  // ── Edit ───────────────────────────────────────────────────────────────────
  const handleEdit = async (e) => {
    e.preventDefault()
    if (!validate(false)) return
    setSaving(true)
    try {
      const payload = { ...form }
      if (!payload.password) delete payload.password  // omit blank password
      await api.put(`/api/users/${selectedUser._id}`, payload)
      toast.success('User updated successfully')
      closeModal()
      fetchUsers()
    } catch (err) {
      toast.error(err?.message || 'Failed to update user')
    } finally {
      setSaving(false)
    }
  }

  // ── Delete ─────────────────────────────────────────────────────────────────
  const handleDelete = async () => {
    setSaving(true)
    try {
      await api.delete(`/api/users/${selectedUser._id}`)
      toast.success('User deleted')
      closeModal()
      fetchUsers()
    } catch (err) {
      toast.error(err?.message || 'Failed to delete user')
    } finally {
      setSaving(false)
    }
  }

  // ── Toggle status ──────────────────────────────────────────────────────────
  const toggleStatus = async (user) => {
    const next = user.status === 'active' ? 'inactive' : 'active'
    try {
      await api.put(`/api/users/${user._id}`, { status: next })
      toast.success(`User ${next === 'active' ? 'activated' : 'deactivated'}`)
      fetchUsers()
    } catch {
      toast.error('Failed to update status')
    }
  }

  // ── Table columns ──────────────────────────────────────────────────────────
  const columns = [
    {
      key: 'name',
      label: 'Name',
      render: (v, row) => (
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-full bg-brand-800 flex items-center justify-center
                       font-display font-bold text-brand-300 text-xs shrink-0"
          >
            {v?.[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <p className="font-semibold text-white text-sm leading-none">{v}</p>
            <p className="text-xs text-muted mt-0.5">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'phone',
      label: 'Phone',
      render: (v) => v || <span className="text-muted">—</span>,
    },
    {
      key: 'role',
      label: 'Role',
      render: (v) => <StatusBadge status={v} label={roleLabel(v)} />,
    },
    {
      key: 'status',
      label: 'Status',
      render: (v) => <StatusBadge status={v || 'active'} dot />,
    },
    {
      key: 'createdAt',
      label: 'Joined',
      render: (v) => formatDate(v),
    },
    {
      key: 'actions',
      label: '',
      className: 'text-right',
      render: (_, row) => (
        <div className="flex items-center justify-end gap-2">
          <Button size="sm" variant="ghost" onClick={() => openView(row)}>
            View
          </Button>
          <Button size="sm" variant="secondary" onClick={() => openEdit(row)}>
            Edit
          </Button>
          <Button
            size="sm"
            variant={row.status === 'active' ? 'outline' : 'primary'}
            onClick={() => toggleStatus(row)}
          >
            {row.status === 'active' ? 'Deactivate' : 'Activate'}
          </Button>
          <Button size="sm" variant="danger" onClick={() => openDelete(row)}>
            Delete
          </Button>
        </div>
      ),
    },
  ]

  // ── Summary counts ─────────────────────────────────────────────────────────
  const counts = {
    all:    users.length,
    admin:  users.filter((u) => u.role === 'admin').length,
    owner:  users.filter((u) => u.role === 'owner').length,
    tenant: users.filter((u) => u.role === 'tenant').length,
  }

  // ── Shared form fields (used in create + edit modals) ─────────────────────
  const UserFormFields = ({ isCreate }) => (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Full Name"
          placeholder="Jane Doe"
          value={form.name}
          onChange={set('name')}
          error={formErrors.name}
        />
        <Input
          label="Phone"
          placeholder="+91 98765 43210"
          value={form.phone}
          onChange={set('phone')}
        />
      </div>

      <Input
        label="Email"
        type="email"
        placeholder="jane@example.com"
        value={form.email}
        onChange={set('email')}
        error={formErrors.email}
      />

      <Input
        label={isCreate ? 'Password' : 'New Password (leave blank to keep current)'}
        type="password"
        placeholder={isCreate ? 'Min. 6 characters' : 'Leave blank to keep unchanged'}
        value={form.password}
        onChange={set('password')}
        error={formErrors.password}
      />

      {/* Role */}
      <div>
        <label className="text-xs font-display font-semibold text-gray-400 tracking-wide uppercase mb-2 block">
          Role
        </label>
        <div className="flex gap-2">
          {ROLES.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setForm((f) => ({ ...f, role: r }))}
              className={[
                'flex-1 py-2.5 rounded-xl text-xs font-display font-semibold capitalize transition-all',
                form.role === r
                  ? 'bg-brand-600 text-white border border-brand-500'
                  : 'bg-surface border border-surface-border text-gray-400 hover:border-brand-700 hover:text-white',
              ].join(' ')}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Status (edit only) */}
      {!isCreate && (
        <div>
          <label className="text-xs font-display font-semibold text-gray-400 tracking-wide uppercase mb-2 block">
            Status
          </label>
          <div className="flex gap-2">
            {STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setForm((f) => ({ ...f, status: s }))}
                className={[
                  'flex-1 py-2.5 rounded-xl text-xs font-display font-semibold capitalize transition-all',
                  form.status === s
                    ? 'bg-brand-600 text-white border border-brand-500'
                    : 'bg-surface border border-surface-border text-gray-400 hover:border-brand-700 hover:text-white',
                ].join(' ')}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col gap-6">

      {/* Page header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display font-bold text-white text-2xl">Users</h1>
          <p className="text-muted text-sm mt-0.5">
            {counts.all} total · {counts.admin} admins · {counts.owner} owners · {counts.tenant} tenants
          </p>
        </div>
        <Button onClick={openCreate}>+ Add User</Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          placeholder="Search by name, email or phone…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          wrapperClass="flex-1"
        />
        <div className="flex gap-2 flex-wrap">
          {['all', ...ROLES].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={[
                'px-3 py-2 rounded-xl text-xs font-display font-semibold capitalize transition-all',
                roleFilter === r
                  ? 'bg-brand-600 text-white'
                  : 'bg-surface-card border border-surface-border text-gray-400 hover:text-white',
              ].join(' ')}
            >
              {r === 'all' ? `All (${counts.all})` : `${roleLabel(r)} (${counts[r]})`}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <PageLoader />
      ) : (
        <Table
          columns={columns}
          data={filtered}
          emptyMessage="No users match your search"
          rowKey="_id"
        />
      )}

      {/* ── Create Modal ──────────────────────────────────────────────────── */}
      <Modal
        open={modalMode === 'create'}
        onClose={closeModal}
        title="Add New User"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>Cancel</Button>
            <Button loading={saving} onClick={handleCreate}>Create User</Button>
          </>
        }
      >
        <form onSubmit={handleCreate}>
          <UserFormFields isCreate />
        </form>
      </Modal>

      {/* ── Edit Modal ────────────────────────────────────────────────────── */}
      <Modal
        open={modalMode === 'edit'}
        onClose={closeModal}
        title="Edit User"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>Cancel</Button>
            <Button loading={saving} onClick={handleEdit}>Save Changes</Button>
          </>
        }
      >
        <form onSubmit={handleEdit}>
          <UserFormFields isCreate={false} />
        </form>
      </Modal>

      {/* ── View Modal ────────────────────────────────────────────────────── */}
      <Modal
        open={modalMode === 'view'}
        onClose={closeModal}
        title="User Details"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>Close</Button>
            <Button onClick={() => { closeModal(); openEdit(selectedUser) }}>Edit</Button>
          </>
        }
      >
        {selectedUser && (
          <div className="flex flex-col gap-5">
            {/* Avatar + name */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-brand-800 flex items-center justify-center
                              font-display font-bold text-brand-300 text-xl shrink-0">
                {selectedUser.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <div>
                <p className="font-display font-bold text-white text-lg leading-tight">
                  {selectedUser.name}
                </p>
                <StatusBadge status={selectedUser.role} label={roleLabel(selectedUser.role)} />
              </div>
            </div>

            <hr className="border-surface-border" />

            {/* Detail grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Email',  value: selectedUser.email },
                { label: 'Phone',  value: selectedUser.phone || '—' },
                { label: 'Status', value: <StatusBadge status={selectedUser.status || 'active'} dot /> },
                { label: 'Joined', value: formatDate(selectedUser.createdAt) },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs text-muted mb-0.5">{label}</p>
                  <div className="text-sm font-semibold text-white">{value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* ── Delete Confirm Modal ──────────────────────────────────────────── */}
      <Modal
        open={modalMode === 'delete'}
        onClose={closeModal}
        title="Delete User"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>Cancel</Button>
            <Button variant="danger" loading={saving} onClick={handleDelete}>
              Yes, Delete
            </Button>
          </>
        }
      >
        {selectedUser && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-red-900/20 border border-red-800/30">
              <span className="text-2xl">⚠️</span>
              <div>
                <p className="text-sm font-semibold text-white">
                  Delete <span className="text-red-400">{selectedUser.name}</span>?
                </p>
                <p className="text-xs text-muted mt-0.5">
                  This action cannot be undone. All data associated with this user will be permanently removed.
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}