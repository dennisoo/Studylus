def rank_players(players):
    ranking = sorted(players, key=lambda player: (-player[1], player[0]))
    return [name for name, _ in ranking]
