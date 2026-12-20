`stillOwed(events)` takes nonzero integer events. A positive event opens a debt for that ID or restarts its notice count at zero if already open. A negative event is a notice for its absolute ID. Close a debt after two notices since its last opening. Notices for closed or unknown IDs do nothing. Return the number of open debts after all events.

The code below gives wrong results for some inputs. Find the bug and fix it.
