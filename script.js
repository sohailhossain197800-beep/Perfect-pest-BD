// FORMS & BOXES
const form = document.getElementById("signupForm");
const signupBox = document.getElementById("signupBox");
const accountBox = document.getElementById("accountBox");
const loginBox = document.getElementById("loginBox");
const deleteBox = document.getElementById("deleteBox");

// BUTTONS & MESSAGES
const showLoginBtn = document.getElementById("showLoginBtn");
const showSignupBtn = document.getElementById("showSignupBtn");
const deleteButtons = document.querySelectorAll(".showDeleteBtn");
const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");

const loginForm = document.getElementById("loginForm");
const deleteForm = document.getElementById("deleteForm");

const authMessage = document.getElementById("authMessage");
const deleteMessage = document.getElementById("deleteMessage");

// ==========================
// TOGGLE VIEWS (LOGIN / SIGNUP / DELETE)
// ==========================
if (showLoginBtn) {
  showLoginBtn.addEventListener("click", function () {
    signupBox.style.display = "none";
    deleteBox.style.display = "none";
    loginBox.style.display = "block";
    if (authMessage) authMessage.innerText = "";
  });
}

if (showSignupBtn) {
  showSignupBtn.addEventListener("click", function () {
    loginBox.style.display = "none";
    deleteBox.style.display = "none";
    signupBox.style.display = "block";
  });
}

// Delete Account button er click handling
deleteButtons.forEach(button => {
  button.addEventListener("click", function () {
    signupBox.style.display = "none";
    loginBox.style.display = "none";
    accountBox.style.display = "none";
    deleteBox.style.display = "block";
    if (deleteMessage) deleteMessage.innerText = "";
  });
});

if (cancelDeleteBtn) {
  cancelDeleteBtn.addEventListener("click", function () {
    deleteBox.style.display = "none";
    
    // Check if user is logged in
    if (localStorage.getItem("isLoggedIn") === "true") {
      accountBox.style.display = "block";
    } else {
      signupBox.style.display = "block";
    }
  });
}

// ==========================
// PAGE LOAD CHECK (FIXED!)
// ==========================
const savedUser = localStorage.getItem("userAccount");
const isLoggedIn = localStorage.getItem("isLoggedIn");

// Shudhu matro jodi Account thake EBONG User Logged In obosthay thake
if (savedUser && isLoggedIn === "true") {
  const user = JSON.parse(savedUser);
  showAccountData(user);

  signupBox.style.display = "none";
  if (loginBox) loginBox.style.display = "none";
  if (deleteBox) deleteBox.style.display = "none";
  accountBox.style.display = "block";
} else {
  // Log Out kora thakle sorasori Sign Up Box dekhabe
  signupBox.style.display = "block";
  if (loginBox) loginBox.style.display = "none";
  if (deleteBox) deleteBox.style.display = "none";
  accountBox.style.display = "none";
}

// ==========================
// SIGN UP SUBMIT LOGIC
// ==========================
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name") ? document.getElementById("name").value.trim() : "";
    const email = document.getElementById("email") ? document.getElementById("email").value.trim() : "";
    const password = document.getElementById("password") ? document.getElementById("password").value : "";
    const phone = document.getElementById("number") ? document.getElementById("number").value.trim() : "";
    const division = document.getElementById("City") ? document.getElementById("City").value : "";
    const address = document.getElementById("address") ? document.getElementById("address").value.trim() : "";

    const gender = document.querySelector('input[name="gender"]:checked');
    let genderValue = "Not selected";

    if (gender) {
      genderValue = gender.value;
    }

    const user = {
      name: name,
      email: email,
      password: password,
      phone: phone,
      division: division,
      address: address,
      gender: genderValue
    };

    // Save Data and Set LoggedIn status to True
    localStorage.setItem("userAccount", JSON.stringify(user));
    localStorage.setItem("isLoggedIn", "true");

    showAccountData(user);

    signupBox.style.display = "none";
    if (loginBox) loginBox.style.display = "none";
    if (deleteBox) deleteBox.style.display = "none";
    accountBox.style.display = "block";
  });
}

// ==========================
// LOGIN LOGIC
// ==========================
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const loginEmail = document.getElementById("loginEmail").value.trim();
    const loginPassword = document.getElementById("loginPassword").value;

    const savedUserString = localStorage.getItem("userAccount");

    if (savedUserString) {
      const storedUser = JSON.parse(savedUserString);

      if (storedUser.email === loginEmail && storedUser.password === loginPassword) {
        // Set LoggedIn status to True
        localStorage.setItem("isLoggedIn", "true");

        showAccountData(storedUser);

        loginBox.style.display = "none";
        signupBox.style.display = "none";
        accountBox.style.display = "block";
        loginForm.reset();
      } else {
        if (authMessage) {
          authMessage.style.color = "red";
          authMessage.innerText = "আপনার পাসওয়ার্ড বা ইমেইল ভুল হয়েছে!";
        }
      }
    } else {
      if (authMessage) {
        authMessage.style.color = "red";
        authMessage.innerText = "আপনার একাউন্ট পাওয়া যায়নি, সাইন আপ করুন";
      }
    }
  });
}

// ==========================
// LOGOUT (FIXED!)
// ==========================
function logout() {
  // Account Data SAVE thakbe, kintu LoggedIn status FALSE hoe jabe
  localStorage.setItem("isLoggedIn", "false");

  signupBox.style.display = "block"; // Direct Sign Up Box show hobe
  if (deleteBox) deleteBox.style.display = "none";
  if (loginBox) loginBox.style.display = "none";
  accountBox.style.display = "none";

  if (form) form.reset();
  if (authMessage) authMessage.innerText = "";
}

// ==========================
// DELETE ACCOUNT LOGIC
// ==========================
if (deleteForm) {
  deleteForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const deleteEmail = document.getElementById("deleteEmail").value.trim();
    const deletePassword = document.getElementById("deletePassword").value;

    const savedUserString = localStorage.getItem("userAccount");

    if (savedUserString) {
      const storedUser = JSON.parse(savedUserString);

      if (storedUser.email === deleteEmail && storedUser.password === deletePassword) {
        // Completely Remove Account and Status
        localStorage.removeItem("userAccount");
        localStorage.removeItem("isLoggedIn");

        alert("আপনার অ্যাকাউন্ট সফলভাবে মুছে ফেলা হয়েছে!");
        
        deleteForm.reset();
        deleteBox.style.display = "none";
        signupBox.style.display = "block";
      } else {
        if (deleteMessage) {
          deleteMessage.style.color = "red";
          deleteMessage.innerText = "ইমেইল বা পাসওয়ার্ড ভুল হয়েছে, অ্যাকাউন্টটি মুছে ফেলা সম্ভব হয়নি!";
        }
      }
    } else {
      if (deleteMessage) {
        deleteMessage.style.color = "red";
        deleteMessage.innerText = "অ্যাকাউন্ট ছিলই না, তাই মুছে ফেলা সম্ভব হয়নি!";
      }
    }
  });
}

// HELPER FUNCTION
function showAccountData(user) {
  if (document.getElementById("accountName")) document.getElementById("accountName").textContent = user.name;
  if (document.getElementById("accountEmail")) document.getElementById("accountEmail").textContent = user.email;
  if (document.getElementById("accountPhone")) document.getElementById("accountPhone").textContent = user.phone;
  if (document.getElementById("accountDivision")) document.getElementById("accountDivision").textContent = user.division;
  if (document.getElementById("accountAddress")) document.getElementById("accountAddress").textContent = user.address;
  if (document.getElementById("accountGender")) document.getElementById("accountGender").textContent = user.gender;
}