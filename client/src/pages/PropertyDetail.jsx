import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { getPropertyById, deleteProperty } from '../api/properties'
import { requestRental } from '../api/rentals'
import useAuth from '../hooks/useAuth'
import StatusBadge from '../components/ui/StatusBadge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Input from '../components/ui/Input'
import { PageLoader } from '../components/ui/Loader'
import { formatCurrency } from '../utils/formatCurrency'
import { formatDate } from '../utils/formatDate'
import placeholder from '../assets/placeholder.png'

export default function PropertyDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAdmin, isOwner, isTenant, user } = useAuth()
  const [property, setProperty] = useState(null)
  const [loading,  setLoading]  = useState(true)
  const [showRequest, setShowRequest] = useState(false)
  const [reqForm, setReqForm] = useState({ moveInDate: '', duration: '12', message: '' })
  const [reqLoading, setReqLoading] = useState(false)

  useEffect(() => {
    getPropertyById(id)
      .then(setProperty)
      .catch(() => toast.error('Property not found'))
      .finally(() => setLoading(false))
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm('Delete this property?')) return
    try {
      await deleteProperty(id)
      toast.success('Property deleted')
      navigate('/properties')
    } catch {
      toast.error('Failed to delete property')
    }
  }

  const handleRequest = async (e) => {
    e.preventDefault()
    setReqLoading(true)
    try {
      await requestRental(id, reqForm)
      toast.success('Rental request sent!')
      setShowRequest(false)
    } catch (err) {
      toast.error(err?.message || 'Failed to send request')
    } finally {
      setReqLoading(false)
    }
  }

  if (loading) return <PageLoader />
  if (!property) return <div className="text-center py-20 text-muted">Property not found</div>

  const isMyProperty = isOwner && property.owner === user?._id

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6">
      {/* Back */}
      <button onClick={() => navigate(-1)} className="text-muted hover:text-white text-sm flex items-center gap-1 w-fit">
        ← Back to Properties
      </button>

      {/* Hero image */}
      <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80 bg-surface">
        <img
          src={property.images?.[0] || placeholder}
          alt={property.title}
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = placeholder }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-card/80 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-end justify-between">
            <div>
              <h1 className="font-display font-bold text-white text-2xl">{property.title}</h1>
              <p className="text-gray-300 text-sm">📍 {property.address}, {property.city}</p>
            </div>
            <StatusBadge status={property.status || 'available'} dot />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Details */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          <div className="card p-5">
            <h2 className="font-display font-semibold text-white mb-4">Property Details</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { label: 'Type',       value: property.type || 'Residential' },
                { label: 'BHK',        value: property.bhk ? `${property.bhk} BHK` : '—' },
                { label: 'Area',       value: property.area ? `${property.area} sq ft` : '—' },
                { label: 'Furnished',  value: property.furnished || '—' },
                { label: 'Listed On',  value: formatDate(property.createdAt) },
                { label: 'State',      value: property.state || '—' },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-muted mb-0.5">{item.label}</p>
                  <p className="text-sm font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {property.description && (
            <div className="card p-5">
              <h2 className="font-display font-semibold text-white mb-3">Description</h2>
              <p className="text-sm text-gray-400 leading-relaxed">{property.description}</p>
            </div>
          )}
        </div>

        {/* Pricing sidebar */}
        <div className="flex flex-col gap-4">
          <div className="card p-5">
            <p className="text-xs text-muted mb-1">Monthly Rent</p>
            <p className="font-display font-bold text-brand-400 text-3xl">{formatCurrency(property.rent)}</p>
            {property.deposit && (
              <p className="text-xs text-muted mt-1">Deposit: {formatCurrency(property.deposit)}</p>
            )}

            <hr className="border-surface-border my-4" />

            {isTenant && property.status === 'available' && (
              <Button className="w-full" onClick={() => setShowRequest(true)}>
                Request Rental
              </Button>
            )}

            {(isAdmin || isMyProperty) && (
              <div className="flex flex-col gap-2">
                <Button variant="secondary" className="w-full" onClick={() => navigate(`/properties/${id}/edit`)}>
                  Edit Property
                </Button>
                <Button variant="danger" className="w-full" onClick={handleDelete}>
                  Delete
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Request Modal */}
      <Modal
        open={showRequest}
        onClose={() => setShowRequest(false)}
        title="Send Rental Request"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowRequest(false)}>Cancel</Button>
            <Button loading={reqLoading} onClick={handleRequest}>Send Request</Button>
          </>
        }
      >
        <form className="flex flex-col gap-4">
          <Input label="Move-in Date" type="date" value={reqForm.moveInDate}
                 onChange={(e) => setReqForm(f => ({ ...f, moveInDate: e.target.value }))} />
          <div>
            <label className="text-xs font-display font-semibold text-gray-400 tracking-wide uppercase mb-2 block">
              Duration (months)
            </label>
            <select className="input-base" value={reqForm.duration}
                    onChange={(e) => setReqForm(f => ({ ...f, duration: e.target.value }))}>
              {['6','11','12','18','24','36'].map(d => <option key={d} value={d}>{d} months</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-display font-semibold text-gray-400 tracking-wide uppercase mb-2 block">
              Message (optional)
            </label>
            <textarea rows={3} className="input-base resize-none" placeholder="Any note to the owner…"
                      value={reqForm.message}
                      onChange={(e) => setReqForm(f => ({ ...f, message: e.target.value }))} />
          </div>
        </form>
      </Modal>
    </div>
  )
}