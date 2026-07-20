import { useRef, useState, type FormEvent, type JSX } from 'react'
import type { VendorItem } from '@renderer/types/VendorConstructs'
import './ItemSelector.css'

interface ItemRow extends VendorItem {
  id: number
}

export interface ItemSelectorProps {
  onOrder?: (items: VendorItem[]) => void | Promise<void>
}

const createEmptyRow = (id: number): ItemRow => ({
  id,
  itemURL: '',
  itemQuantity: 1,
  skip: false
})

function PlusIcon(): JSX.Element {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="17"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="17"
    >
      <line x1="12" x2="12" y1="5" y2="19" />
      <line x1="5" x2="19" y1="12" y2="12" />
    </svg>
  )
}

function TrashIcon(): JSX.Element {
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
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6 18 20a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </svg>
  )
}

function ItemSelector({ onOrder }: ItemSelectorProps): JSX.Element {
  const nextRowId = useRef(2)
  const [rows, setRows] = useState<ItemRow[]>([createEmptyRow(1)])
  const [isOrdering, setIsOrdering] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const updateRow = (id: number, values: Partial<VendorItem>): void => {
    setRows((currentRows) =>
      currentRows.map((row) => (row.id === id ? { ...row, ...values } : row))
    )
  }

  const addRow = (): void => {
    setRows((currentRows) => [...currentRows, createEmptyRow(nextRowId.current++)])
  }

  const removeRow = (id: number): void => {
    setRows((currentRows) =>
      currentRows.length === 1 ? currentRows : currentRows.filter((row) => row.id !== id)
    )
  }

  const allRowsComplete = rows.every(
    (row) =>
      row.itemURL.trim().length > 0 && Number.isFinite(row.itemQuantity) && row.itemQuantity > 0
  )

  const handleOrder = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault()

    if (!allRowsComplete || isOrdering) return

    setIsOrdering(true)
    setErrorMessage(null)

    try {
      const items: VendorItem[] = rows.map(({ itemURL, itemQuantity, skip }) => ({
        itemURL: itemURL.trim(),
        itemQuantity,
        skip
      }))

      await onOrder?.(items)
    } catch (error) {
      const reason = error instanceof Error ? error.message : 'Unknown error'
      setErrorMessage(`Unable to place order: ${reason}`)
    } finally {
      setIsOrdering(false)
    }
  }

  return (
    <section className="item-selector" aria-labelledby="item-selector-title">
      <header className="item-selector__header">
        <div>
          <p className="item-selector__eyebrow">Recurring pickup</p>
          <h2 id="item-selector-title">Build your order</h2>
          <p className="item-selector__description">
            Add the item links and quantities you want AutoOrder to process.
          </p>
        </div>
        <span className="item-selector__count">
          {rows.length} {rows.length === 1 ? 'item' : 'items'}
        </span>
      </header>

      {errorMessage && (
        <p className="item-selector__error" role="alert">
          {errorMessage}
        </p>
      )}

      <form onSubmit={(event) => void handleOrder(event)}>
        <div className="item-selector__table-wrapper">
          <table className="item-table">
            <thead>
              <tr>
                <th scope="col">Item URL</th>
                <th scope="col">Quantity</th>
                <th scope="col">Skip</th>
                <th scope="col">
                  <span className="visually-hidden">Row actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.id}>
                  <td>
                    <label className="visually-hidden" htmlFor={`item-url-${row.id}`}>
                      Item URL for row {index + 1}
                    </label>
                    <input
                      required
                      className="item-table__url"
                      id={`item-url-${row.id}`}
                      name={`items[${index}].itemURL`}
                      placeholder="https://vendor.com/item"
                      type="url"
                      value={row.itemURL}
                      onChange={(event) =>
                        updateRow(row.id, { itemURL: event.currentTarget.value })
                      }
                    />
                  </td>
                  <td>
                    <label className="visually-hidden" htmlFor={`item-quantity-${row.id}`}>
                      Quantity for row {index + 1}
                    </label>
                    <input
                      required
                      className="item-table__quantity"
                      id={`item-quantity-${row.id}`}
                      min="1"
                      name={`items[${index}].itemQuantity`}
                      step="1"
                      type="number"
                      value={Number.isNaN(row.itemQuantity) ? '' : row.itemQuantity}
                      onChange={(event) =>
                        updateRow(row.id, { itemQuantity: event.currentTarget.valueAsNumber })
                      }
                    />
                  </td>
                  <td>
                    <label className="item-table__checkbox" htmlFor={`item-skip-${row.id}`}>
                      <input
                        checked={row.skip}
                        id={`item-skip-${row.id}`}
                        name={`items[${index}].skip`}
                        type="checkbox"
                        onChange={(event) =>
                          updateRow(row.id, { skip: event.currentTarget.checked })
                        }
                      />
                      <span>Skip</span>
                    </label>
                  </td>
                  <td>
                    <button
                      aria-label={`Remove item row ${index + 1}`}
                      className="item-table__remove"
                      disabled={rows.length === 1 || isOrdering}
                      title={rows.length === 1 ? 'At least one item is required' : 'Remove item'}
                      type="button"
                      onClick={() => removeRow(row.id)}
                    >
                      <TrashIcon />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <footer className="item-selector__footer">
          <button
            className="item-selector__add"
            disabled={isOrdering}
            type="button"
            onClick={addRow}
          >
            <PlusIcon />
            Add item
          </button>
          <button
            className="item-selector__order"
            disabled={!allRowsComplete || isOrdering}
            type="submit"
          >
            {isOrdering ? 'Ordering…' : 'Order'}
          </button>
        </footer>
      </form>
    </section>
  )
}

export default ItemSelector
