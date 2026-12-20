`get_extension(path)` should return the lowercase file extension including the leading dot (such as `".json"` or `".gz"`), or `""` when the file has no extension.

The starter code fails on directory names containing dots (`"v1.2/README"`) and dotfiles (`".gitignore"`). Fix it using `PurePosixPath`.
