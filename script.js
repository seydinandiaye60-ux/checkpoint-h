
document.addEventListener("DOMContentLoaded", function () {

    const productsContainer = document.querySelector(".list-products");
    const totalPrice = document.querySelector(".total");

    // Calculate total price
    function calculateTotal() {

        let total = 0;

        const products = document.querySelectorAll(
            ".list-products > .card-body"
        );

        products.forEach(function (product) {

            const quantity = parseInt(
                product.querySelector(".quantity").textContent
            );

            const price = parseFloat(
                product.querySelector(".unit-price").textContent
            );

            total += quantity * price;

        });

        totalPrice.textContent = total + " $";
    }

    // Handle all product buttons
    productsContainer.addEventListener("click", function (event) {

        const button = event.target.closest("i");

        if (!button) return;

        const product = button.closest(
            ".list-products > .card-body"
        );

        if (!product) return;

        const quantity = product.querySelector(".quantity");

        // PLUS
        if (button.classList.contains("fa-plus-circle")) {

            quantity.textContent =
                parseInt(quantity.textContent) + 1;

            calculateTotal();
        }

        // MINUS
        else if (button.classList.contains("fa-minus-circle")) {

            let currentQuantity = parseInt(quantity.textContent);

            if (currentQuantity > 0) {
                quantity.textContent = currentQuantity - 1;
            }

            calculateTotal();
        }

        // DELETE
        else if (button.classList.contains("fa-trash-alt")) {

            product.remove();

            calculateTotal();
        }

        // LIKE
        else if (button.classList.contains("fa-heart")) {

            button.classList.toggle("liked");

            if (button.classList.contains("liked")) {
                button.style.color = "red";
            } else {
                button.style.color = "black";
            }
        }

    });

    calculateTotal();

});
