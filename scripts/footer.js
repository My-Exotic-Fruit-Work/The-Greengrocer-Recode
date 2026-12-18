function fixBody(file, script, files) {
  return file.body + script.component
    .replaceAll("$nav-bar^", getNavBar(file, files));
}

function getNavBar(currentFile, files) {
  let navElements = "";
  // loop through all index.html files 
  for (const otherFile of files) {
    // allows us to choose which index.html files are included in the navbar, by putting $is-category^ before the header.
    if (!otherFile.head.includes("$is-category^")) continue;

    const redirect = otherFile.head.match(/\$redirect="([^"]*)"\^/);

    const path = otherFile.path.includes("/") ? otherFile.path.split("/").at(-2) + "/" : "";

    if (otherFile.path == currentFile.path) {
      navElements += `<a class="selected-header">${getDisplayName(otherFile)}</a>\n`
      continue;
    }

    // create an `a` tag with the name of the folder containing the index.html
    navElements += `<a href="${redirect ? redirect[1] : "../".repeat(currentFile.pathCount) + path}">${getDisplayName(otherFile)}</a>\n`

  }

  return navElements + "\n";
}

function getDisplayName(file) {
  const displayName = file.name.replaceAll("-", " ");
  return displayName[0].toUpperCase() + displayName.slice(1);
}

module.exports = { fixBody };