`packetMass(packets, first, second, check)` gets a packet count, two positive masses and a positive inspection unit. Packet masses alternate between first and second, starting with first. Keep a running total of the mass of all packets. A packet is rejected when this total ends at an exact multiple of check. Return [acceptedCount,acceptedMass]. A rejected packet still contributes to the running total. Packets is an integer 0–100,000; both masses and check are integers 1–10,000.

The code below gives wrong results for some inputs. Find the bug and fix it.
