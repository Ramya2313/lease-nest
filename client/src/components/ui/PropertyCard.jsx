import { useNavigate } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import { formatCurrency } from '../../utils/formatCurrency'
import placeholder from '../../assets/placeholder.png'

export default function PropertyCard({ property, onClick }) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (onClick) return onClick(property)
    navigate(`/properties/${property._id || property.id}`)
  }

  return (
    <div
      onClick={handleClick}
      className="card overflow-hidden cursor-pointer group hover:border-brand-700/60
                 hover:shadow-lg hover:shadow-brand-950/50 transition-all duration-200"
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-surface">
        <img
          src={property.images?.[0] || placeholder}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => { e.target.src = placeholder }}
        />
        <div className="absolute top-2 right-2">
          <StatusBadge status={property.status || 'available'} dot />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16
                        bg-gradient-to-t from-surface-card to-transparent" />
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-2">
        <h3 className="font-display font-bold text-white text-base leading-snug
                       group-hover:text-brand-400 transition-colors line-clamp-1">
          {property.title}
        </h3>
        <p className="text-xs text-muted flex items-center gap-1">
          <span>📍</span>
          <span className="line-clamp-1">{property.address || property.location}</span>
        </p>

        <div className="flex items-center justify-between mt-1 pt-3 border-t border-surface-border">
          <div>
            <p className="text-xs text-muted">Monthly Rent</p>
            <p className="font-display font-bold text-brand-400 text-lg leading-none">
              {formatCurrency(property.rent)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted">{property.type || 'Residential'}</p>
            <p className="text-xs text-gray-400">{property.bhk ? `${property.bhk} BHK` : ''}</p>
          </div>
        </div>
      </div>
    </div>
  )
}