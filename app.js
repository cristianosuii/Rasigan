// ==========================================================================
// Rasigan Application Logic
// ==========================================================================

// --- Initial Food Spots Data ---
const initialSpots = [
  {
    id: 1,
    name: "Rayar's Mess",
    district: "Chennai",
    category: "Mess/Tiffin",
    signature: "Ghee Pongal & Filter Coffee",
    spice: "Mild",
    description: "A legendary Mylapore culinary institution serving steaming hot, melt-in-the-mouth Pongal on banana leaves since the 1940s. Get ready for a morning queue!",
    likes: 42,
    yucks: 2
  },
  {
    id: 2,
    name: "Ambur Star Biryani",
    district: "Ambur",
    category: "Biryani Hub",
    signature: "Mutton Biryani",
    spice: "Hot",
    description: "Since 1890, they have been the gold standard for Jeeraga Samba rice biryani. The meat is incredibly tender and cooked to perfection on wood fires.",
    likes: 88,
    yucks: 4
  },
  {
    id: 3,
    name: "Murugan Idli Shop",
    district: "Madurai",
    category: "Mess/Tiffin",
    signature: "Ghee Podi Idli & Spicy Chutneys",
    spice: "Hot",
    description: "Fluffy, steaming hot idlis generously coated in aromatic spicy gun powder (podi) and pure ghee. Served with four distinct, colorful chutneys.",
    likes: 95,
    yucks: 3
  },
  {
    id: 4,
    name: "Iruttu Kadai Halwa",
    district: "Tirunelveli",
    category: "Sweet Stall",
    signature: "Wheat Halwa",
    spice: "Mild",
    description: "The legendary 'Dark Shop' that opens only at twilight. Serving warm, glossy, ghee-dripping wheat halwa that melts on your tongue before you can chew.",
    likes: 120,
    yucks: 1
  },
  {
    id: 5,
    name: "Coimbatore Sree Annapoorna",
    district: "Coimbatore",
    category: "Mess/Tiffin",
    signature: "Sambar Vadai & Filter Coffee",
    spice: "Mild",
    description: "The undisputed champion of south Indian sambar. Their secret recipe features a perfectly balanced, aromatic brew that locals drink by the tumbler.",
    likes: 74,
    yucks: 0
  },
  {
    id: 6,
    name: "Anjappar Chettinad Restaurant",
    district: "Karaikudi",
    category: "Modern Bistro",
    signature: "Chettinad Pepper Chicken",
    spice: "Chettinad Inferno",
    description: "The global ambassador of fire-roasted Chettinad spices. Heavily spiced with freshly cracked black pepper, fennel, and local red chilies. Not for the faint-hearted!",
    likes: 67,
    yucks: 9
  },
  {
    id: 7,
    name: "Bhai Biryani (Mount Road)",
    district: "Chennai",
    category: "Biryani Hub",
    signature: "Beef Biryani & Bread Halwa",
    spice: "Hot",
    description: "Known for its rich, fragrant long-grain Basmati rice, slow-cooked meat, and a complimentary scoop of sweet, rich bread halwa that offsets the heat.",
    likes: 53,
    yucks: 5
  }
];

// --- Initial Community Posts ---
const initialPosts = [
  {
    id: 1,
    spotName: "Rayar's Mess, Mylapore",
    district: "Chennai",
    author: "CoffeeKannan",
    badge: "☕",
    comment: "Waited 45 minutes standing in a narrow alleyway, but that first bite of Ghee Pongal washed down with a strong chicory-filter coffee made me forget all my life problems. Worth every single second!",
    time: "2 hours ago",
    yums: 28,
    yucks: 1
  },
  {
    id: 2,
    spotName: "Anjappar, Karaikudi",
    district: "Karaikudi",
    author: "SpicySuresh",
    badge: "🍗",
    comment: "Ordered the Pepper Chicken. My tongue was literally on fire, sweat was pouring down my face, and I think I saw the light at the end of the tunnel. 10/10 would cry again.",
    time: "Yesterday",
    yums: 45,
    yucks: 3
  }
];

// --- Global States ---
let spots = [...initialSpots];
let posts = [];
let currentUser = null;
let currentDodgeAttempts = 4;
let activeTab = 'spots';
let captchaSequence = [];
const correctCaptchaSequence = ["Parotta", "Salna", "Egg", "Onion", "Chili"];

// --- DOM elements ---
const spotsGrid = document.getElementById("spots-grid");
const communityFeed = document.getElementById("community-feed");
const authModal = document.getElementById("auth-modal");
const modalStep1 = document.getElementById("auth-step-1");
const modalStep2 = document.getElementById("auth-step-2");
const modalStep3 = document.getElementById("auth-step-3");
const loginForm = document.getElementById("login-form");
const passwordInput = document.getElementById("password");
const step1Btn = document.getElementById("step-1-btn");
const usernameInput = document.getElementById("username");
const loggedOutView = document.getElementById("logged-out-view");
const loggedInView = document.getElementById("logged-in-view");
const userBadge = document.getElementById("user-badge");

// --- Initialize App ---
document.addEventListener("DOMContentLoaded", () => {
  initAmbientParticles();
  loadData();
  renderSpots();
  renderFeed();
  checkLoginState();
  setupDodgingButton();
});

// --- Ambient background steam/bubble generator ---
function initAmbientParticles() {
  const container = document.getElementById("ambient-particles");
  const particleCount = 20;

  for (let i = 0; i < particleCount; i++) {
    createParticle(container);
  }
}

function createParticle(container) {
  const particle = document.createElement("div");
  particle.classList.add("particle");
  
  const size = Math.random() * 60 + 20; // 20px to 80px
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  
  particle.style.left = `${Math.random() * 100}%`;
  
  const duration = Math.random() * 10 + 8; // 8s to 18s
  particle.style.animationDuration = `${duration}s`;
  
  const delay = Math.random() * 5;
  particle.style.animationDelay = `${delay}s`;
  
  container.appendChild(particle);

  // Re-spawn particle once it finishes animating
  particle.addEventListener("animationend", () => {
    particle.remove();
    createParticle(container);
  });
}

// --- Load data from localStorage or fallback ---
function loadData() {
  const storedSpots = localStorage.getItem("rasigan_spots");
  if (storedSpots) {
    spots = JSON.parse(storedSpots);
  } else {
    localStorage.setItem("rasigan_spots", JSON.stringify(initialSpots));
  }

  const storedPosts = localStorage.getItem("rasigan_posts");
  if (storedPosts) {
    posts = JSON.parse(storedPosts);
  } else {
    posts = [...initialPosts];
    localStorage.setItem("rasigan_posts", JSON.stringify(posts));
  }
}

// --- Navigation Tab Switch ---
function switchTab(tabName) {
  activeTab = tabName;
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".tab-panel").forEach(panel => panel.classList.remove("active"));

  if (tabName === 'spots') {
    document.getElementById("nav-spots").classList.add("active");
    document.getElementById("spots-section").classList.add("active");
  } else if (tabName === 'community') {
    document.getElementById("nav-community").classList.add("active");
    document.getElementById("community-section").classList.add("active");
  }
}

// --- Render Spots Explorer ---
function renderSpots() {
  spotsGrid.innerHTML = "";
  spots.forEach(spot => {
    const card = document.createElement("div");
    card.classList.add("spot-card-glass");

    const spiceClass = spot.spice === "Mild" ? "mild" : spot.spice === "Hot" ? "hot" : "inferno";
    const spiceIcon = spot.spice === "Mild" ? "🥛" : spot.spice === "Hot" ? "🔥" : "🌶️🔥";

    card.innerHTML = `
      <div class="spot-card-header">
        <div>
          <h3 class="spot-name">${spot.name}</h3>
          <span class="spot-location">📍 ${spot.district}</span>
        </div>
        <span class="spot-tag">${spot.category}</span>
      </div>
      <div class="spot-card-body">
        <p class="spot-description">${spot.description}</p>
        <div class="spot-details-row">
          <div class="signature-dish">
            <span class="sig-label">Signature Dish</span>
            <span class="sig-value">${spot.signature}</span>
          </div>
          <span class="spice-rating-badge ${spiceClass}">
            ${spot.spice} ${spiceIcon}
          </span>
        </div>
      </div>
    `;
    spotsGrid.appendChild(card);
  });
}

// --- Filter & Search Spots ---
function filterSpots() {
  const searchQuery = document.getElementById("search-input").value.toLowerCase();
  const districtFilter = document.getElementById("district-filter").value;
  const categoryFilter = document.getElementById("category-filter").value;
  const spiceFilter = document.querySelector('input[name="spice-level"]:checked').value;

  const allSpots = JSON.parse(localStorage.getItem("rasigan_spots")) || initialSpots;

  spots = allSpots.filter(spot => {
    const matchesSearch = spot.name.toLowerCase().includes(searchQuery) || 
                          spot.signature.toLowerCase().includes(searchQuery) ||
                          spot.description.toLowerCase().includes(searchQuery);
    const matchesDistrict = districtFilter === "all" || spot.district === districtFilter;
    const matchesCategory = categoryFilter === "all" || spot.category === categoryFilter;
    const matchesSpice = spiceFilter === "all" || spot.spice === spiceFilter;

    return matchesSearch && matchesDistrict && matchesCategory && matchesSpice;
  });

  renderSpots();
}

// --- Render Community Feed ---
function renderFeed() {
  communityFeed.innerHTML = "";
  if (posts.length === 0) {
    communityFeed.innerHTML = `<div class="post-card-glass" style="text-align: center; color: var(--text-muted);">No discussions yet. Be the first to cook up a post!</div>`;
    return;
  }

  posts.forEach(post => {
    const card = document.createElement("div");
    card.classList.add("post-card-glass");

    card.innerHTML = `
      <div class="post-header">
        <div class="post-author-row">
          <div class="post-avatar">${post.badge || "🍲"}</div>
          <div>
            <div class="post-author">${post.author}</div>
            <div class="post-author-tag">Verified Connoisseur</div>
          </div>
        </div>
        <span class="post-spot-badge">📍 ${post.spotName}</span>
      </div>
      <div class="post-body">
        ${post.comment}
      </div>
      <div class="post-footer">
        <span class="post-time">${post.time}</span>
        <div class="post-reactions">
          <button class="reaction-btn yum-btn" onclick="reactToPost(${post.id}, 'yum')">
            🍲 Yum! <span class="count">${post.yums || 0}</span>
          </button>
          <button class="reaction-btn yuck-btn" onclick="reactToPost(${post.id}, 'yuck')">
            🤢 Yuck <span class="count">${post.yucks || 0}</span>
          </button>
        </div>
      </div>
    `;
    communityFeed.appendChild(card);
  });
}

// --- Post Reaction Handlers ---
function reactToPost(postId, type) {
  posts = posts.map(post => {
    if (post.id === postId) {
      if (type === 'yum') {
        return { ...post, yums: (post.yums || 0) + 1 };
      } else {
        return { ...post, yucks: (post.yucks || 0) + 1 };
      }
    }
    return post;
  });
  localStorage.setItem("rasigan_posts", JSON.stringify(posts));
  renderFeed();
}

// --- Handle Review Post Submission ---
function handlePostSubmit(event) {
  event.preventDefault();
  
  if (!currentUser) {
    alert("Hold your horses, chef! You must Sign In first to post in the community.");
    openAuthModal('signin');
    return;
  }

  const spot = document.getElementById("post-spot").value.trim();
  const district = document.getElementById("post-district").value;
  const comment = document.getElementById("post-comment").value.trim();
  const badge = document.querySelector('input[name="post-emoji"]:checked').value;

  const submitBtn = document.getElementById("submit-post-btn");
  const loader = document.getElementById("simmer-loader");
  const fill = document.getElementById("simmer-progress-fill");
  const text = document.getElementById("simmer-text");

  // Disable fields during submit
  submitBtn.disabled = true;
  loader.classList.remove("hidden");
  fill.style.width = "0%";

  const steps = [
    { progress: 25, text: "Grinding aromatic cardamom and roasting cashews..." },
    { progress: 55, text: "Adding 100% pure ghee and tempering mustard seeds..." },
    { progress: 80, text: "Simmering spicy salna on slow fire..." },
    { progress: 100, text: "Garnishing with coriander. Review is ready!" }
  ];

  let currentStepIdx = 0;
  
  const timer = setInterval(() => {
    if (currentStepIdx < steps.length) {
      const step = steps[currentStepIdx];
      fill.style.width = `${step.progress}%`;
      text.textContent = step.text;
      currentStepIdx++;
    } else {
      clearInterval(timer);
      
      // Simmer complete, insert post
      const newPost = {
        id: Date.now(),
        spotName: `${spot}, ${district}`,
        district: district,
        author: currentUser,
        badge: badge,
        comment: comment,
        time: "Just now",
        yums: 0,
        yucks: 0
      };

      posts.unshift(newPost);
      localStorage.setItem("rasigan_posts", JSON.stringify(posts));
      renderFeed();

      // Reset form & loader
      document.getElementById("post-form").reset();
      loader.classList.add("hidden");
      submitBtn.disabled = false;
    }
  }, 900);
}

// --- Auth Modal Control ---
function openAuthModal(mode) {
  authModal.classList.remove("hidden");
  resetAuthFlow();
}

function closeAuthModal() {
  authModal.classList.add("hidden");
  resetAuthFlow();
}

function resetAuthFlow() {
  modalStep1.classList.remove("hidden");
  modalStep2.classList.add("hidden");
  modalStep3.classList.add("hidden");
  loginForm.reset();
  resetDodgeChallenge();
  resetCaptcha();
  validateSpicyPassword();
}

// --- Check Login State ---
function checkLoginState() {
  const loggedIn = localStorage.getItem("rasigan_user");
  if (loggedIn) {
    currentUser = loggedIn;
    loggedOutView.classList.add("hidden");
    loggedInView.classList.remove("hidden");
    userBadge.textContent = `🍳 Chef ${currentUser}`;
  } else {
    currentUser = null;
    loggedOutView.classList.remove("hidden");
    loggedInView.classList.add("hidden");
  }
}

function logoutUser() {
  localStorage.removeItem("rasigan_user");
  checkLoginState();
}

// --- STEP 1: Password Validation ---
function validateSpicyPassword() {
  const password = passwordInput.value;
  
  const hasLength = password.length >= 8;
  const hasSpicy = /[A-Z]/.test(password); // Uppercase letter
  const hasCrispy = /[@#$*&!]/.test(password); // Special character

  updateCriteriaStatus("crit-length", hasLength);
  updateCriteriaStatus("crit-spicy", hasSpicy);
  updateCriteriaStatus("crit-crispy", hasCrispy);

  step1Btn.disabled = !(hasLength && hasSpicy && hasCrispy);
}

function updateCriteriaStatus(elementId, isValid) {
  const el = document.getElementById(elementId);
  const icon = el.querySelector(".crit-icon");
  if (isValid) {
    el.classList.add("valid");
    icon.textContent = "✅";
  } else {
    el.classList.remove("valid");
    icon.textContent = "❌";
  }
}

function goToAuthStep2(event) {
  event.preventDefault();
  modalStep1.classList.add("hidden");
  modalStep2.classList.remove("hidden");
  resetDodgeChallenge();
}

// --- STEP 2: The Dodging Button ---
function resetDodgeChallenge() {
  currentDodgeAttempts = 4;
  const counterText = document.getElementById("dodge-counter");
  const dodgeBtn = document.getElementById("dodge-btn");
  
  counterText.textContent = `Plate is empty. Attempts remaining: ${currentDodgeAttempts}`;
  counterText.style.color = "var(--color-saffron)";
  
  // Position button back in center
  dodgeBtn.style.top = "50%";
  dodgeBtn.style.left = "50%";
  dodgeBtn.style.transform = "translate(-50%, -50%)";
  dodgeBtn.textContent = "Serve Food";
  dodgeBtn.className = "btn btn-accent dodge-btn";
}

function setupDodgingButton() {
  const dodgeBtn = document.getElementById("dodge-btn");
  const dodgeArea = document.getElementById("dodge-area");
  const counterText = document.getElementById("dodge-counter");

  function performDodge() {
    if (currentDodgeAttempts > 0) {
      // Calculate random coords within bounds
      const areaWidth = dodgeArea.clientWidth;
      const areaHeight = dodgeArea.clientHeight;
      const btnWidth = dodgeBtn.clientWidth;
      const btnHeight = dodgeBtn.clientHeight;

      const randomX = Math.floor(Math.random() * (areaWidth - btnWidth - 20)) + 10;
      const randomY = Math.floor(Math.random() * (areaHeight - btnHeight - 20)) + 10;

      dodgeBtn.style.transform = "none"; // Remove centering translate
      dodgeBtn.style.left = `${randomX}px`;
      dodgeBtn.style.top = `${randomY}px`;

      currentDodgeAttempts--;
      counterText.textContent = `Slippery plate! Attempts remaining: ${currentDodgeAttempts}`;
      
      if (currentDodgeAttempts === 0) {
        // Cooldown!
        dodgeBtn.textContent = "Okay, Serve Food!";
        dodgeBtn.classList.remove("btn-accent");
        dodgeBtn.classList.add("btn-primary");
        counterText.textContent = "Alright, chef, you win! Grab the plate.";
        counterText.style.color = "var(--color-leaf)";
      }
    }
  }

  // Dodge on both pointer enter (hover) and movement within a radius
  dodgeBtn.addEventListener("mouseenter", (e) => {
    if (currentDodgeAttempts > 0) {
      performDodge();
    }
  });

  dodgeBtn.addEventListener("mousemove", (e) => {
    if (currentDodgeAttempts > 0) {
      // Secondary check just to make sure they can't sneak-click it
      const btnRect = dodgeBtn.getBoundingClientRect();
      const btnCenterX = btnRect.left + btnRect.width / 2;
      const btnCenterY = btnRect.top + btnRect.height / 2;
      const distance = Math.hypot(e.clientX - btnCenterX, e.clientY - btnCenterY);

      if (distance < 50) {
        performDodge();
      }
    }
  });

  dodgeBtn.addEventListener("click", () => {
    if (currentDodgeAttempts === 0) {
      // Go to step 3
      modalStep2.classList.add("hidden");
      modalStep3.classList.remove("hidden");
      resetCaptcha();
    }
  });
}

// --- STEP 3: Culinary CAPTCHA (Kothu Parotta Mixer) ---
function resetCaptcha() {
  captchaSequence = [];
  document.getElementById("pan-ingredients").innerHTML = "";
  
  // Enable all ingredient buttons
  const btns = document.querySelectorAll("#ingredients-bank .ingredient-btn");
  btns.forEach(btn => btn.disabled = false);

  const verifyBtn = document.getElementById("verify-captcha-btn");
  verifyBtn.disabled = true;
  verifyBtn.textContent = "Serve Kothu Parotta";
}

function addIngredient(ingredient) {
  if (captchaSequence.length >= correctCaptchaSequence.length) return;

  // Add to active sequence
  captchaSequence.push(ingredient);

  // Disable button
  const btn = document.querySelector(`#ingredients-bank .ingredient-btn[data-ingredient="${ingredient}"]`);
  if (btn) btn.disabled = true;

  // Render element dropping into frying pan
  const container = document.getElementById("pan-ingredients");
  const item = document.createElement("div");
  item.classList.add("pan-item");
  
  let emoji = "🥞";
  if (ingredient === "Salna") emoji = "🍲";
  if (ingredient === "Egg") emoji = "🥚";
  if (ingredient === "Onion") emoji = "🧅";
  if (ingredient === "Chili") emoji = "🌶️";

  item.textContent = `${emoji} ${ingredient}`;
  container.appendChild(item);

  // Enable verify button when all 5 elements are selected
  if (captchaSequence.length === correctCaptchaSequence.length) {
    document.getElementById("verify-captcha-btn").disabled = false;
  }
}

function verifyCaptcha() {
  const verifyBtn = document.getElementById("verify-captcha-btn");
  let isCorrect = true;

  for (let i = 0; i < correctCaptchaSequence.length; i++) {
    if (captchaSequence[i] !== correctCaptchaSequence[i]) {
      isCorrect = false;
      break;
    }
  }

  if (isCorrect) {
    // CAPTCHA success! Perform Login
    const username = usernameInput.value.trim() || "GuestChef";
    localStorage.setItem("rasigan_user", username);
    checkLoginState();
    
    // Close modal with style
    verifyBtn.textContent = "Delicious! Entering Kitchen...";
    verifyBtn.style.backgroundColor = "var(--color-leaf)";
    
    setTimeout(() => {
      closeAuthModal();
    }, 1000);
  } else {
    // Incorrect sequence! Play shake animation on modal card and reset
    verifyBtn.textContent = "Recipe Failed! Burnt Food!";
    verifyBtn.style.backgroundColor = "var(--color-chili)";
    
    const card = document.getElementById("modal-card");
    card.style.animation = "sizzleShake 0.4s ease-in-out";
    
    setTimeout(() => {
      card.style.animation = "";
      resetCaptcha();
    }, 1000);
  }
}
