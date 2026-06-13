/**
 * Metric Name Mappings
 *
 * Display names for sales metrics, used across UI components and the server.
 */

/** Full display names (e.g. "Total Revenue") — used in the metric selector and report text */
export const metricDisplayNames: Record<string, string> = {
    revenue: 'Total Revenue',
    orders: 'Total Orders',
    aov: 'Average Order Value',
    conversion: 'Conversion Rate',
    clv: 'Customer Lifetime Value',
    growth: 'Growth Rate',
    returns: 'Return Rate',
    cart_value: 'Average Cart Value',
    new_customers: 'New Customers',
    repeat_rate: 'Repeat Purchase Rate',
};

/** Short display names (e.g. "Revenue") — used in charts and compact UI */
export const metricShortNames: Record<string, string> = {
    revenue: 'Revenue',
    orders: 'Orders',
    aov: 'AOV',
    conversion: 'Conversion Rate',
    clv: 'CLV',
    growth: 'Growth Rate',
    returns: 'Return Rate',
    cart_value: 'Cart Value',
    new_customers: 'New Customers',
    repeat_rate: 'Repeat Rate',
};

export const metricConfig: Record<string, { unit: string; prefix: string; multiplier: number }> = {
    revenue: { unit: '', prefix: '₹', multiplier: 100000 },
    orders: { unit: ' orders', prefix: '', multiplier: 1000 },
    aov: { unit: '', prefix: '₹', multiplier: 2000 },
    conversion: { unit: '%', prefix: '', multiplier: 3 },
    clv: { unit: '', prefix: '₹', multiplier: 50000 },
    growth: { unit: '%', prefix: '', multiplier: 5 },
    returns: { unit: '%', prefix: '', multiplier: 2 },
    cart_value: { unit: '', prefix: '₹', multiplier: 3000 },
    new_customers: { unit: ' customers', prefix: '', multiplier: 500 },
    repeat_rate: { unit: '%', prefix: '', multiplier: 25 }
};
