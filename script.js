var firstName = document.getElementById("first-name");
var lastName = document.getElementById("last-name");
var course = document.getElementById("course");
var campus = document.getElementById("campus");
var cnic = document.getElementById("cnic");
var dob = document.getElementById("dob");
var gender = document.getElementById("gender");
var email = document.getElementById("email");
var phone = document.getElementById("phone");
var address = document.getElementById("address");
var photoInput = document.getElementById("photo-input");
var photoPreviewImg = document.getElementById("photo-preview-img");
var uploadBox = document.getElementById("photo-upload-box");
var generateBtn = document.getElementById("generate-btn");
var formWrapper = document.querySelector("#form-wrapper");
var studentCard = document.getElementById("student-card");

//  UPLOAD PHOTO BTN
uploadBox.addEventListener("click", function () {
  photoInput.click();
});

photoInput.addEventListener("change", function () {
  var file = photoInput.files[0];

  if (!file) return;

  // IMAGE SIZE CHECK
  if (file.size > 2 * 1024 * 1024) {
    sweety("error", "File Bari Hai!", "Photo 2MB se kam honi chahiye.");
    photoInput.value = "";
    return;
  }

  // IMAGE VIEW
  var reader = new FileReader();
  reader.onload = function (e) {
    photoPreviewImg.src = e.target.result;
    photoPreviewImg.style.display = "block";
  };
  reader.readAsDataURL(file);
});

generateBtn.addEventListener("click", function () {
  // VALIDATION

  if (firstName.value.trim() === "") {
    sweety("error", "Oops!", "Firstname is required.");
    return;
  }

  if (lastName.value.trim() === "") {
    sweety("error", "Oops!", "Lastname is required.");
    return;
  }

  if (course.value === "") {
    sweety("error", "Oops!", "Please select a Course.");
    return;
  }

  if (campus.value === "") {
    sweety("error", "Oops!", "Please select a campus.");
    return;
  }

  if (cnic.value.trim() === "") {
    sweety("error", "Oops!", "CNIC is required.");
    return;
  }

  if (dob.value === "") {
    sweety("error", "Oops!", "Date of Birth is required.");
    return;
  }

  if (gender.value === "") {
    sweety("error", "Oops!", "Please select a Gender.");
    return;
  }

  if (email.value.trim() === "") {
    sweety("error", "Oops!", "Email is required.");
    return;
  }

  if (phone.value.trim() === "") {
    sweety("error", "Oops!", "Phone Number is required.");
    return;
  }

  if (address.value.trim() === "") {
    sweety("error", "Oops!", "Address is required.");
    return;
  }

  if (photoInput.files.length === 0) {
    sweety("error", "Oops!", "Photo upload is required.");
    return;
  }

  // SUCCESS MESSAGE
  sweety(
    "success",
    "Congratulations!",
    "ID card has been successfully generated.",
  );

  // IMAGE URL
  let imageUrl = URL.createObjectURL(photoInput.files[0]);

  // STUDENT ID
  let studentId = "S-" + rollNumGenerator();

  // FORM HIDE
  formWrapper.style.display = "none";

  // CARD SHOW
  studentCard.innerHTML = `
  
  <div class="card">

    <div class="card-header">
      <div class="org-name">&lt;/&gt; CodeWithBasil</div>
      <div class="org-tagline">Institute of Technology & Design</div>
      <span class="card-type-badge">Student Identity Card</span>
    </div>

    <div class="divider-bar"></div>

    <div class="photo-section">
      <div class="photo-circle">
        <img src="${imageUrl}" alt="Student Photo">
      </div>

      <div>
        <div class="student-name">
          ${firstName.value} ${lastName.value}
        </div>

        <div class="student-course">
          ${course.value}
        </div>

        <div class="student-campus">
          📍 ${campus.value}
        </div>
      </div>
    </div>

    <div class="info-section">

      <div class="info-row">
        <span class="info-label">CNIC</span>
        <span class="info-value">${cnic.value}</span>
      </div>

      <div class="info-row">
        <span class="info-label">Date of Birth</span>
        <span class="info-value">${dob.value}</span>
      </div>

      <div class="info-row">
        <span class="info-label">Gender</span>
        <span class="info-value">${gender.value}</span>
      </div>

      <div class="info-row">
        <span class="info-label">Email</span>
        <span class="info-value">${email.value}</span>
      </div>

      <div class="info-row">
        <span class="info-label">Phone</span>
        <span class="info-value">${phone.value}</span>
      </div>

      <div class="info-row">
        <span class="info-label">Address</span>
        <span class="info-value">${address.value}</span>
      </div>

    </div>

    <div class="id-strip">
      <span class="id-strip-label">Student ID</span>
      <span class="id-strip-value">${studentId}</span>
    </div>

    <div class="card-footer">
      <span class="footer-text">If found, please return</span>
      <span class="footer-logo">&lt;/&gt; CWB</span>
    </div>

  </div>
  
  `;
});

//  ROLL NUMBER GENERATOR
function rollNumGenerator() {
  let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

  let rollNum = "";
  for (let i = 0; i < 5; i++) {
    let randomNum = Math.floor(Math.random() * nums.length);

    rollNum += nums[randomNum];
  }

  return rollNum;
}

// IMAGE URL GENERATE
function createImageUrl(file) {
  console.log(file);
  if (file) {
    const imageUrl = URL.createObjectURL(file[0]);
    return imageUrl;
  }
}

//  RESET BTN
function resetForm() {
  location.reload();
}

//  SWEETY ALERT
function sweety(icon, title, message) {
  Swal.fire({
    icon: icon,
    title: title,
    text: message,
  });
}
