import { useState } from 'react'
import { toast } from 'react-hot-toast'
import useRentals from '../hooks/useRentals'
import useAuth from '../hooks/useAuth'
import { approveRental, rejectRental, cancelRental } from '../api/rentals'
import Table from '../components/ui/Table'
import StatusBadge from '../components/ui/StatusBadge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import { formatDate } from '../utils/formatDate'
import { formatCurrency } from '../utils/formatCurrency'

export default function RentalRequests() {
  const { isTenant } = useAuth()
  const { rentals, loading, refetch } = useRentals({ myOnly: isTenant })
  const [selected,  setSelected]  = useState(null)
  const [rejectMsg, setRejectMsg] = useState('')
  const [actLoading, setActLoading] = useState(false)

  const handleApprove = async (id) => {
    setActLoading(true)
    try {
      await approveRental(id)
      toast.success('Request approved')
      refetch()
    } catch { toast.error('Failed to approve') }
    finally { setActLoading(false) }
  }

  const handleReject = async () => {
    setActLoading(true)
    try {
      await rejectRental(selected._id, rejectMsg)
      toast.success('Request rejected')
      setSelected(null)
      refetch()
    } catch { toast.error('Failed to reject') }
    finally { setActLoading(false) }
  }

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this request?')) return
    try {
      await cancelRental(id)
      toast.success('Request cancelled')
      refetch()
    } catch { toast.error('Failed to cancel') }
  }

  const columns = [
    { key: 'property',   label: 'Property',   render: (_, r) => <span className="font-semibold text-white">{r.property?.title || '—'}</span> },
    { key: 'tenant',     label: 'Tenant',     render: (_, r) => r.tenant?.name || '—' },
    { key: 'moveInDate', label: 'Move-in',    render: (v) => formatDate(v) },
    { key: 'duration',   label: 'Duration',   render: (v) => v ? `${v} mo` : '—' },
    { key: 'rent',       label: 'Rent',       render: (_, r) => formatCurrency(r.property?.rent) },
    { key: 'status',     label: 'Status',     render: (v) => <StatusBadge status={v} dot /> },
    {
      key: 'actions', label: '', render: (_, row) => (
        <div className="flex items-center gap-2">
          {!isTenant && row.status === 'pending' && (
            <>
              <Button size="sm" onClick={() => handleApprove(row._id)} loading={actLoading}>Approve</Button>
              <Button size="sm" variant="danger" onClick={() => setSelected(row)}>Reject</Button>
            </>
          )}
          {isTenant && row.status === 'pending' && (
            <Button size="sm" variant="danger" onClick={() => handleCancel(row._id)}>Cancel</Button>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display font-bold text-white text-2xl">
          {isTenant ? 'My Rental Requests' : 'Rental Requests'}
        </h1>
        <p className="text-muted text-sm mt-0.5">{rentals.length} total requests</p>
      </div>

      <Table columns={columns} data={rentals} loading={loading} emptyMessage="No rental requests found" />

      {/* Reject modal */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title="Reject Request"
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>Cancel</Button>
            <Button variant="danger" loading={actLoading} onClick={handleReject}>Reject</Button>
          </>
        }
      >
        <p className="text-sm text-muted mb-4">Provide a reason for rejection (optional):</p>
        <textarea
          rows={3}
          className="input-base resize-none w-full"
          placeholder="Reason…"
          value={rejectMsg}
          onChange={(e) => setRejectMsg(e.target.value)}
        />
      </Modal>
    </div>
  )
}