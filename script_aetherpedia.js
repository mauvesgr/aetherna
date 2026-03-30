const articles = {
  article1: {
    title: "Article Title",
    subtitle: "Article Sub-title",
    content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit...`
  }
};

function openArticle(id) {
  localStorage.setItem("article", JSON.stringify(articles[id]));
  window.location.href = "aetherpedia_article.html";
}
const tabs = document.querySelectorAll(".category span");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
  });
});