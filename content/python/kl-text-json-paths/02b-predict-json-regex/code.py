import json
import re

payload = json.loads('{"tags": ["py3", "v12"], "active": false}')
digits = re.findall(r"\d+", " ".join(payload["tags"]))
print(payload["active"], digits)
