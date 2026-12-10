/** DELIVERY PREVIEW CONFIG — edit the placeholder rates and working days here. */
export type DeliveryMethod = 'standard' | 'express';
export type DeliveryRate = {
  /** Delivery charge in the active market's currency, not converted between markets. */
  price: number;
  /** Estimated working-day range, displayed verbatim; placeholder, not a guarantee. */
  days: string;
};
type RegionRates = Record<DeliveryMethod, DeliveryRate>;
export type DeliveryConfig = {
  MY: { westMalaysia: RegionRates; eastMalaysia: RegionRates };
  SG: { singapore: RegionRates };
  freeShippingThreshold: number | null;
};

export const delivery: DeliveryConfig = {
  // Malaysia rates are in RM.
  MY: {
    // Default region, including when the address state is not yet selected.
    westMalaysia: {
      standard: { price: 12, days: '3-5' }, // Standard charge (RM) and working days.
      express: { price: 22, days: '1-2' }, // Express charge (RM) and working days.
    },
    // Used for Sabah, Sarawak and Labuan.
    eastMalaysia: {
      standard: { price: 18, days: '5-7' }, // Standard charge (RM) and working days.
      express: { price: 32, days: '3-4' }, // Express charge (RM) and working days.
    },
  },
  // Singapore rates are in S$; the Malaysian address state is ignored.
  SG: {
    singapore: {
      standard: { price: 9, days: '3-5' }, // Standard charge (S$) and working days.
      express: { price: 18, days: '2-3' }, // Express charge (S$) and working days.
    },
  },
  // null disables ALL free-shipping copy. A non-negative number is a bag-subtotal
  // threshold in the active currency, applying to Standard only, never Express.
  freeShippingThreshold: null,
};
