`parse_port(text)` should parse a TCP/UDP port string and return the integer if it lies in `1..65535` (inclusive), or `None` when `text` is invalid or out of range.

Fix the overly broad exception handler (catch `ValueError` and return `None`) and the upper bound bug.
