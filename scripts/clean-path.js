function clean(fileContent, file) {
  return fileContent
    .replaceAll(/\$path\^/g, file.path.split("index.html")[0])
    .replaceAll(/\$home\^/g, `${"../".repeat(file.pathCount)}`);
}

module.exports = { clean };