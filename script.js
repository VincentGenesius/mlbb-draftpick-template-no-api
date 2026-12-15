// Custom database lokal (diperbarui & dirapikan ejaannya)
const heroes = [
  { name: "Aamon", img: "Assets/HeroPick/aamon.png" },
  { name: "Akai", img: "Assets/HeroPick/akai.png" },
  { name: "Aldous", img: "Assets/HeroPick/aldous.png" },
  { name: "Alice", img: "Assets/HeroPick/alice.png" },
  { name: "Alpha", img: "Assets/HeroPick/alpha.png" },
  { name: "Alucard", img: "Assets/HeroPick/alucard.png" },
  { name: "Angela", img: "Assets/HeroPick/angela.png" },
  { name: "Argus", img: "Assets/HeroPick/argus.png" },
  { name: "Arlott", img: "Assets/HeroPick/arlott.png" },
  { name: "Atlas", img: "Assets/HeroPick/atlas.png" },
  { name: "Aulus", img: "Assets/HeroPick/aulus.png" },
  { name: "Aurora", img: "Assets/HeroPick/aurora.png" },
  { name: "Badang", img: "Assets/HeroPick/badang.png" },
  { name: "Balmond", img: "Assets/HeroPick/balmond.png" },
  { name: "Bane", img: "Assets/HeroPick/bane.png" },
  { name: "Barats", img: "Assets/HeroPick/barats.png" },
  { name: "Baxia", img: "Assets/HeroPick/baxia.png" },
  { name: "Beatrix", img: "Assets/HeroPick/beatrix.png" },
  { name: "Belerick", img: "Assets/HeroPick/belerick.png" },
  { name: "Benedetta", img: "Assets/HeroPick/benedetta.png" },
  { name: "Brody", img: "Assets/HeroPick/brody.png" },
  { name: "Bruno", img: "Assets/HeroPick/bruno.png" },
  { name: "Carmilla", img: "Assets/HeroPick/carmilla.png" },
  { name: "Cecilion", img: "Assets/HeroPick/cecilion.png" },
  { name: "Chang'e", img: "Assets/HeroPick/chang_e.png" },
  { name: "Chip", img: "Assets/HeroPick/chip.png" },
  { name: "Chou", img: "Assets/HeroPick/chou.png" },
  { name: "Cici", img: "Assets/HeroPick/cici.png" },
  { name: "Claude", img: "Assets/HeroPick/claude.png" },
  { name: "Clint", img: "Assets/HeroPick/clint.png" },
  { name: "Cyclops", img: "Assets/HeroPick/cyclops.png" },
  { name: "Diggie", img: "Assets/HeroPick/diggie.png" },
  { name: "Dyrroth", img: "Assets/HeroPick/dyrroth.png" },
  { name: "Edith", img: "Assets/HeroPick/edith.png" },
  { name: "Esmeralda", img: "Assets/HeroPick/esmeralda.png" },
  { name: "Estes", img: "Assets/HeroPick/estes.png" },
  { name: "Eudora", img: "Assets/HeroPick/eudora.png" },
  { name: "Fanny", img: "Assets/HeroPick/fanny.png" },
  { name: "Faramis", img: "Assets/HeroPick/faramis.png" },
  { name: "Floryn", img: "Assets/HeroPick/floryn.png" },
  { name: "Franco", img: "Assets/HeroPick/franco.png" },
  { name: "Fredrinn", img: "Assets/HeroPick/fredrinn.png" },
  { name: "Freya", img: "Assets/HeroPick/freya.png" },
  { name: "Gatotkaca", img: "Assets/HeroPick/gatotkaca.png" },
  { name: "Gloo", img: "Assets/HeroPick/gloo.png" },
  { name: "Gord", img: "Assets/HeroPick/gord.png" },
  { name: "Granger", img: "Assets/HeroPick/granger.png" },
  { name: "Grock", img: "Assets/HeroPick/grock.png" },
  { name: "Guinevere", img: "Assets/HeroPick/guinevere.png" },
  { name: "Gusion", img: "Assets/HeroPick/gusion.png" },
  { name: "Hanabi", img: "Assets/HeroPick/hanabi.png" },
  { name: "Hanzo", img: "Assets/HeroPick/hanzo.png" },
  { name: "Harith", img: "Assets/HeroPick/harith.png" },
  { name: "Harley", img: "Assets/HeroPick/harley.png" },
  { name: "Hayabusa", img: "Assets/HeroPick/hayabusa.png" },
  { name: "Helcurt", img: "Assets/HeroPick/helcurt.png" },
  { name: "Hilda", img: "Assets/HeroPick/hilda.png" },
  { name: "Hirara", img: "Assets/HeroPick/hirara.png" },
  { name: "Hylos", img: "Assets/HeroPick/hylos.png" },
  { name: "Irithel", img: "Assets/HeroPick/irithel.png" },
  { name: "Ixia", img: "Assets/HeroPick/ixia.png" },
  { name: "Jawhead", img: "Assets/HeroPick/jawhead.png" },
  { name: "Johnson", img: "Assets/HeroPick/johnson.png" },
  { name: "Joy", img: "Assets/HeroPick/joy.png" },
  { name: "Julian", img: "Assets/HeroPick/julian.png" },
  { name: "Kadita", img: "Assets/HeroPick/kadita.png" },
  { name: "Kagura", img: "Assets/HeroPick/kagura.png" },
  { name: "Kaja", img: "Assets/HeroPick/kaja.png" },
  { name: "Kalea", img: "Assets/HeroPick/kalea.png" },
  { name: "Karina", img: "Assets/HeroPick/karina.png" },
  { name: "Karrie", img: "Assets/HeroPick/karrie.png" },
  { name: "Khaleed", img: "Assets/HeroPick/khaleed.png" },
  { name: "Khufra", img: "Assets/HeroPick/khufra.png" },
  { name: "Kimmy", img: "Assets/HeroPick/kimmy.png" },
  { name: "Lancelot", img: "Assets/HeroPick/lancelot.png" },
  { name: "Lapu-Lapu", img: "Assets/HeroPick/lapulapu.png" },
  { name: "Layla", img: "Assets/HeroPick/layla.png" },
  { name: "Leomord", img: "Assets/HeroPick/leomord.png" },
  { name: "Lesley", img: "Assets/HeroPick/lesley.png" },
  { name: "Ling", img: "Assets/HeroPick/ling.png" },
  { name: "Lolita", img: "Assets/HeroPick/lolita.png" },
  { name: "Lukas", img: "Assets/HeroPick/lukas.png" },
  { name: "Lunox", img: "Assets/HeroPick/lunox.png" },
  { name: "Luo Yi", img: "Assets/HeroPick/luoyi.png" },
  { name: "Lylia", img: "Assets/HeroPick/lylia.png" },
  { name: "Marcel", img: "Assets/HeroPick/marcel.png" },
  { name: "Martis", img: "Assets/HeroPick/martis.png" },
  { name: "Masha", img: "Assets/HeroPick/masha.png" },
  { name: "Mathilda", img: "Assets/HeroPick/mathilda.png" },
  { name: "Melissa", img: "Assets/HeroPick/melissa.png" },
  { name: "Minotaur", img: "Assets/HeroPick/minotaur.png" },
  { name: "Minsitthar", img: "Assets/HeroPick/minsitthar.png" },
  { name: "Miya", img: "Assets/HeroPick/miya.png" },
  { name: "Moskov", img: "Assets/HeroPick/moskov.png" },
  { name: "Nana", img: "Assets/HeroPick/nana.png" },
  { name: "Natalia", img: "Assets/HeroPick/natalia.png" },
  { name: "Natan", img: "Assets/HeroPick/natan.png" },
  { name: "Nolan", img: "Assets/HeroPick/nolan.png" },
  { name: "Novaria", img: "Assets/HeroPick/novaria.png" },
  { name: "Obsidia", img: "Assets/HeroPick/obsidia.png" },
  { name: "Odette", img: "Assets/HeroPick/odette.png" },
  { name: "Paquito", img: "Assets/HeroPick/paquito.png" },
  { name: "Pharsa", img: "Assets/HeroPick/pharsa.png" },
  { name: "Phoveus", img: "Assets/HeroPick/phoveus.png" },
  { name: "Popol and Kupa", img: "Assets/HeroPick/popolandkupa.png" },
  { name: "Rafaela", img: "Assets/HeroPick/rafaela.png" },
  { name: "Roger", img: "Assets/HeroPick/roger.png" },
  { name: "Ruby", img: "Assets/HeroPick/ruby.png" },
  { name: "Saber", img: "Assets/HeroPick/saber.png" },
  { name: "Selena", img: "Assets/HeroPick/selena.png" },
  { name: "Silvanna", img: "Assets/HeroPick/silvanna.png" },
  { name: "Sora", img: "Assets/HeroPick/sora.png" },
  { name: "Sun", img: "Assets/HeroPick/sun.png" },
  { name: "Suyou", img: "Assets/HeroPick/suyou.png" },
  { name: "Terizla", img: "Assets/HeroPick/terizla.png" },
  { name: "Thamuz", img: "Assets/HeroPick/thamuz.png" },
  { name: "Tigreal", img: "Assets/HeroPick/tigreal.png" },
  { name: "Uranus", img: "Assets/HeroPick/uranus.png" },
  { name: "Vale", img: "Assets/HeroPick/vale.png" },
  { name: "Valentina", img: "Assets/HeroPick/valentina.png" },
  { name: "Valir", img: "Assets/HeroPick/valir.png" },
  { name: "Vexana", img: "Assets/HeroPick/vexana.png" },
  { name: "Wanwan", img: "Assets/HeroPick/wanwan.png" },
  { name: "Xavier", img: "Assets/HeroPick/xavier.png" },
  { name: "X.Borg", img: "Assets/HeroPick/xborg.png" },
  { name: "Yin", img: "Assets/HeroPick/yin.png" },
  { name: "Yi Sun-shin", img: "Assets/HeroPick/yisunshin.png" },
  { name: "Yu Zhong", img: "Assets/HeroPick/yuzhong.png" },
  { name: "Yve", img: "Assets/HeroPick/yve.png" },
  { name: "Zetian", img: "Assets/HeroPick/zetian.png" },
  { name: "Zhask", img: "Assets/HeroPick/zhask.png" },
  { name: "Zhuxin", img: "Assets/HeroPick/zhuxin.png" },
  { name: "Zilong", img: "Assets/HeroPick/zilong.png" },
];

const STORAGE_KEY = "mlbb_classmeeting_draft_v2";
const selectedHeroes = {}; // { [slotId]: heroName }

function isBanSlot(id) {
  return (id >= 6 && id <= 10) || (id >= 16 && id <= 20);
}

// Menampilkan dropdown berdasarkan pencarian
function filterDropdown(id, hideAlreadyUsed = false) {
  const searchInputEl = document.getElementById(`search-${id}`);
  const dropdownItems = document.getElementById(`dropdown-items-${id}`);
  if (!searchInputEl || !dropdownItems) return;

  const query = searchInputEl.value.trim().toLowerCase();
  const usedNames = Object.values(selectedHeroes).filter(Boolean);
  dropdownItems.innerHTML = "";

  heroes
    .filter((hero) => {
      const matchesQuery = hero.name.toLowerCase().includes(query);
      const isUsedElsewhere =
        hideAlreadyUsed &&
        usedNames.includes(hero.name) &&
        selectedHeroes[id] !== hero.name;
      return matchesQuery && !isUsedElsewhere;
    })
    .forEach((hero) => {
      const item = document.createElement("div");
      item.classList.add("dropdown-item");
      item.textContent = hero.name;
      item.onclick = () => selectHero(hero, id);
      dropdownItems.appendChild(item);
    });
}

// Menampilkan gambar hero yang dipilih dengan animasi saat berubah
function selectHero(hero, id) {
  const imageDisplay = document.getElementById(`image-display-${id}`);
  if (!imageDisplay) return;

  selectedHeroes[id] = hero.name;
  const existingImage = imageDisplay.querySelector("img");

  if (existingImage) {
    existingImage.classList.add("fly-out");
    setTimeout(() => {
      updateHeroImage(hero, id);
    }, 500);
  } else {
    updateHeroImage(hero, id);
  }
}

// Meng-update gambar hero dengan animasi fly-in
function updateHeroImage(hero, id) {
  const imageDisplay = document.getElementById(`image-display-${id}`);
  const searchInput = document.getElementById(`search-${id}`);
  const dropdownItems = document.getElementById(`dropdown-items-${id}`);

  if (imageDisplay) {
    const banClass = isBanSlot(id) ? " is-banned" : "";
    imageDisplay.innerHTML = `<img src="${hero.img}" alt="${hero.name}" class="w-full h-full object-cover object-top fly-in${banClass}">`;
  }
  if (searchInput) searchInput.value = hero.name;
  if (dropdownItems) dropdownItems.innerHTML = "";
}

// Reset semua dropdown dan input (slot 1-20) dengan animasi fly-out
function resetAllDropdowns() {
  Object.keys(selectedHeroes).forEach((key) => delete selectedHeroes[key]);

  for (let i = 1; i <= 20; i++) {
    const imageDisplay = document.getElementById(`image-display-${i}`);
    const existingImg = imageDisplay ? imageDisplay.querySelector("img") : null;
    if (existingImg) {
      existingImg.classList.add("fly-out");
    }

    setTimeout(() => {
      const searchEl = document.getElementById(`search-${i}`);
      const dropdownEl = document.getElementById(`dropdown-items-${i}`);
      if (searchEl) searchEl.value = "";
      if (imageDisplay) imageDisplay.innerHTML = "";
      if (dropdownEl) dropdownEl.innerHTML = "";
    }, 500);
  }
}

// Update output nickname (input1-10 -> output1-10)
function updateOutput() {
  for (let i = 1; i <= 10; i++) {
    const inputEl = document.getElementById("input" + i);
    const outputEl = document.getElementById("output" + i);
    if (inputEl && outputEl) {
      outputEl.textContent = inputEl.value;
    }
  }
  saveDraftState();
}

// Reset semua input nickname
function resetInputs() {
  for (let i = 1; i <= 10; i++) {
    const inputEl = document.getElementById("input" + i);
    const outputEl = document.getElementById("output" + i);
    if (inputEl) inputEl.value = "";
    if (outputEl) outputEl.textContent = "";
  }
  saveDraftState();
}

// Tukar nilai nickname 1-5 dengan 6-10
function switchInputs() {
  for (let i = 1; i <= 5; i++) {
    const inputA = document.getElementById("input" + i);
    const inputB = document.getElementById("input" + (i + 5));
    if (inputA && inputB) {
      const temp = inputA.value;
      inputA.value = inputB.value;
      inputB.value = temp;
    }
  }
  updateOutput();
}

// Update nama tim yang ditampilkan
function updateTeamName() {
  const team1 = document.getElementById("team1");
  const team2 = document.getElementById("team2");
  const display1 = document.getElementById("teamNameDisplay1");
  const display2 = document.getElementById("teamNameDisplay2");

  if (team1 && display1) {
    display1.textContent = team1.value.trim() || "First Side";
  }
  if (team2 && display2) {
    display2.textContent = team2.value.trim() || "Second Side";
  }
  saveDraftState();
}

// Update nama kelas yang ditampilkan
function updateClassName() {
  const class1 = document.getElementById("class1");
  const class2 = document.getElementById("class2");
  const display1 = document.getElementById("teamClassDisplay1");
  const display2 = document.getElementById("teamClassDisplay2");

  if (class1 && display1) {
    display1.textContent = class1.value.trim() || "First Side";
  }
  if (class2 && display2) {
    display2.textContent = class2.value.trim() || "Second Side";
  }
  saveDraftState();
}

// Tampilkan atau sembunyikan ikon win berdasarkan checkbox (Win=Check)
function toggleImage(imageId) {
  const image = document.getElementById(imageId);
  const checkbox = document.getElementById("checkbox" + imageId.slice(-1));
  if (image && checkbox) {
    image.style.display = checkbox.checked ? "block" : "none";
  }
  saveDraftState();
}

// Reset nama tim, kelas, dan status checkbox win ke kondisi awal
function resetContent() {
  const team1 = document.getElementById("team1");
  const team2 = document.getElementById("team2");
  const class1 = document.getElementById("class1");
  const class2 = document.getElementById("class2");

  if (team1) team1.value = "";
  if (team2) team2.value = "";
  if (class1) class1.value = "";
  if (class2) class2.value = "";

  updateTeamName();
  updateClassName();

  for (let i = 1; i <= 6; i++) {
    const checkbox = document.getElementById("checkbox" + i);
    const extraImage = document.getElementById("extraImage" + i);
    if (checkbox) checkbox.checked = false;
    if (extraImage) extraImage.style.display = "none";
  }
  saveDraftState();
}

// Tukar nama tim, kelas, dan status checkbox win 1-3 dengan 4-6
function switchAll() {
  const team1 = document.getElementById("team1");
  const team2 = document.getElementById("team2");
  if (team1 && team2) {
    const tempTeam = team1.value;
    team1.value = team2.value;
    team2.value = tempTeam;
    updateTeamName();
  }

  const class1 = document.getElementById("class1");
  const class2 = document.getElementById("class2");
  if (class1 && class2) {
    const tempClass = class1.value;
    class1.value = class2.value;
    class2.value = tempClass;
    updateClassName();
  }

  for (let i = 1; i <= 3; i++) {
    const checkboxA = document.getElementById("checkbox" + i);
    const checkboxB = document.getElementById("checkbox" + (i + 3));
    const extraImageA = document.getElementById("extraImage" + i);
    const extraImageB = document.getElementById("extraImage" + (i + 3));

    if (checkboxA && checkboxB) {
      const tempChecked = checkboxA.checked;
      checkboxA.checked = checkboxB.checked;
      checkboxB.checked = tempChecked;
    }
    if (extraImageA && checkboxA) {
      extraImageA.style.display = checkboxA.checked ? "block" : "none";
    }
    if (extraImageB && checkboxB) {
      extraImageB.style.display = checkboxB.checked ? "block" : "none";
    }
  }
  saveDraftState();
}

// Simpan state ke localStorage
function saveDraftState() {
  const checkboxes = Array.from({ length: 6 }, (_, idx) => {
    return Boolean(document.getElementById("checkbox" + (idx + 1))?.checked);
  });

  const state = {
    tournamentName:
      document.getElementById("tournamentnamemid")?.value ?? "",
    team1: document.getElementById("team1")?.value ?? "",
    team2: document.getElementById("team2")?.value ?? "",
    class1: document.getElementById("class1")?.value ?? "",
    class2: document.getElementById("class2")?.value ?? "",
    nicknames: Array.from({ length: 10 }, (_, idx) => {
      return document.getElementById("input" + (idx + 1))?.value ?? "";
    }),
    checkboxes,
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

// Muat state tersimpan & sinkronkan tampilan awal
function loadDraftState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const state = JSON.parse(raw);

      const tInput = document.getElementById("tournamentnamemid");
      const tOutput = document.getElementById("tournamentnameOutput");
      if (tInput && typeof state.tournamentName === "string") {
        tInput.value = state.tournamentName;
        if (tOutput) tOutput.textContent = state.tournamentName;
      }

      if (document.getElementById("team1") && state.team1 !== undefined) {
        document.getElementById("team1").value = state.team1;
      }
      if (document.getElementById("team2") && state.team2 !== undefined) {
        document.getElementById("team2").value = state.team2;
      }
      if (document.getElementById("class1") && state.class1 !== undefined) {
        document.getElementById("class1").value = state.class1;
      }
      if (document.getElementById("class2") && state.class2 !== undefined) {
        document.getElementById("class2").value = state.class2;
      }

      if (Array.isArray(state.nicknames)) {
        state.nicknames.forEach((nick, idx) => {
          const el = document.getElementById("input" + (idx + 1));
          if (el) el.value = nick;
        });
      }

      if (Array.isArray(state.checkboxes)) {
        state.checkboxes.forEach((checked, idx) => {
          const cb = document.getElementById("checkbox" + (idx + 1));
          if (cb) cb.checked = Boolean(checked);
        });
      }
    }
  } catch (_) {}

  for (let i = 1; i <= 6; i++) {
    toggleImage("extraImage" + i);
  }
  updateTeamName();
  updateClassName();
  updateOutput();
}

// Tutup dropdown saat klik di luar area dropdown-container
document.addEventListener("click", function (event) {
  if (!event.target.closest(".dropdown-container")) {
    document.querySelectorAll(".dropdown-items").forEach((el) => {
      el.innerHTML = "";
    });
  }
});

const tournamentnameInput = document.getElementById("tournamentnamemid");
const tournamentnameOutput = document.getElementById("tournamentnameOutput");

if (tournamentnameInput && tournamentnameOutput) {
  tournamentnameInput.addEventListener("input", function () {
    tournamentnameOutput.textContent = tournamentnameInput.value;
    saveDraftState();
  });
}

document.addEventListener("DOMContentLoaded", loadDraftState);