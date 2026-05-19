def calculate_points(
    bet_home: int,
    bet_away: int,
    real_home: int,
    real_away: int,
) -> int:
    """Resultado exato: 3pts. Acertou vencedor/empate: 1pt. Errou tudo: 0pt."""
    if bet_home == real_home and bet_away == real_away:
        return 3

    def outcome(h: int, a: int) -> int:
        if h > a:
            return 1
        if h < a:
            return -1
        return 0

    if outcome(bet_home, bet_away) == outcome(real_home, real_away):
        return 1

    return 0
