import { useState, type JSX } from 'react'
import { vendors } from '../data/vendors'
import type { Vendor } from '@renderer/types/VendorConstructs'
import ItemSelector from './ItemSelector'
import './LoginSelector.css'

type ConnectionStatus = 'connected' | 'disconnected'
type VendorActionName = 'login' | 'logout'

interface PendingAction {
  vendorId: string
  action: VendorActionName
}

function StatusIcon({ status }: { status: ConnectionStatus }): JSX.Element {
  if (status === 'connected') {
    return (
      <svg
        aria-hidden="true"
        className="vendor-status__icon"
        fill="none"
        height="20"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width="20"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    )
  }

  return (
    <svg
      aria-hidden="true"
      className="vendor-status__icon"
      fill="none"
      height="20"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="20"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="15" x2="9" y1="9" y2="15" />
      <line x1="9" x2="15" y1="9" y2="15" />
    </svg>
  )
}

function ActionIcon({ action }: { action: VendorActionName }): JSX.Element {
  const arrow =
    action === 'login' ? (
      <polyline points="10 17 15 12 10 7" />
    ) : (
      <polyline points="14 17 9 12 14 7" />
    )

  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="17"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="17"
    >
      <path d="M19 21h-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      {arrow}
      <line
        x1={action === 'login' ? '15' : '9'}
        x2={action === 'login' ? '3' : '21'}
        y1="12"
        y2="12"
      />
    </svg>
  )
}

const initialStatuses = Object.fromEntries(
  vendors.map((vendor) => [vendor.id, 'disconnected' as const])
)

function LoginSelector(): JSX.Element {
  const [statuses, setStatuses] = useState<Record<string, ConnectionStatus>>(initialStatuses)
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [showItemSelector, setShowItemSelector] = useState(false)

  const runAction = async (vendor: Vendor, action: VendorActionName): Promise<void> => {
    setPendingAction({ vendorId: vendor.id, action })
    setErrorMessage(null)

    try {
      if (action === 'login') {
        await vendor.loginAction()
      } else {
        await vendor.logoutAction()
      }

      setStatuses((currentStatuses) => ({
        ...currentStatuses,
        [vendor.id]: action === 'login' ? 'connected' : 'disconnected'
      }))
    } catch (error) {
      const reason = error instanceof Error ? error.message : 'Unknown error'
      setErrorMessage(`${vendor.name} ${action} failed: ${reason}`)
    } finally {
      setPendingAction(null)
    }
  }

  const allConnectionsMade = vendors.every((vendor) => statuses[vendor.id] === 'connected')

  if (showItemSelector) {
    return <ItemSelector />
  }

  return (
    <section className="vendor-selector" aria-labelledby="vendor-selector-title">
      <header className="vendor-selector__header">
        <div>
          <p className="vendor-selector__eyebrow">Vendor accounts</p>
          <h2 id="vendor-selector-title">Connections</h2>
          <p className="vendor-selector__description">
            Connect the stores you want AutoOrder to manage.
          </p>
        </div>
        <span className="vendor-selector__count">{vendors.length} vendors</span>
      </header>

      {errorMessage && (
        <p className="vendor-selector__error" role="alert">
          {errorMessage}
        </p>
      )}

      <div className="vendor-selector__table-wrapper">
        <table className="vendor-table">
          <thead>
            <tr>
              <th scope="col">Vendor</th>
              <th scope="col">Login status</th>
              <th scope="col">Login</th>
              <th scope="col">Logout</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((vendor) => {
              const status = statuses[vendor.id] ?? 'disconnected'
              const isPending = pendingAction?.vendorId === vendor.id
              const isLoggingIn = isPending && pendingAction.action === 'login'
              const isLoggingOut = isPending && pendingAction.action === 'logout'

              return (
                <tr key={vendor.id}>
                  <td>
                    <div className="vendor-identity">
                      <img
                        alt=""
                        className="vendor-identity__logo"
                        height="44"
                        src={vendor.logo}
                        width="44"
                      />
                      <span>{vendor.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`vendor-status vendor-status--${status}`}>
                      <StatusIcon status={status} />
                      {status === 'connected' ? 'Connected' : 'Disconnected'}
                    </span>
                  </td>
                  <td>
                    <button
                      aria-label={`Log in to ${vendor.name}`}
                      className="vendor-action vendor-action--login"
                      disabled={status === 'connected' || isPending}
                      type="button"
                      onClick={() => void runAction(vendor, 'login')}
                    >
                      <ActionIcon action="login" />
                      {isLoggingIn ? 'Connecting…' : 'Login'}
                    </button>
                  </td>
                  <td>
                    <button
                      aria-label={`Log out of ${vendor.name}`}
                      className="vendor-action vendor-action--logout"
                      disabled={status === 'disconnected' || isPending}
                      type="button"
                      onClick={() => void runAction(vendor, 'logout')}
                    >
                      <ActionIcon action="logout" />
                      {isLoggingOut ? 'Disconnecting…' : 'Logout'}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <footer className="vendor-selector__footer">
        <p>
          {allConnectionsMade
            ? 'All vendor accounts are connected.'
            : 'Connect every vendor account to continue.'}
        </p>
        <button
          className="vendor-selector__continue"
          disabled={!allConnectionsMade || pendingAction !== null}
          type="button"
          onClick={() => setShowItemSelector(true)}
        >
          Continue to items
          <svg
            aria-hidden="true"
            fill="none"
            height="17"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            width="17"
          >
            <line x1="5" x2="19" y1="12" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </footer>
    </section>
  )
}

export default LoginSelector
