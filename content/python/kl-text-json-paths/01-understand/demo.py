import json
import re
from pathlib import PurePosixPath

raw = '{"file": "v1.2/logs/run-42.csv", "ok": true}'
record = json.loads(raw)
path = PurePosixPath(record["file"])
nums = [int(n) for n in re.findall(r"\d+", path.stem)]
print(path.name, path.suffix, nums, record["ok"])
