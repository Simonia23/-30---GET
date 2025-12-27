// MockAPI ბმული
const API_URL = 'https://694fb03a8531714d9bceb33e.mockapi.io/products';

const container = document.getElementById('products-container');

// ფუნქცია მონაცემების წამოსაღებად
async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('ქსელის შეცდომა: ' + response.statusText);
        }

        const data = await response.json();
        
        // მონაცემების გაგზავნა გამოსატანად
        renderProducts(data);

    } catch (error) {
        console.error('მოხდა შეცდომა:', error);
        container.innerHTML = `<p style="color:red;">მონაცემების ჩატვირთვა ვერ მოხერხდა. შეამოწმეთ კონსოლი.</p>`;
    }
}

// ფუნქცია ეკრანზე ბარათების დასახატად
function renderProducts(productsArray) {
    // ვასუფთავებთ კონტეინერს
    container.innerHTML = '';

    productsArray.forEach(item => {
        // ვქმნით ელემენტს
        const card = document.createElement('div');
        card.className = 'card';

        // ვავსებთ ბარათს HTML კონტენტით
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h2>${item.name}</h2>
            <p>ფასი: ${item.price} ₾</p>
            <button onclick="addToCart('${item.name}')">კალათაში დამატება</button>
        `;

        // ვამატებთ მთავარ კონტეინერში
        container.appendChild(card);
    });
}

//  დამატების იმიტაციისთვის
function addToCart(productName) {
    alert(`პროდუქტი "${productName}" დაემატა კალათაში!`);
}

// ფუნქციის გაშვება
fetchProducts();