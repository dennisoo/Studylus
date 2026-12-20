Given text and two marker characters, `measured text start stop` returns the total number of characters strictly inside marked spans. The markers are different and neither is a vertical bar.
- Each vertical bar starts a fresh section.
- In each section use only the first start marker and the first stop marker after it. Count everything between them, even another start marker.
- Ignore earlier stops, later spans and unfinished spans. Empty sections add zero.
