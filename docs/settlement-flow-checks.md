# Check settlement permissions and amounts

For the code path behind this check, see the [walkthrough](settlement-flow.md).

1. Use the backend test setup from the existing full-stack guide and run the settlement and debt simplification suites.
2. For a simple example, use starting net balances of -60, -40 and +100 in one currency. Check that the two payments reduce each position to zero and sum to 100.
3. Read the cases for a nonmember, an invalid amount, a self-payment and a valid payment between members. Mark which failures should occur before data is written.

## Expected result

The amount moved should reconcile the net balances. A denied request should not create a settlement. The tests cover group access and amount validation separately from the simplification algorithm.

## References

- [Settlement tests](../src/backend/src/tests/settlement.test.ts)
- [Simplification tests](../src/backend/src/tests/debtSimplification.test.ts)
- [Full-stack setup guide](../docs/full-stack-guide.md)

## Check balances after applying suggestions

For a small worked example, start with two debtors of 40 and 20 and two creditors of 35 and 25 in the same currency. The greedy pass can match 35, then 5, then 20. After each transfer, subtract that amount from the creditor's positive balance and add it to the debtor's negative balance. The remaining sum should be zero after all three transfers. This demonstrates reconciliation for the fixture.

If you change the amounts, repeat the reconciliation before comparing transfer counts. The [implementation](../src/backend/src/services/debtSimplification.service.ts) also rounds and ignores sub-cent residuals.
