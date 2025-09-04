const checkPhone = () => {
    const phone = document.getElementById("phone").value.trim();

    const re = /^\+996\d{3}\d{3}\d{3}$/;

    const result = document.getElementById("result");

    if (re.test(phone)) {
        result.textContent = "Верно молодец ";
        result.style.color = "green";
    } else {
        result.textContent = " Неверно";
        result.style.color = "red";
    }
}
