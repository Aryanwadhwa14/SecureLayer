export type Role = 'member' | 'admin';

export interface DemoUser {
  id: string;
  tenantId: string;
  role: Role;
  displayName: string;
}

export interface OrderRecord {
  id: string;
  tenantId: string;
  ownerId: string;
  item: string;
  totalCents: number;
  note?: string;
}

const SYNTHETIC_TOKENS: Record<string, DemoUser> = {
  'demo-token-alice': {
    id: 'usr-alice',
    tenantId: 'tenant-alpha',
    role: 'member',
    displayName: 'Alice (Tenant Alpha)'
  },
  'demo-token-charlie': {
    id: 'usr-charlie',
    tenantId: 'tenant-alpha',
    role: 'member',
    displayName: 'Charlie (Tenant Alpha)'
  },
  'demo-token-alice-admin': {
    id: 'usr-alice-admin',
    tenantId: 'tenant-alpha',
    role: 'admin',
    displayName: 'Alice Admin (Tenant Alpha)'
  },
  'demo-token-bob': {
    id: 'usr-bob',
    tenantId: 'tenant-beta',
    role: 'member',
    displayName: 'Bob (Tenant Beta)'
  },
  'demo-token-bob-admin': {
    id: 'usr-bob-admin',
    tenantId: 'tenant-beta',
    role: 'admin',
    displayName: 'Bob Admin (Tenant Beta)'
  }
};

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'ord-101',
    tenantId: 'tenant-alpha',
    ownerId: 'usr-alice',
    item: 'Sample Item A',
    totalCents: 2500
  },
  {
    id: 'ord-102',
    tenantId: 'tenant-alpha',
    ownerId: 'usr-charlie',
    item: 'Sample Item C',
    totalCents: 1800
  },
  {
    id: 'ord-201',
    tenantId: 'tenant-beta',
    ownerId: 'usr-bob',
    item: 'Sample Item B',
    totalCents: 4900
  }
];

let orders: OrderRecord[] = INITIAL_ORDERS.map((o) => ({ ...o }));

export function resetOrdersStore(): void {
  orders = INITIAL_ORDERS.map((o) => ({ ...o }));
}

export function resolveSyntheticToken(token: string): DemoUser | undefined {
  if (!token) {
    return undefined;
  }
  return SYNTHETIC_TOKENS[token];
}

export function findOrderForOwner(
  orderId: string,
  tenantId: string,
  ownerId: string
): OrderRecord | undefined {
  if (!orderId || !tenantId || !ownerId) {
    return undefined;
  }
  return orders.find(
    (order) => order.id === orderId && order.tenantId === tenantId && order.ownerId === ownerId
  );
}

export function createOrderForUser(
  tenantId: string,
  ownerId: string,
  input: { item: string; totalCents: number; note?: string }
): OrderRecord {
  const created: OrderRecord = {
    id: `ord-${orders.length + 101}`,
    tenantId,
    ownerId,
    item: input.item,
    totalCents: input.totalCents,
    ...(input.note !== undefined ? { note: input.note } : {})
  };
  orders.push(created);
  return created;
}

export function countOrdersByTenant(tenantId: string): number {
  if (!tenantId) {
    return 0;
  }
  return orders.filter((order) => order.tenantId === tenantId).length;
}

