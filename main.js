// local reviews data.

const reviews = [
  {
    id: 1,
    name: "Faustin Agyiri",
    job: "Software Engineer",
    img: "IMG_E1880.JPG",
    text: "asjfh aodf eahdausnd awdfa9ef hiushioasdby whauf a fwoaef aefuiiohs laey fgs d7fiaue dsia eouwoeuwebf ewhsujwh GS Puh 9w n siu GW jsniuJI SUUey uus gidsduh siapiqj ufdhsja ehu eh iuehfh a hfssfkfowuyfsiodj fueuisfdgfuw eo",
  },

  {
    id: 2,
    name: "Susan Smith",
    job: "Game developer",
    img: "ladie and flower.avif",
    text: "asjfh aodf eahdausnd awdfa9ef hiushioasdby whauf a fwoaef aefuiiohs laey fgs d7fiaue dsia eouwoeuwebf ewhsujwh GS Puh 9w n siu GW jsniuJI SUUey uus gidsduh siapiqj ufdhsja ehu eh iuehfh a hfssfkfowuyfsiodj fueuisfdgfuw eo",
  },

  {
    id: 3,
    name: "Paul Desmond",
    job: "Web designer",
    img: "office outfit 3.avif",
    text: "asjfh aodf eahdausnd awdfa9ef hiushioasdby whauf a fwoaef aefuiiohs laey fgs d7fiaue dsia eouwoeuwebf ewhsujwh GS Puh 9w n siu GW jsniuJI SUUey uus gidsduh siapiqj ufdhsja ehu eh iuehfh a hfssfkfowuyfsiodj fueuisfdgfuw eo",
  },

  {
    id: 4,
    name: "Susan Smith",
    job: "UI designer",
    img: "women black outfit.avif",
    text: "asjfh aodf eahdausnd awdfa9ef hiushioasdby whauf a fwoaef aefuiiohs laey fgs d7fiaue dsia eouwoeuwebf ewhsujwh GS Puh 9w n siu GW jsniuJI SUUey uus gidsduh siapiqj ufdhsja ehu eh iuehfh a hfssfkfowuyfsiodj fueuisfdgfuw eo",
  },

  {
    id: 5,
    name: "Juliet Brown",
    job: "App developer",
    img: "women outfit.avif",
    text: "asjfh aodf eahdausnd awdfa9ef hiushioasdby whauf a fwoaef aefuiiohs laey fgs d7fiaue dsia eouwoeuwebf ewhsujwh GS Puh 9w n siu GW jsniuJI SUUey uus gidsduh siapiqj ufdhsja ehu eh iuehfh a hfssfkfowuyfsiodj fueuisfdgfuw eo",
  },
];

// select items
const img = document.getElementById("person-img");
const author = document.getElementById("author");
const job = document.getElementById("job");
const info = document.getElementById("info");

const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const randomBtn = document.querySelector(".random-btn");

// set starting item. first value should be 0 (array indexing)

let currentItem = 0;

// load initial or first item
window.addEventListener("DOMContentLoaded", function () {
  showPerson();
  //   const item = reviews[currentItem];
  //   img.src = item.img;
  //   author.textContent = item.name;
  //   job.textContent = item.job;
  //   info.textContent = item.text;
});

// show person based on item.

function showPerson() {
  const item = reviews[currentItem];
  img.src = item.img;
  author.textContent = item.name;
  job.textContent = item.job;
  info.textContent = item.text;
}

// show next person.

nextBtn.addEventListener("click", function () {
  currentItem++;
  if (currentItem > reviews.length - 1) {
    currentItem = 0;
  }
  showPerson();
});

// show previous person.

prevBtn.addEventListener("click", function () {
  currentItem--;
  if (currentItem < 0) {
    currentItem = reviews.length - 1;
  }
  showPerson();
});

// pick randomly.
randomBtn.addEventListener("click", function () {
  currentItem = Math.floor(Math.random() * reviews.length);

  showPerson();
});
