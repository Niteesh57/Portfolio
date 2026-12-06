const archive = document.querySelector("#archive");
const search = document.querySelector("#search");
const count = document.querySelector("#count");
const repositories = Array.from(archive.querySelectorAll("li"));

function filterRepositories() {
  const query = search.value.trim().toLowerCase();
  let matches = 0;
  for (const repository of repositories) {
    repository.hidden = !repository.textContent.toLowerCase().includes(query);
    if (!repository.hidden) matches++;
  }
  count.textContent =
    matches === 1 ? "1 repository" : matches + " repositories";
}

function revealArchive() {
  if (location.hash === "#archive") archive.open = true;
}

archive.querySelector(".archive-tools").hidden = false;
search.addEventListener("input", filterRepositories);
document.querySelector('a[href="#archive"]').addEventListener("click", () => {
  archive.open = true;
});
window.addEventListener("hashchange", revealArchive);
filterRepositories();
revealArchive();

function openLinkedStory() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches(".event-story")) target.open = true;
}
window.addEventListener("hashchange", openLinkedStory);
openLinkedStory();
