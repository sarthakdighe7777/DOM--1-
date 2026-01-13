// DOM Elements
const carImage = document.getElementById("carImage");
const price = document.getElementById("price");
const colors = document.querySelectorAll(".color");
const addToCartBtn = document.getElementById("addToCart");
const carTag = document.getElementById("carTag");

let selectedColor = "red";

// Single car data object
const carData = {
    red: {
        image: "https://stimg.cardekho.com/images/car-images/930x620/Volkswagen/Tiguan/7892/1638859376682/222_kings-red_d02c43.jpg?tr=w-898",
        price: "$134,450",
        colorCode: "red"
    },
    black: {
        image: "https://stimg.cardekho.com/images/car-images/930x620/Volkswagen/Tiguan/7892/1638859376682/225_deep-black_010709.jpg?tr=w-898",
        price: "$135,900",
        colorCode: "black"
    },
    white: {
        image: "https://stimg.cardekho.com/images/car-images/930x620/Volkswagen/Tiguan/9477/1670243315207/221_Pure-White_bdd0c9.jpg?tr=w-898",
        price: "$133,000",
        colorCode: "#ffffff"
    }
};

// Color selection logic
colors.forEach(color => {
    color.addEventListener("click", () => {

        // Active state
        colors.forEach(c => c.classList.remove("active"));
        color.classList.add("active");

        selectedColor = color.dataset.color;

        // Update image & price
        carImage.src = carData[selectedColor].image;
        price.innerText = carData[selectedColor].price;

        // Update button & label color
        addToCartBtn.style.backgroundColor = carData[selectedColor].colorCode;
        carTag.style.backgroundColor = carData[selectedColor].colorCode;

        // Visibility fix for white
        if (selectedColor === "white") {
            addToCartBtn.style.color = "black";
            carTag.style.color = "black";
            carTag.style.border = "1px solid black";
        } else {
            addToCartBtn.style.color = "white";
            carTag.style.color = "white";
            carTag.style.border = "none";
        }
    });
});

// Add to cart
addToCartBtn.addEventListener("click", () => {
    alert(`Added Volkswagen Tiguan (${selectedColor.toUpperCase()}) to cart 🚗`);
});
