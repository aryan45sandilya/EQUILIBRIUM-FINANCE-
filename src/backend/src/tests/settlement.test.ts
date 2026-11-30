import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  from: vi.fn(),
  emit: vi.fn(),
}));

vi.mock('../lib/supabase', () => ({ supabase: { from: mocks.from } }));
vi.mock('../socket', () => ({ emitToGroup: mocks.emit }));

import { createSettlement, getGroupSettlements } from '../services/settlement.service.ts';

function query(result: { data: unknown; error?: unknown }) {
  return {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    insert: vi.fn().mockReturnThis(),
    single: vi.fn().mockResolvedValue(result),
    maybeSingle: vi.fn().mockResolvedValue(result),
    order: vi.fn().mockResolvedValue(result),
  };
}

beforeEach(() => {
  vi.resetAllMocks();
});

describe('settlement group access', () => {
  it('denies nonmember reads before accessing settlements', async () => {
    const membership = query({ data: null });
    mocks.from.mockReturnValueOnce(membership);
    await expect(getGroupSettlements('other-group', 'outsider')).rejects.toMatchObject({ statusCode: 403 });
    expect(membership.eq).toHaveBeenCalledWith('group_id', 'other-group');
    expect(membership.eq).toHaveBeenCalledWith('user_id', 'outsider');
    expect(mocks.from).toHaveBeenCalledTimes(1);
    expect(mocks.from).toHaveBeenCalledWith('group_members');
  });

  it('returns group settlements for an authorized member', async () => {
    const rows = [{ id: 'settlement-1' }];
    const settlements = query({ data: rows });
    mocks.from.mockReturnValueOnce(query({ data: { id: 'membership-1' } })).mockReturnValueOnce(settlements);
    await expect(getGroupSettlements('group-1', 'member-1')).resolves.toEqual(rows);
    expect(settlements.eq).toHaveBeenCalledWith('group_id', 'group-1');
  });

  it('rejects database failures while checking membership', async () => {
    mocks.from.mockReturnValueOnce(query({ data: null, error: { message: 'Database unavailable' } }));
    await expect(getGroupSettlements('group-1', 'member-1')).rejects.toMatchObject({ statusCode: 500 });
    expect(mocks.from).toHaveBeenCalledTimes(1);
  });

  it('surfaces settlement read failures', async () => {
    mocks.from.mockReturnValueOnce(query({ data: { id: 'membership-1' } }))
      .mockReturnValueOnce(query({ data: null, error: { message: 'Database unavailable' } }));
    await expect(getGroupSettlements('group-1', 'member-1')).rejects.toMatchObject({ statusCode: 500 });
  });

  it('rejects a payer outside the requested group', async () => {
    mocks.from.mockReturnValueOnce(query({ data: null }));
    await expect(createSettlement('group-1', 'outsider', 'recipient', 10)).rejects.toMatchObject({ statusCode: 403 });
    expect(mocks.from).toHaveBeenCalledTimes(1);
    expect(mocks.emit).not.toHaveBeenCalled();
  });

  it('rejects a recipient outside the requested group', async () => {
    const recipient = query({ data: null });
    mocks.from.mockReturnValueOnce(query({ data: { id: 'membership-1' } })).mockReturnValueOnce(recipient);
    await expect(createSettlement('group-1', 'payer', 'outsider', 10)).rejects.toMatchObject({ statusCode: 403 });
    expect(recipient.eq).toHaveBeenCalledWith('group_id', 'group-1');
    expect(recipient.eq).toHaveBeenCalledWith('user_id', 'outsider');
    expect(mocks.from).toHaveBeenCalledTimes(2);
    expect(mocks.emit).not.toHaveBeenCalled();
  });

  it('creates and broadcasts a settlement for two members', async () => {
    const row = { id: 'settlement-1' };
    const settlements = query({ data: row });
    mocks.from.mockReturnValueOnce(query({ data: { id: 'payer-membership' } }))
      .mockReturnValueOnce(query({ data: { id: 'recipient-membership' } }))
      .mockReturnValueOnce(settlements);
    await expect(createSettlement('group-1', 'payer', 'recipient', 10, 'Lunch')).resolves.toEqual(row);
    expect(settlements.insert).toHaveBeenCalledWith({
      group_id: 'group-1', from_id: 'payer', to_id: 'recipient', amount: 10, notes: 'Lunch', status: 'COMPLETED',
    });
    expect(mocks.emit).toHaveBeenCalledWith('group-1', 'settlement:created', row);
  });

  it('rejects invalid amounts and self-payment before querying', async () => {
    for (const amount of [0, -1, NaN, Infinity]) {
      await expect(createSettlement('group-1', 'payer', 'recipient', amount)).rejects.toMatchObject({ statusCode: 400 });
    }
    await expect(createSettlement('group-1', 'payer', 'payer', 10)).rejects.toMatchObject({ statusCode: 400 });
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it('does not broadcast a failed insert', async () => {
    mocks.from.mockReturnValueOnce(query({ data: { id: 'payer-membership' } }))
      .mockReturnValueOnce(query({ data: { id: 'recipient-membership' } }))
      .mockReturnValueOnce(query({ data: null, error: { message: 'Insert failed' } }));
    await expect(createSettlement('group-1', 'payer', 'recipient', 10)).rejects.toMatchObject({ statusCode: 500 });
    expect(mocks.emit).not.toHaveBeenCalled();
  });
});
