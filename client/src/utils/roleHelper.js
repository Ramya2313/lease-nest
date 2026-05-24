export const ROLES = {
  ADMIN:  'admin',
  OWNER:  'owner',
  TENANT: 'tenant',
}

export const isAdmin  = (user) => user?.role === ROLES.ADMIN
export const isOwner  = (user) => user?.role === ROLES.OWNER
export const isTenant = (user) => user?.role === ROLES.TENANT

export const isAdminOrOwner = (user) => isAdmin(user) || isOwner(user)

/**
 * Returns a human-readable label for a role
 */
export const roleLabel = (role) => {
  const map = {
    [ROLES.ADMIN]:  'Admin',
    [ROLES.OWNER]:  'Owner',
    [ROLES.TENANT]: 'Tenant',
  }
  return map[role] || role || 'Unknown'
}

/**
 * Returns nav links visible to a given role
 */
export const getNavLinks = (role) => {
  const base = [
    { path: '/dashboard',   label: 'Dashboard',        icon: 'grid' },
    { path: '/properties',  label: 'Properties',        icon: 'building' },
    { path: '/notifications', label: 'Notifications',   icon: 'bell' },
    { path: '/settings',    label: 'Settings',           icon: 'settings' },
  ]

  const adminLinks = [
    { path: '/rental-requests', label: 'Rental Requests', icon: 'file-text' },
    { path: '/tenants',         label: 'Tenants',          icon: 'users' },
    { path: '/owners',          label: 'Owners',           icon: 'user-check' },
    { path: '/leases',          label: 'Leases',           icon: 'clipboard' },
    { path: '/payments',        label: 'Payments',         icon: 'credit-card' },
    { path: '/reports',         label: 'Reports',          icon: 'bar-chart' },
    { path: '/users',           label: 'Users',            icon: 'shield' },
  ]

  const ownerLinks = [
    { path: '/properties/add',  label: 'Add Property',     icon: 'plus-circle' },
    { path: '/rental-requests', label: 'Rental Requests',  icon: 'file-text' },
    { path: '/leases',          label: 'Leases',           icon: 'clipboard' },
    { path: '/payments',        label: 'Payments',         icon: 'credit-card' },
  ]

  const tenantLinks = [
    { path: '/rental-requests', label: 'My Requests',      icon: 'file-text' },
    { path: '/leases',          label: 'My Lease',         icon: 'clipboard' },
    { path: '/pay-rent',        label: 'Pay Rent',         icon: 'credit-card' },
    { path: '/payments',        label: 'Payment History',  icon: 'list' },
  ]

  if (role === ROLES.ADMIN)  return [...base.slice(0, 2), ...adminLinks, ...base.slice(2)]
  if (role === ROLES.OWNER)  return [...base.slice(0, 2), ...ownerLinks, ...base.slice(2)]
  if (role === ROLES.TENANT) return [...base.slice(0, 2), ...tenantLinks, ...base.slice(2)]
  return base
}