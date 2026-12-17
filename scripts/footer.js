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

    // check if the file is the file we are in, and give a special class to be rendered differently if needed
    const selectedHeader = otherFile.path.split("/")[0] === currentFile.path.split("/")[0] ? ` class="selected-header"` : "";

    const path = otherFile.path.includes("/") ? otherFile.path.split("/").at(-2) + "/" : "";
    // get the relative path to the file
    const href = otherFile == currentFile ? "" :
      ` href="${redirect ? redirect[1] : "../".repeat(currentFile.pathCount) + path}"`;

    // create an `a` tag with the name of the folder containing the index.html
    navElements += `<p><a${selectedHeader}${href}>${getDisplayName(otherFile)}</a></p>\n`

  }

  return navElements + "\n";
}

function getDisplayName(file) {
  const displayName = file.name.replaceAll("-", " ");
  return displayName[0].toUpperCase() + displayName.slice(1);
}

module.exports = { fixBody };