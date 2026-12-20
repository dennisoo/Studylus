function underlineDigits(text) {
  return text.replace(/[0-9](?=[0-9])/g, "$&_");
}
