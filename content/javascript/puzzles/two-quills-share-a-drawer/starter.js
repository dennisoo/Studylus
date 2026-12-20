function quillRequests(writers, length) {
  let owner = null;
  let end = -1;
  return writers.map((writer,index) => {
    if (writer !== owner && index <= end) return false;
    owner = writer;
    end = index + length;
    return true;
  });
}
