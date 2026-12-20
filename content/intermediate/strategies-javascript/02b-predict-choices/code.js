function build(word) {
  if (word.length === 2) {
    console.log(word);
    return;
  }
  for (const letter of "abc") {
    if (!word.includes(letter)) {
      build(word + letter);
    }
  }
}

build("");
