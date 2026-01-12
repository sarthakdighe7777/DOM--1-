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
        image: "https://di-uploads-pod40.dealerinspire.com/southernteamvolkswagen/uploads/2023/09/DB2023AU01066_web_1600.jpg",
        price: "$134,450",
        colorCode: "red"
    },
    black: {
        image: "https://images.dealer.com/ddc/vehicles/2026/Volkswagen/Tiguan/SUV/trim_20T_S_459034/color/Deep%20Black%20Pearl-2T2T-18%2C18%2C20-640-en_US.jpg?impolicy=downsize_bkpt&imdensity=1&w=520",
        price: "$135,900",
        colorCode: "black"
    },
    white: {
        image: "https://images.carandbike.com/cms/articles/3204458/articles/3204486/Tiguan_Exclusive_Edition_1_2022_12_06_T04_41_38_837_Z_c051fb8390.jpg",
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
