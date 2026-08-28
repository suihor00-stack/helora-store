import { useState, type FormEvent } from 'react';
import { ArrowRight, X } from 'lucide-react';

import { startCheckout, type CheckoutItem } from '@/lib/checkout';

type Props = {
  open: boolean;
  onClose: () => void;
  items: CheckoutItem[];
  total: string;
  itemCount: number;
};

const FIELDS = [
  { name: 'email',      label: 'Email',          type: 'email', required: true,  autoComplete: 'email',           full: true  },
  { name: 'full_name',  label: 'Full name',      type: 'text',  required: true,  autoComplete: 'name',            full: true  },
  { name: 'phone',      label: 'Phone',          type: 'tel',   required: false, autoComplete: 'tel',             full: false },
  { name: 'postcode',   label: 'Postcode',       type: 'text',  required: false, autoComplete: 'postal-code',     full: false },
  { name: 'address',    label: 'Address',        type: 'text',  required: false, autoComplete: 'street-address',  full: true  },
  { name: 'city_state', label: 'City / State',   type: 'text',  required: false, autoComplete: 'address-level2',  full: true  },
] as const;

export function CheckoutDrawer({ open, onClose, items, total, itemCount }: Props) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    const data = Object.fromEntries(
      new FormData(event.currentTarget).entries(),
    ) as Record<string, string>;

    if (!data.email?.trim() || !data.full_name?.trim()) {
      setError('Please give us an email and a name so we can reach you.');
      return;
    }

    setBusy(true);
    try {
      // Stripe takes it from here — the order and its prices are worked out
      // inside Supabase, not in this browser.
      const { url } = await startCheckout(data, items);
      window.location.href = url;
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <div className="bag-layer" role="dialog" aria-modal="true" data-testid="dialog-checkout">
      <button
        className="bag-scrim"
        type="button"
        aria-label="Close checkout"
        onClick={onClose}
        data-testid="button-close-checkout-scrim"
      />
      <aside className="bag-drawer checkout-drawer">
        <div className="bag-header">
          <div>
            <p className="eyebrow">Almost there</p>
            <h2>
              Checkout <span>({itemCount})</span>
            </h2>
          </div>
          <button className="modal-close" type="button" onClick={onClose} aria-label="Close checkout">
            <X size={16} />
          </button>
        </div>

        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="checkout-fields">
            {FIELDS.map((field) => (
              <label
                key={field.name}
                className={field.full ? 'checkout-field checkout-field-full' : 'checkout-field'}
              >
                <span>
                  {field.label}
                  {field.required ? ' *' : ''}
                </span>
                <input
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  autoComplete={field.autoComplete}
                  data-testid={`input-${field.name}`}
                />
              </label>
            ))}
          </div>

          {error ? (
            <p className="checkout-error" role="alert" data-testid="text-checkout-error">
              {error}
            </p>
          ) : null}

          <div className="bag-summary">
            <div>
              <span>Total</span>
              <strong>{total}</strong>
            </div>
            <p>
              You&rsquo;ll choose how to pay on Stripe&rsquo;s secure page — card, online banking
              or e-wallet. Your card details never touch this site.
            </p>
            <button
              className="dark-button checkout-button"
              type="submit"
              disabled={busy}
              data-testid="button-pay"
            >
              {busy ? 'Taking you to payment…' : 'Continue to payment'} <ArrowRight size={16} />
            </button>
          </div>
        </form>
      </aside>
    </div>
  );
}
