def run(mod, case):
    case("sent_requests('ab!..')", lambda: mod.sent_requests('ab!..'), 'b')
    case("sent_requests('a.b..')", lambda: mod.sent_requests('a.b..'), 'a')
    case("sent_requests('a....')", lambda: mod.sent_requests('a....'), 'a')
    case("sent_requests('')", lambda: mod.sent_requests(''), '')
    case("sent_requests('a.!.')", lambda: mod.sent_requests('a.!.'), '')
    case("sent_requests('ab....')", lambda: mod.sent_requests('ab....'), 'ab')
    case("sent_requests('!a..')", lambda: mod.sent_requests('!a..'), 'a')
    case("sent_requests('a.')", lambda: mod.sent_requests('a.'), '')
