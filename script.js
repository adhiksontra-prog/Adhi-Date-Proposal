(() => {
  "use strict";

  const pages = Array.from(document.querySelectorAll(".page"));
  const progress = document.getElementById("progressFill");
  const backBtn = document.getElementById("backBtn");

  let current = 0;
  let selectedFoods = [];
  let selectedPeriod = "Morning";
  let selectedTime = "10:00";
  let selectedDress = "✨ Cute";
  let selectedVibe = "Dinner & chill";
  let selectedOpinion = "Adhi plans everything 💗";
  let noAttempts = 0;

  const foods = [
    ["🍕","Pizza","fast"],["🍔","Burger","fast"],["🍟","French Fries","fast"],["🌮","Tacos","fast"],
    ["🍗","Chicken Wings","fast"],["🥪","Sandwich","fast"],["🍝","Pasta","italian"],["🍣","Sushi","asian"],
    ["🍜","Ramen","asian"],["🥟","Dumplings","asian"],["🍛","Biryani","indian"],["🧈","Butter Chicken","indian"],
    ["🫓","Paneer Tikka","indian"],["🥘","Chole Bhature","indian"],["🌯","Dosa","indian"],["🥟","Momos","asian"],
    ["🍮","Gulab Jamun","dessert"],["🥟","Bread Pakoda","indian"],["🍰","Cake","dessert"],["🍩","Donut","dessert"],
    ["🍦","Ice Cream","dessert"],["🍫","Chocolate","dessert"],["🧇","Waffles","dessert"],["🥞","Pancakes","dessert"],
    ["☕","Coffee","drinks"],["🧋","Boba","drinks"],["🥤","Cold Drink","drinks"],["🍹","Mocktail","drinks"],
    ["🧃","Juice","drinks"],["🍵","Green Tea","drinks"]
  ];

  const categoryNames = {
    fast:"Fast food", indian:"Indian", asian:"Asian", dessert:"Dessert", drinks:"Drinks", italian:"Italian"
  };

  function showPage(index) {
    current = Math.max(0, Math.min(index, pages.length - 1));
    pages.forEach((page, i) => page.classList.toggle("active", i === current));
    progress.style.width = `${((current + 1) / pages.length) * 100}%`;
    backBtn.style.display = current > 0 && current < pages.length - 1 ? "grid" : "none";
    window.scrollTo({top: 0, behavior: "smooth"});
  }

  backBtn.addEventListener("click", () => showPage(current - 1));

  function moveNoButton(event) {
    if (event) event.preventDefault();
    noAttempts++;
    const labels = ["No 🙈","Are you sure? 🥺","Think again 😭","Nice try 😏","Wrong button 😂","Maybe YES? 💗"];
    const noBtn = document.getElementById("noBtn");
    noBtn.textContent = labels[Math.min(noAttempts, labels.length - 1)];

    const w = noBtn.offsetWidth || 105;
    const h = noBtn.offsetHeight || 48;
    const minX = 12;
    const maxX = Math.max(minX, window.innerWidth - w - 12);
    const minY = 85;
    const maxY = Math.max(minY, window.innerHeight - h - 24);

    noBtn.style.position = "fixed";
    noBtn.style.left = `${Math.round(minX + Math.random() * (maxX - minX))}px`;
    noBtn.style.top = `${Math.round(minY + Math.random() * (maxY - minY))}px`;
    noBtn.style.zIndex = "50";
  }

  const noBtn = document.getElementById("noBtn");
  noBtn.addEventListener("mouseenter", moveNoButton);
  noBtn.addEventListener("touchstart", moveNoButton, {passive:false});
  noBtn.addEventListener("click", moveNoButton);

  document.getElementById("yesBtn").addEventListener("click", () => {
    noBtn.style.display = "none";
    showPage(1);
    renderFoods();
  });

  function renderFoods() {
    const grid = document.getElementById("foodGrid");
    const query = document.getElementById("foodSearch").value.trim().toLowerCase();
    const activeChip = document.querySelector(".chip.active");
    const filter = activeChip ? activeChip.dataset.filter : "all";

    const visible = foods.filter(food =>
      (filter === "all" || food[2] === filter) &&
      food[1].toLowerCase().includes(query)
    );

    grid.innerHTML = "";

    visible.forEach(food => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `food${selectedFoods.includes(food[1]) ? " selected" : ""}`;
      button.innerHTML =
        `<span class="emoji">${food[0]}</span>` +
        `<b>${food[1]}</b>` +
        `<small>${categoryNames[food[2]] || food[2]}</small>` +
        `<span class="check">✓</span>`;

      button.addEventListener("click", () => {
        if (selectedFoods.includes(food[1])) {
          selectedFoods = selectedFoods.filter(item => item !== food[1]);
        } else {
          selectedFoods.push(food[1]);
        }
        renderFoods();
      });
      grid.appendChild(button);
    });

    document.getElementById("foodCount").textContent = selectedFoods.length;
  }

  document.getElementById("foodSearch").addEventListener("input", renderFoods);

  document.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      renderFoods();
    });
  });

  document.getElementById("foodNext").addEventListener("click", () => showPage(2));

  document.querySelectorAll(".period").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".period").forEach(b => b.classList.remove("active"));
      button.classList.add("active");
      selectedPeriod = button.dataset.period;
    });
  });

  const timeInput = document.getElementById("timeInput");
  timeInput.addEventListener("input", () => {
    if (timeInput.value) selectedTime = timeInput.value;
  });
  timeInput.addEventListener("change", () => {
    if (timeInput.value) selectedTime = timeInput.value;
  });

  document.querySelectorAll(".dress").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".dress").forEach(b => b.classList.remove("active"));
      button.classList.add("active");
      selectedDress = button.textContent.trim();
    });
  });

  document.getElementById("planNext").addEventListener("click", () => {
    if (!timeInput.value) timeInput.value = selectedTime;
    selectedTime = timeInput.value || "10:00";
    showPage(3);
  });

  document.querySelectorAll(".vibe").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".vibe").forEach(b => b.classList.remove("active"));
      button.classList.add("active");
      selectedVibe = button.querySelector("b").textContent.trim();
    });
  });

  function formatTime(value) {
    const parts = value.split(":");
    const hour = Number(parts[0]);
    const minute = parts[1] || "00";
    const suffix = hour >= 12 ? "PM" : "AM";
    const twelveHour = hour % 12 || 12;
    return `${twelveHour}:${minute} ${suffix}`;
  }

  function formatDate(value) {
    if (!value) return "Whenever you say";
    const date = new Date(`${value}T12:00:00`);
    return date.toLocaleDateString(undefined, {
      weekday: "short", month: "short", day: "numeric", year: "numeric"
    });
  }

  document.getElementById("finishBtn").addEventListener("click", () => {
    const dateValue = document.getElementById("dateInput").value;
    const note = document.getElementById("noteInput").value.trim();

    document.getElementById("summaryDate").textContent = formatDate(dateValue);
    document.getElementById("summaryTime").textContent = `${formatTime(selectedTime)} · ${selectedPeriod}`;
    document.getElementById("summaryFood").textContent =
      selectedFoods.length ? selectedFoods.join(", ") : "You choose 😉";
    document.getElementById("summaryVibe").textContent = selectedVibe;
    document.getElementById("summaryDress").textContent = selectedDress;

    const status = document.getElementById("shareStatus");
    status.textContent = note
      ? "Your message is saved in this date card. 💗"
      : "Choose what you want below, then share it with Adhi.";

    showPage(4);
    burst();
  });

  document.querySelectorAll(".opinion").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".opinion").forEach(b => b.classList.remove("active"));
      button.classList.add("active");
      selectedOpinion = button.dataset.opinion;
    });
  });

  function buildShareText() {
    const date = document.getElementById("summaryDate").textContent;
    const time = document.getElementById("summaryTime").textContent;
    const food = document.getElementById("summaryFood").textContent;
    const vibe = document.getElementById("summaryVibe").textContent;
    const dress = document.getElementById("summaryDress").textContent;
    const originalNote = document.getElementById("noteInput").value.trim();
    const opinionNote = document.getElementById("opinionInput").value.trim();

    return [
      "💗 OUR DATE CARD 💗",
      "",
      "She said YES! 🥹",
      "",
      `📅 Date: ${date}`,
      `⏰ Time: ${time}`,
      `🍴 Food: ${food}`,
      `✨ Vibe: ${vibe}`,
      `👗 Dress: ${dress}`,
      "",
      `💌 Her choice: ${selectedOpinion}`,
      originalNote ? `📝 Her message: ${originalNote}` : "",
      opinionNote ? `💭 Her note: ${opinionNote}` : "",
      "",
      "— made with love by Adhi ♡"
    ].filter(Boolean).join("\n");
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.focus();
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch (_) {
      return false;
    }
  }

  document.getElementById("shareBtn").addEventListener("click", async () => {
    const button = document.getElementById("shareBtn");
    const status = document.getElementById("shareStatus");
    const text = buildShareText();

    button.disabled = true;
    button.textContent = "Preparing your card…";

    let shareCompleted = false;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Our Date Card 💗",
          text: text
        });
        shareCompleted = true;
      } else {
        shareCompleted = await copyText(text);
      }
    } catch (error) {
      if (error && error.name === "AbortError") {
        status.textContent = "Share cancelled — your choices are still here. 💗";
        button.disabled = false;
        button.textContent = "Share date card to Adhi 💌";
        return;
      }
      shareCompleted = await copyText(text);
    }

    if (shareCompleted) {
      status.textContent = "Opening Instagram for Adhi… 📸";
      button.textContent = "Opening Instagram…";
      setTimeout(() => {
        window.location.href = "https://www.instagram.com/direct/inbox/";
      }, 500);
    } else {
      status.textContent = "Your phone could not open sharing. Please try the button again.";
      button.disabled = false;
      button.textContent = "Share date card to Adhi 💌";
    }
  });

  function burst() {
    const symbols = ["♡","✦","♥","·"];
    for (let i = 0; i < 18; i++) {
      const particle = document.createElement("span");
      particle.textContent = symbols[i % symbols.length];
      particle.style.cssText =
        `position:fixed;left:${Math.random()*100}vw;top:-20px;` +
        `font-size:${12+Math.random()*18}px;color:#e96c99;z-index:99;pointer-events:none;` +
        `transition:transform ${1.2+Math.random()}s ease,opacity 1.5s`;
      document.body.appendChild(particle);
      requestAnimationFrame(() => {
        particle.style.transform =
          `translate(${(Math.random()-.5)*160}px,${window.innerHeight+80}px) ` +
          `rotate(${Math.random()*500}deg)`;
        particle.style.opacity = "0";
      });
      setTimeout(() => particle.remove(), 2300);
    }
  }

  // Prevent selecting a past date.
  const dateInput = document.getElementById("dateInput");
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth()+1).padStart(2,"0");
  const dd = String(today.getDate()).padStart(2,"0");
  dateInput.min = `${yyyy}-${mm}-${dd}`;

  showPage(0);
})();
