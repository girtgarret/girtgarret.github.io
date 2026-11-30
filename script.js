// Chicken information is stored here.
// To add a chicken, copy one of the entries and change its information.

let chickens = [
  {
    name: "Kiké",
    breed: "Rhode Island Red",
    image: "/kike.png",
    type: "Rooster",
    color: "Red",
    personality: "Head rooster, nice to people but touch shy.",
    description: "Kiké is the head rooster of the flock. He has red, black, and brown feathers, and even slightly blue feathers. Second wave chicken"
  },
  {
    name: "Mr. Buff",
    breed: "Buff Orpington",
    image: "/mrbuff.png",
    type: "Rooster",
    color: "Buff / golden",
    personality: "Rooster at the bottom of chain of command. Shy, but likes to be hand fed.",
    description: "Very golden, nice tail feathers, very shy around people but sweet when you feed him. Second wave chicken."
  },
  {
    name: "Gooch",
    breed: "Polish",
    image: "/goochking.png",
    type: "Rooster",
    color: "Splash coloring with black streaks",
    personality: "Rooster in the middle of chain of command. Looks funny when he does anything, and is very aggressive towards people's shoes. Third wave chicken.",
    description: "All white with little black streaks, and a big bald spot on his head. Third wave chicken."
  },
  {
    name: "Easter Egger Hens",
    breed: "Easter Egger",
    image: "/eehen.jpg",
    type: "3 Hens",
    color: "Black, brown, orange mix",
    personality: "Very shy and will do anything to escape a snug, usually hang out together.",
    description: "Some of the most uniquely colored hens, with different features and feather colors. One with a beard, one without, and one with an almost lavender color. Third wave chicken."
  },
  {
    name: "White Hens",
    breed: "Austra White",
    image: "/whne.png",
    type: "2 Hens",
    color: "White",
    personality: "Shy to people, enjoys being pet. Attached by the hip to each other, never go anywhere without.",
    description: "Sleek and quick looking, is quick. Oldest chickens in the flock. First wave chicken. White with a few black spots."
  },
  {
    name: "Black Sex-Link Hens",
    breed: "Black sex-link",
    image: "/bslhen.jpg",
    type: "3 Hens",
    color: "Black",
    personality: "Love to bite people, and somehow find the most painful spots. Very snuggly if you pick them up. Exclusive black hen club. Second wave chicken.",
    description: "Entirely black with a few streaks of brown on their backs."
  }
];

// This function creates the chicken cards on the directory page.
function displayChickens() {
  let list = document.getElementById("chickenList");
  list.innerHTML = "";

  chickens.forEach(function(chicken, index) {
    let card = document.createElement("button");
    card.className = "chicken-card";
    
    //display chicken image
    let image = document.createElement("img");
    image.src = chicken.image;
    image.alt = chicken.name;
    image.className = "chicken-image";

    card.appendChild(image);

    let name = document.createElement("h3");
    name.textContent = chicken.name;

    let details = document.createElement("p");
    details.textContent = chicken.breed + " · " + chicken.type;

    card.appendChild(name);
    card.appendChild(details);

    card.onclick = function() {
      showProfile(index);
    };

    list.appendChild(card);
  });
}

// This function displays the selected chicken's information.
function showProfile(index) {
  let chicken = chickens[index];
  let profile = document.getElementById("profile");

  profile.innerHTML = "";

  let box = document.createElement("div");
  box.className = "profile-box";

  let name = document.createElement("h2");
  name.textContent = chicken.name;

  let breed = document.createElement("p");
  breed.textContent = "Breed: " + chicken.breed;

  let type = document.createElement("p");
  type.textContent = "Type: " + chicken.type;

  let color = document.createElement("p");
  color.textContent = "Color: " + chicken.color;

  let personality = document.createElement("p");
  personality.textContent = "Personality: " + chicken.personality;

  let description = document.createElement("p");
  description.textContent = chicken.description;

  box.append(name, breed, type, color, personality, description);
  profile.appendChild(box);

  document.getElementById("directoryPage").style.display = "none";
  document.getElementById("aboutPage").style.display = "none";
  document.getElementById("profilePage").style.display = "block";
}

// These functions switch between the website sections.
function showDirectory() {
  document.getElementById("directoryPage").style.display = "block";
  document.getElementById("profilePage").style.display = "none";
  document.getElementById("aboutPage").style.display = "none";
}

function showAbout() {
  document.getElementById("directoryPage").style.display = "none";
  document.getElementById("profilePage").style.display = "none";
  document.getElementById("aboutPage").style.display = "block";
}

// Show the chicken cards when the website first opens.
displayChickens();
