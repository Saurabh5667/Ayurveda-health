document.getElementById("ayurvedaForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value.trim();
    const gender = document.getElementById("gender").value;
    const diseaseInput = document.getElementById("disease").value.toLowerCase();

    if (name && age && gender && diseaseInput) {
        const user = {
            name,
            age,
            gender,
            disease: diseaseInput
        };

        const prescriptions = {
            "cold": {
                medicine: "Tulsi Tea, Chyawanprash, and Honey with Ginger.",
                prescription: "Take Tulsi Tea twice a day, consume Chyawanprash in the morning, and mix honey with ginger before bedtime.",
                link: "https://www.patanjaliayurved.net/product/tulsi-tea/"
            },
            "fever": {
                medicine: "Giloy Juice, Turmeric Milk, and Neem Leaves.",
                prescription: "Drink Giloy Juice every morning, take Turmeric Milk before sleep, and chew Neem Leaves for immunity boost.",
                link: "https://www.dabur.com/product/giloy-juice/"
            },
            "acidity": {
                medicine: "Amla Juice, Ayurvedic Antacids, and Cumin Water.",
                prescription: "Drink Amla Juice in the morning, take Ayurvedic Antacids after meals, and sip Cumin Water after eating.",
                link: "https://www.baidyanath.co.in/amla-juice/"
            },
            "hypertension": {
                medicine: "Ashwagandha, Brahmi, and Arjuna.",
                prescription: "Consume Ashwagandha daily, take Brahmi tea, and drink Arjuna decoction to control blood pressure.",
                link: "https://www.patanjaliayurved.net/product/ashwagandha-tablets/"
            },
            "arthritis": {
                medicine: "Guggulu, Ashwagandha, and Shallaki.",
                prescription: "Take Guggulu tablets twice daily, consume Ashwagandha powder, and use Shallaki for joint pain relief.",
                link: "https://www.dabur.com/product/guggulu-tablets/"
            },
            "asthma": {
                medicine: "Vasaka, Sitopaladi Churna, and Tulsi.",
                prescription: "Take Vasaka syrup, Sitopaladi Churna with honey, and chew Tulsi leaves for respiratory relief.",
                link: "https://www.baidyanath.co.in/sitopaladi-churna/"
            },
            "migraine": {
                medicine: "Brahmi, Shankhpushpi, and Jatamansi.",
                prescription: "Drink Brahmi tea, consume Shankhpushpi syrup, and take Jatamansi for stress relief and migraine prevention.",
                link: "https://www.dabur.com/product/brahmi-syrup/"
            },
            "obesity": {
                medicine: "Triphala, Guggulu, and Green Tea.",
                prescription: "Take Triphala powder before bed, consume Guggulu tablets, and drink Green Tea for weight management.",
                link: "https://www.patanjaliayurved.net/product/triphala-churna/"
            },
            "skin disease": {
                medicine: "Arogyavardhini Vati, Panchatikta Ghrita Guggulu, and Turmeric Capsules.",
                prescription: "Drink plenty of water, avoid oily foods, and maintain hygiene for better skin health.",
                link: "https://www.baidyanath.co.in/arogyavardhini-vati/"
            },
            "headache": {
                medicine: "Brahmi Tea, Peppermint Oil, and Shankhpushpi Syrup.",
                prescription: "Drink Brahmi Tea twice daily, apply Peppermint Oil on the forehead, and take Shankhpushpi Syrup before bed.",
                link: "https://www.dabur.com/product/shankhpushpi/"
            },
            "diabetes": {
                medicine: "Vijaysar Churna, Madhunashini Vati, and Gudmar.",
                prescription: "Avoid sugar, drink warm water, and practice yoga.",
                link: "https://www.patanjaliayurved.net/product/madhunashini-vati/"
            },
            "constipation": {
                medicine: "Triphala Powder, Isabgol Husk, and Warm Lemon Water.",
                prescription: "Take Triphala Powder at night, consume Isabgol Husk, and drink Lemon Water every morning.",
                link: "https://www.dabur.com/product/isabgol-husk/"
            }
        };

        const prescription = prescriptions[diseaseInput];

        if (prescription) {
            document.getElementById("userName").textContent = user.name;
            document.getElementById("userDisease").textContent = user.disease;
            document.getElementById("medicine").innerHTML = `
                <strong>Medicine:</strong> ${prescription.medicine}<br>
                <strong>Prescription:</strong> ${prescription.prescription}<br>
                <a href="${prescription.link}" target="_blank" style="color: blue; text-decoration: underline;">Buy Medicine</a>
            `;
            document.getElementById("registrationContainer").classList.add("hidden");
            document.getElementById("prescriptionContainer").classList.remove("hidden");
        } else {
            alert("No prescription found for the given disease.");
        }
    } else {
        alert("Please fill all the fields!");
    }
});

function restartForm() {
    document.getElementById("ayurvedaForm").reset();
    document.getElementById("registrationContainer").classList.remove("hidden");
    document.getElementById("prescriptionContainer").classList.add("hidden");
}

