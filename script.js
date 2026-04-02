function scrollToProjects() {
  document.getElementById("projects").scrollIntoView({
    behavior: "smooth"
  });
}

function openProject(link) {
  window.open(link, "https://www.youtube.com");
}

function submitForm(e) {
  e.preventDefault();
  document.getElementById("msg").innerText = "Message sent successfully!";
}