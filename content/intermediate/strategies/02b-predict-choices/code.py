def build(word):
    if len(word) == 2:
        print(word)
        return
    for letter in "abc":
        if letter not in word:
            build(word + letter)


build("")
