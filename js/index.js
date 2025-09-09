const createElements = (array) => {
  const htmlElements = array.map((el) => `<span class="btn">${el}</span>`);
  return htmlElements.join(" ");
};

const manageSpinner = (status) => {
  if (status == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  } else {
    document.getElementById("spinner").classList.add("hidden");
    document.getElementById("word-container").classList.remove("hidden");
  }
};

const loadLessons = () => {
  //Promise of response
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json()) //Promise of JSON data
    .then((json) => displayLessons(json.data));
};

const loadLevelWord = (id) => {
  manageSpinner(true);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive(); // remove all active class
      const clickedBtn = document.getElementById(`lesson-btn-${id}`);

      clickedBtn.classList.add("active"); // only show the active class
      displayLevelWord(data.data);
    });
};

const removeActive = () => {
  const lessonButtons = document.querySelectorAll(".lesson-btn");
  lessonButtons.forEach((btn) => btn.classList.remove("active"));
};

const displayLevelWord = (words) => {
  // 1. get the container and empty the container.
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  if (words.length == 0) {
    wordContainer.innerHTML = `
    
    <div
          class="font-bangla text-center col-span-full rounded-xl py-10 space-y-6"
        >
            <img class="mx-auto" src="./assets/alert-error.png" alt="" />
          <p class="font-bangla text-xl font-medium text-gray-500">
            এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
          </p>
          <h2 class="font-bold text-4xl">নেক্সট Lesson এ যান</h2>
    </div>

    `;
    manageSpinner(false);
    return;
  }
  // 2. get into every word
  words.forEach((word) => {
    // {id: 57, level: 3, word: 'Gracious', meaning: 'দয়ালু / সদয়', pronunciation: 'গ্রেসিয়াস'}

    //   3. Create element.
    console.log(word);
    const card = document.createElement("div");
    card.innerHTML = `
      <div class="bg-white rounded-xl shadow-sm text-center py-10 px-8">
          <div>
            <h2 class="font-bold text-2xl">${
              word.word ? word.word : "শব্দ পাওয়া যায় নাই"
            }</h2>
            <p class="font-semibold mt-2">Meaning /Pronunciation</p>
            <div class="text-2xl font-medium font-bangla mt-4">
              "${word.meaning ? word.meaning : "অর্থ পাওয়া যায় নি"} / ${
      word.pronunciation ? word.pronunciation : "Pronunciation পাওয়া যায় নি"
    }"
            </div>
            <div class="flex justify-between items-center mt-5">
              <button onclick="loadWordDetails(${
                word.id
              })" class="btn bg-[#37495710] hover:bg-[#37495780]">
                <i class="fa-solid fa-circle-info"></i>
              </button>
              <button class="btn btn bg-[#37495710] hover:bg-[#37495780]">
                <i class="fa-solid fa-volume-high"></i>
              </button>
            </div>
          </div>
        </div>
    `;
    wordContainer.append(card);
  });
  manageSpinner(false);
};

const loadWordDetails = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
};

const displayWordDetails = (wordInfo) => {
  console.log(wordInfo);
  const detailsContainer = document.getElementById("details-container");
  detailsContainer.innerHTML = `
  <div>
              <h2 class="text-2xl font-bold">
                ${
                  wordInfo.word
                } (<i class="fa-solid fa-microphone-lines"></i>:${
    wordInfo.pronunciation
  })
              </h2>
            </div>

            <div>
              <h2 class="font-bold">Meaning</h2>
              <p>${wordInfo.meaning}</p>
            </div>

            <div>
              <h2 class="font-bold">Example</h2>
              <p>${wordInfo.sentence}</p>
            </div>

            <div>
              <h2 class="font-bold">Synonyms</h2>
            <div class="">
              ${createElements(wordInfo.synonyms)}
            </div>
            </div>
  
  `;

  document.getElementById("my_modal_5").showModal();
};

const displayLessons = (lessons) => {
  //   1. get the container and empty the container.
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";
  //   2. get into every lessons.
  for (let lesson of lessons) {
    //   3. Create element.
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
            <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn">
            <i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}
            </button>
    `;
    //   4. append into container.
    levelContainer.append(btnDiv);
  }
};

loadLessons();

//Search bar work
document.getElementById("btn-search").addEventListener("click", () => {
  removeActive();
  const input = document.getElementById("input-search");
  const searchValue = input.value.trim().toLowerCase();
  console.log(searchValue);

  const url = `https://openapi.programming-hero.com/api/words/all`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const allWords = data.data;
      console.log(allWords);
      const filterWords = allWords.filter((word) =>
        word.word.toLowerCase().includes(searchValue)
      );
      displayLevelWord(filterWords);
    });
});
