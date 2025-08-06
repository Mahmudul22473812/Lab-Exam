function handleSubmit() {

  var fullName = document.getElementById("fullName").value;
  var email = document.getElementById("email").value;
  var phone = document.getElementById("phone").value;
  var age = document.getElementById("age").value;
  var insuranceProvider = document.getElementById("insuranceProvider").value;
  var policyNumber = document.getElementById("policyNumber").value;
  var userName = document.getElementById("userName").value;
  var password = document.getElementById("password").value;
  var confirmPassword = document.getElementById("confirmPassword").value;

  document.querySelectorAll('.error').forEach(e => e.innerText = "");
  var valid = true;

  if (!fullName) {
    document.getElementById("fullNameError").innerText = "Full Name is required.";
    valid = false;
  }
  if (!age) {
    document.getElementById("ageError").innerText = "Age is required.";
    valid = false;
  }
  if (!phone) {
    document.getElementById("phoneError").innerText = "Phone Number is required.";
    valid = false;
  }
  if (!email) {
    document.getElementById("emailError").innerText = "Email is required.";
    valid = false;
  }
  if (!insuranceProvider) {
    document.getElementById("insuranceProviderError").innerText = "Select Insurance Provider.";
    valid = false;
  }
  if (!policyNumber) {
    document.getElementById("policyNumberError").innerText = "Policy Number is required.";
    valid = false;
  }
  if (!userName) {
    document.getElementById("userNameError").innerText = "Username is required.";
    valid = false;
  }
  if (!password) {
    document.getElementById("passwordError").innerText = "Password is required.";
    valid = false;
  }
  if (!confirmPassword) {
    document.getElementById("confirmPasswordError").innerText = "Confirm Password is required.";
    valid = false;
  }
  // if (fullName==="" || email==="" || phone==="" || age==="" || password || confirmPassword==="") {
  //   alert("All fields are mandatory.");
  //   return false;
  // }

  if (fullName && !/^[A-Za-z\s\-]+$/.test(fullName)) {
    document.getElementById("fullNameError").innerText = "Only letters, spaces, and hyphens allowed.";
    valid = false;
  }

  // 3. Age: at least 18
  if (age && (isNaN(age) || Number(age) < 18)) {
    document.getElementById("ageError").innerText = "Age must be at least 18.";
    valid = false;
  }

  // 4. Phone: (XXX) XXX-XXXX
  if (phone && !/^\(\d{3}\) \d{3}-\d{4}$/.test(phone)) {
    document.getElementById("phoneError").innerText = "Format: (XXX) XXX-XXXX";
    valid = false;
  }
  
  return valid;
}