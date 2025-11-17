function showModal() {
    document.getElementById("modalName").innerText = document.getElementById("name").value;
    document.getElementById("modalEmail").innerText = document.getElementById("email").value;
    document.getElementById("modalGender").innerText = document.getElementById("gender").value;
    document.getElementById("modalContact").innerText = document.getElementById("contact").value;
    document.getElementById("modalUsername").innerText = document.getElementById("username").value;
    document.getElementById("modalPassword").innerText = document.getElementById("password").value;

    new bootstrap.Modal(document.getElementById('confirmModal')).show();
}

function finalSubmit() {
    alert("Form submitted successfully!");
    document.getElementById("userForm").submit();
}