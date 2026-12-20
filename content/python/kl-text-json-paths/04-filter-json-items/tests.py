def run(mod, case):
    case("active_names('[{\"name\": \"Zoe\", \"active\": true}, {\"name\": \"Ada\", \"active\": false}, {\"name\": \"Bea\", \"active\": true}]')", lambda: mod.active_names('[{"name": "Zoe", "active": true}, {"name": "Ada", "active": false}, {"name": "Bea", "active": true}]'), ["Bea", "Zoe"])
    case("active_names('[]')", lambda: mod.active_names("[]"), [])
    case("active_names('[{\"name\": \"Kai\", \"active\": false}]')", lambda: mod.active_names('[{"name": "Kai", "active": false}]'), [])
