window.onload = displayBookmarks;

function addBookmark() {
  const nameInput = document.getElementById("siteName");
  const urlInput = document.getElementById("siteURL");

  const nameError = document.getElementById("nameError");
  const urlError = document.getElementById("urlError");

  const nameValue = nameInput.value.trim();
  const urlValue = urlInput.value.trim();

  const urlPattern =
    /^(https?:\/\/)?([\w\-]+\.)+[\w\-]+(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/;

  // Reset error messages
  nameError.textContent = "";
  urlError.textContent = "";

  let isValid = true;

  // Validate name
  if (!nameValue) {
    nameError.textContent = "Please enter the name of the website";
    isValid = false;
  } else if (nameValue.length < 3) {
    nameError.textContent = "Website name must contain at least 3 characters";
    isValid = false;
  }

  // Validate URL
  if (!urlValue) {
    urlError.textContent = "Please enter the link of the website";
    isValid = false;
  } else if (!urlPattern.test(urlValue)) {
    urlError.textContent =
      "Please enter a valid link e.g : (https://example.com)";
    isValid = false;
  }

  if (!isValid) return;

  // Save bookmark
  const bookmark = { name: nameValue, url: urlValue };
  const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

  bookmarks.push(bookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  // Display bookmarks
  displayBookmarks();

  // Clear fields and errors
  nameInput.value = "";
  urlInput.value = "";
  nameError.textContent = "";
  urlError.textContent = "";
}

function displayBookmarks() {
  const tableBody = document.getElementById("bookmarkList");
  tableBody.innerHTML = "";

  const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

  for (let i = 0; i < bookmarks.length; i++) {
    const bookmark = bookmarks[i];
    const row = `
      <tr>
        <td>${i + 1}</td>
        <td>${bookmark.name}</td>
        <td><button class="visit-btn" onclick="visitSite('${bookmark.url}')">
          <i class="fa-solid fa-eye"></i> Visit</button></td>
        <td><button class="delete-btn" onclick="deleteBookmark(${i})">
          <i class="fa-solid fa-trash-can"></i> Delete</button></td>
      </tr>
    `;
    tableBody.innerHTML += row;
  }
}

function deleteBookmark(index) {
  const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();
}

function visitSite(url) {
  window.open(url, "_blank");
}
