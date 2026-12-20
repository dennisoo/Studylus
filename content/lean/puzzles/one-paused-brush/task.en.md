Use `brushLog events` to return the IDs of requests dismissed when a brush resumes. Every pair gives an event code and an ID. Code 0 adds a waiting request; ignore duplicate IDs that are still waiting. Code 1 pauses a brush by ID. Code 2 resumes a paused brush. Dismiss its waiting request only if an earlier waiting request has an unpaused brush at that time. The resumed brush becomes unpaused even if dismissed. Other codes do nothing. All brushes begin unpaused. Requests stay waiting until dismissed.

The code below gives wrong results for some inputs. Find the bug and fix it.
