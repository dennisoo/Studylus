def run(mod, case):
    case("rank_players([[\"mia\", 12], [\"ben\", 30], [\"ana\", 12]])", lambda: mod.rank_players([["mia", 12], ["ben", 30], ["ana", 12]]), ["ben", "ana", "mia"])
    case("rank_players([])", lambda: mod.rank_players([]), [])
    case("rank_players([[\"zoe\", 5]])", lambda: mod.rank_players([["zoe", 5]]), ["zoe"])
    case("rank_players([[\"cy\", 1], [\"bo\", 1], [\"al\", 1]])", lambda: mod.rank_players([["cy", 1], ["bo", 1], ["al", 1]]), ["al", "bo", "cy"])
    case("rank_players([[\"ana\", 9], [\"ben\", 100], [\"cy\", 20]])", lambda: mod.rank_players([["ana", 9], ["ben", 100], ["cy", 20]]), ["ben", "cy", "ana"])
    case("rank_players([[\"eva\", 0], [\"tom\", -3], [\"kim\", 0]])", lambda: mod.rank_players([["eva", 0], ["tom", -3], ["kim", 0]]), ["eva", "kim", "tom"])
