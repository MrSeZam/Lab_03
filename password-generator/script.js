const passwordInput = document.getElementById("password-result");
const lengthSlider = document.getElementById("length-slider");
const lengthVal = document.getElementById("length-val");
const generateBtn = document.getElementById("generate-btn");
const copyBtn = document.getElementById("copy-btn");

// Об'єкт зі зборами символів
const charSets = {
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    digits: "0123456789",
    specials: "!@#$%^&*()_+-=[]{}|;:,.<>?"
};

function generatePassword() {
    let dictionary = "";
    if (document.getElementById("lowercaseCb").checked) dictionary += charSets.lowercase;
    if (document.getElementById("uppercaseCb").checked) dictionary += charSets.uppercase;
    if (document.getElementById("digitsCb").checked) dictionary += charSets.digits;
    if (document.getElementById("specialsCb").checked) dictionary += charSets.specials;

    const length = lengthSlider.value;
    if (dictionary.length === 0) return;

    let password = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * dictionary.length);
        password += dictionary[randomIndex];
    }
    passwordInput.value = password;
}

// Оновлення цифри довжини при русі повзунка
lengthSlider.addEventListener("input", (e) => {
    lengthVal.innerText = e.target.value;
    generatePassword(); // Оновлюємо пароль відразу
});

// Копіювання в буфер обміну
copyBtn.addEventListener("click", () => {
    const pass = passwordInput.value;
    if (!pass) return;
    
    navigator.clipboard.writeText(pass).then(() => {
        const originalText = copyBtn.innerText;
        copyBtn.innerText = "ГОТОВО!";
        setTimeout(() => copyBtn.innerText = originalText, 1500);
    });
});

generateBtn.addEventListener("click", generatePassword);

// Генеруємо перший пароль при завантаженні
generatePassword();