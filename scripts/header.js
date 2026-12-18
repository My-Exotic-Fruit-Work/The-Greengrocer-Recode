function fixBody(file, script, files) {
  /* script.component is read from "components/header.html", it contains:
  <header>
      <div>
          <a href="">
              <img loading="lazy" src="$logo^" alt="My Exotic Fruit logo">
          </a>
      </div>
      <div>
          $nav-bar
      </div>
  </header>
  */
  return script.component
    // different pages have a different relative path to the logo
    .replaceAll("$logo^", getLogo(file))
    .replaceAll("$nav-bar^", getNavBar(file, files))
    .replaceAll("$home^", "../".repeat(file.pathCount))
    .replaceAll("$display-name^", getDisplayName(file))
    .replaceAll("$path-name^", file.name)
    .replaceAll("$description^", getDescription(file.head))
    .replaceAll("$promo^", getPromo(file.head))
    // we want the header before the body
    + file.body;
}

function getNavBar(currentFile, files) {
  let navElements = "";
  // loop through all index.html files 
  for (const otherFile of files) {
    // allows us to choose which index.html files are included in the navbar, by putting $is-category^ before the header.
    if (!otherFile.head.includes("$is-category^")) continue;

    const redirect = otherFile.head.match(/\$redirect="([^"]*)"\^/);

    const path = otherFile.path.includes("/") ? otherFile.path.split("/").at(-2) + "/" : "";

    if (otherFile.path === currentFile.path) {
      navElements += `<a class="selected-header">${getDisplayName(otherFile)}</a>\n`
      continue;
    }

    // create an `a` tag with the name of the folder containing the index.html
    navElements += `<a href="${redirect ? redirect[1] : "../".repeat(currentFile.pathCount) + path}">${getDisplayName(otherFile)}</a>\n`

  }

  return navElements + "\n";
}

function getDescription(head) {
  const descriptionText = head.match(/\$description:(.*?)\^/s)
  if (!descriptionText) return "Lorem ipsum"

  return descriptionText[1].trim();
}

function getPromo(head) {
  const promoText = head.match(/\$promo:(.*?)\^/s)
  if (!promoText) return "Lorem ipsum"

  return promoText[1].trim();
}

function getDisplayName(file) {
  const displayName = file.name.replaceAll("-", " ");
  return displayName[0].toUpperCase() + displayName.slice(1);
}

function getLogo(currentFile) {
  // all images are stored in the images folder, because I think that makes them easier to find.
  return "../".repeat(currentFile.pathCount) + "images/logo.svg"
}

module.exports = { fixBody };