# Group balances and settlement records

The balance simplifier reduces group obligations to net positions and uses a greedy matching step to suggest transfers from debtors to creditors. A suggested transfer is a calculation. A recorded settlement is a separate operation with group membership and amount checks.

When checking an example, establish which users owe money and which are owed money. Apply each suggested transfer to those balances and confirm that the totals reconcile. Review the settlement service separately to see which checks must pass before a group record is stored.

## Source files

- [Debt simplification](../src/backend/src/services/debtSimplification.service.ts)
- [Settlement service](../src/backend/src/services/settlement.service.ts)
- [Settlement route](../src/backend/src/routes/settlement.routes.ts)
