    let name = document.getElementById("contact-name").value.trim();
    let phone = document.getElementById("contact-phone").value.trim();
    let email = document.getElementById("contact-email").value.trim();

    if (name === "" || phone === "" || email === "") {
        alert("Không được để trống");
        return;
    }

    let nameRegex = /^[A-Za-zÀ-ỹ\s]{2,}$/;
    if (!nameRegex.test(name)) {
        alert("Họ tên phải có ít nhất 2 ký tự và không chứa số");
        return;
    }

    let phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
        alert("Số điện thoại phải đúng 10 chữ số");
        return;
    }

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Email không hợp lệ");
        return;
    }
    localStorage.setItem("name", name);
    localStorage.setItem("phone", phone);
    localStorage.setItem("email", email);

    alert("Gửi thành công!");