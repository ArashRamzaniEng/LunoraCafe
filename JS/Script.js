// ================================
// Lunora Cafe - Main JavaScript
// ================================

document.addEventListener("DOMContentLoaded", () => {

    // ================================
    // Elements
    // ================================

    const categoryCards = document.querySelectorAll(".category-card");
    const menuCards = document.querySelectorAll(".menu-card");

    // ================================
    // Product Ratings
    // ================================

    menuCards.forEach(card => {

        const rating = parseFloat(card.dataset.rating);

        const starsFill = card.querySelector(".stars-fill");
        const ratingNumber = card.querySelector(".rating-number");

        if (!starsFill || !ratingNumber) return;

        const percentage = (rating / 5) * 100;

        starsFill.style.width = `${percentage}%`;

        ratingNumber.textContent = `${rating} / 5`;

    });

    const cartBtn = document.querySelector(".cart-btn");
    const cartSidebar = document.querySelector(".cart-sidebar");
    const closeCartBtn = document.querySelector("#close-cart");
    const overlay = document.querySelector(".overlay");

    const cartItemsContainer = document.querySelector("#cart-items");
    const cartCount = document.querySelector("#cart-count");
    const cartTotal = document.querySelector("#cart-total");

    const productModal = document.querySelector(".product-modal");
    const closeModalBtn = document.querySelector(".close-modal");

    const modalImage = document.querySelector("#modal-image");
    const modalTitle = document.querySelector("#modal-title");
    const modalDescription = document.querySelector("#modal-description");
    const modalPrice = document.querySelector("#modal-price");
    const addCartBtn = document.querySelector("#add-cart-btn");

    const toast = document.querySelector(".toast");
    const checkoutBtn = document.querySelector("#checkout-btn");

    // ================================
    // Cart Data
    // ================================

    let cart = [];

    let selectedProduct = null;


    // ================================
    // Category Filter
    // ================================

    let allCard = null;
    let selectedCategoryCard = null;


    // ================================
    // Filter Products
    // ================================

    function filterProducts(categoryName) {

        menuCards.forEach(product => {

            const productName =
                product.querySelector("h3").textContent
                    .trim()
                    .toLowerCase();

            let showProduct = false;


            if (categoryName === "hot coffee") {

                showProduct =
                    ["cappuccino", "coffee latte", "mocha", "espresso"]
                    .includes(productName);

            }

            else if (categoryName === "cold drinks") {

                showProduct = false;

            }

            else if (categoryName === "desserts") {

                showProduct =
                    ["cheesecake"]
                    .includes(productName);

            }

            else if (categoryName === "bakery") {

                showProduct =
                    ["butter croissant"]
                    .includes(productName);

            }


            product.style.display =
                showProduct ? "flex" : "none";

        });

    }


    // ================================
    // Category Cards
    // ================================

    categoryCards.forEach(card => {

        card.addEventListener("click", () => {

            const categoryName =
                card.querySelector("h3").textContent
                    .trim()
                    .toLowerCase();


            // --------------------------------
            // Show previous selected category
            // --------------------------------

            if (selectedCategoryCard) {

                selectedCategoryCard.style.display = "block";

            }


            // --------------------------------
            // Hide current category
            // --------------------------------

            card.style.display = "none";

            selectedCategoryCard = card;


            // --------------------------------
            // Remove previous All card
            // --------------------------------

            if (allCard) {

                allCard.remove();

            }


            // --------------------------------
            // Create new All card
            // --------------------------------

            allCard =
                document.createElement("div");

            allCard.classList.add("category-card");

            allCard.innerHTML = `
                <i class="fa-solid fa-border-all"></i>
                <h3>All</h3>
            `;


            // --------------------------------
            // Put All at the beginning
            // --------------------------------

            const categoryWrapper =
                document.querySelector(".category-wrapper");

            categoryWrapper.prepend(allCard);


            // --------------------------------
            // Filter products
            // --------------------------------

            filterProducts(categoryName);


            // --------------------------------
            // All button
            // --------------------------------

            allCard.addEventListener("click", () => {


                // Show all original category cards

                categoryCards.forEach(originalCard => {

                    originalCard.style.display = "block";

                });


                // Show all products

                menuCards.forEach(product => {

                    product.style.display = "flex";

                });


                // Remove All

                allCard.remove();

                allCard = null;

                selectedCategoryCard = null;


                // Scroll to Popular Menu

                document.querySelector("#menu").scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            });


            // --------------------------------
            // Scroll to Menu
            // --------------------------------

            document.querySelector("#menu").scrollIntoView({
                behavior: "smooth"
            });

        });

    });


    // ================================
    // Product Modal
    // ================================

    document.querySelectorAll(".order-btn").forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".menu-card");

            const name = card.dataset.name;
            const price = parseFloat(card.dataset.price);

            // استفاده از تصویر خود کارت
            const image = card.querySelector("img").src;

            const description = card.dataset.description;

            selectedProduct = {
                name,
                price,
                image,
                description
            };

            modalImage.src = image;
            modalTitle.textContent = name;
            modalDescription.textContent = description;
            modalPrice.textContent = `$${price.toFixed(2)}`;

            productModal.classList.add("active");
            overlay.classList.add("active");

        });

    });


    // ================================
    // Close Product Modal
    // ================================

    function closeProductModal() {

        productModal.classList.remove("active");
        overlay.classList.remove("active");

    }

    closeModalBtn.addEventListener("click", closeProductModal);
    
    productModal.addEventListener("click", event => {

        if (event.target === productModal) {
            closeProductModal();
        }

    });

    // ================================
    // Add To Cart
    // ================================

    addCartBtn.addEventListener("click", () => {

        if (!selectedProduct) return;

        const existingProduct = cart.find(
            item => item.name === selectedProduct.name
        );

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                ...selectedProduct,
                quantity: 1
            });

        }

        updateCart();

        closeProductModal();

        showToast();

    });


    // ================================
    // Update Cart
    // ================================

    function updateCart() {

        cartItemsContainer.innerHTML = "";

        let total = 0;
        let count = 0;

        cart.forEach((item, index) => {

            total += item.price * item.quantity;
            count += item.quantity;

            const cartItem = document.createElement("div");

            cartItem.classList.add("cart-item");

            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">
                    <h4>${item.name}</h4>

                    <p>
                        ${item.quantity} ×
                        $${item.price.toFixed(2)}
                    </p>

                    <span class="cart-price">
                        $${(item.price * item.quantity).toFixed(2)}
                    </span>
                </div>

                <button
                    class="remove-item"
                    data-index="${index}">
                    ✕
                </button>
            `;

            cartItemsContainer.appendChild(cartItem);

        });

        cartCount.textContent = count;

        cartCount.classList.remove("bump");

        // مجبور می‌کنیم مرورگر انیمیشن را دوباره اجرا کند
        void cartCount.offsetWidth;

        cartCount.classList.add("bump");

        cartTotal.textContent =
            `$${total.toFixed(2)}`;


        // Remove Buttons

        document.querySelectorAll(".remove-item").forEach(button => {

            button.addEventListener("click", () => {

                const index = parseInt(button.dataset.index);

                if (cart[index].quantity > 1) {

                    cart[index].quantity--;

                } else {

                    cart.splice(index, 1);

                }

                updateCart();

            });

        });

    }


    // ================================
    // Open Cart
    // ================================

    cartBtn.addEventListener("click", event => {

        event.preventDefault();

        cartSidebar.classList.add("active");
        overlay.classList.add("active");

    });


    // ================================
    // Close Cart
    // ================================

    function closeCart() {

        cartSidebar.classList.remove("active");
        overlay.classList.remove("active");

    }

    closeCartBtn.addEventListener("click", closeCart);


    // ================================
    // Overlay
    // ================================

    overlay.addEventListener("click", () => {

        closeCart();
        closeProductModal();

    });


    // ================================
    // Toast
    // ================================

    function showToast() {

        toast.classList.add("active");

        setTimeout(() => {

            toast.classList.remove("active");

        }, 2500);

    }


    // ================================
    // Checkout
    // ================================

    checkoutBtn.addEventListener("click", () => {

        if (cart.length === 0) {

            toast.textContent = "Your cart is empty";
            showToast();

            return;

        }

        toast.textContent = "Order confirmed successfully!";

        showToast();

        cart = [];

        updateCart();

        closeCart();

    });


    // ================================
    // Navigation Buttons
    // ================================

    document.querySelectorAll('a[href="#menu"]').forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            document.querySelector("#menu").scrollIntoView({
                behavior: "smooth"
            });

        });

    });


    document.querySelectorAll('a[href="#about"]').forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            document.querySelector("#about").scrollIntoView({
                behavior: "smooth"
            });

        });

    });


    document.querySelectorAll('a[href="#contact"]').forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            document.querySelector("#contact").scrollIntoView({
                behavior: "smooth"
            });

        });

    });


    // ================================
    // Escape Key
    // ================================

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeCart();
            closeProductModal();

        }

    });


    // ================================
    // Initial Cart
    // ================================

    updateCart();

});