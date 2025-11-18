const container = document.querySelector('#products')
const allProduct = document.querySelector('#all-products')
const maleproduct = document.querySelector('#male')
const femaleproduct = document.querySelector('#female')
const coupleproduct = document.querySelector('#couple')
const kidproduct = document.querySelector("#kid")

// Unique IDs assign
let counter = 1;
products.forEach(p => { p.id = counter++; });
Allproducts.forEach(p => { p.id = counter++; });
mal.forEach(p => { p.id = counter++; });
femal.forEach(p => { p.id = counter++; });
coup.forEach(p => { p.id = counter++; });
kidi.forEach(p => { p.id = counter++; });

//dispaying json as a product
products.forEach(p => {
    container.innerHTML += `
    <div class='product' data-id='${p.id}'>
    <img src = "images/all/${p.image}" alt = "${p.name}">
    <h3>${p.name}</h3>
    <p>${p.desc}</p>
    <h4>$${p.price}</h4>
    </div>`;
});
// getting buttons
const viewall = document.querySelector('#all')
const male = document.querySelector('#males')
const female = document.querySelector('#females')
const couple = document.querySelector('#couples')
const kid = document.querySelector('#kids')
// getting heading
let h = document.querySelector('h1')

// all products
viewall.addEventListener('click',()=>{
    h.style.opacity = 0; // fade out
    setTimeout(() => {
        h.innerHTML = '|All watches|';
        h.style.opacity = 1; // fade in
    }, 500);
    allProduct.style.display = 'grid'
    allProduct.innerHTML = '';
    container.style.display = 'none'
    maleproduct.style.display = 'none'
    femaleproduct.style.display = 'none'
    coupleproduct.style.display = 'none'
    kidproduct.style.display = 'none'
    Allproducts.forEach(p => {
    allProduct.innerHTML += `
    <div class='product' data-id='${p.id}'>
    <img src = "images/all/${p.image}" alt = "${p.name}">
    <h3>${p.name}</h3>
    <p>${p.desc}</p>
    <h4>$${p.price}</h4>
    </div>`;
    
});

});
// female product
female.addEventListener('click',()=>{
    h.style.opacity = 0; // fade out
    setTimeout(() => {
        h.innerHTML = '|Female watches|';
        h.style.opacity = 1; // fade in
    }, 500);
    femaleproduct.innerHTML = '';
    femaleproduct.style.display = 'grid'
    maleproduct.style.display = 'none'
    container.style.display = 'none'
    allProduct.style.display = 'none'
    coupleproduct.style.display = 'none'
    kidproduct.style.display = 'none'
    femal.forEach(p => {
    femaleproduct.innerHTML += `
    <div class='product' data-id='${p.id}'>
    <img src = "images/female/${p.image}" alt = "${p.name}">
    <h3>${p.name}</h3>
    <p>${p.desc}</p>
    <h4>$${p.price}</h4>
    </div>`;
    
});

});

//male product
male.addEventListener('click',()=>{
    h.style.opacity = 0; // fade out
    setTimeout(() => {
        h.innerHTML = '|Male watches|';
        h.style.opacity = 1; // fade in
    }, 500);
    maleproduct.style.display = 'grid'
    maleproduct.innerHTML = '';
    container.style.display = 'none'
    allProduct.style.display = 'none'
    femaleproduct.style.display = 'none'
    coupleproduct.style.display = 'none'
    kidproduct.style.display = 'none'
    mal.forEach(p => {
    maleproduct.innerHTML += `
    <div class='product' data-id='${p.id}'>
    <img src = "images/male/${p.image}" alt = "${p.name}">
    <h3>${p.name}</h3>
    <p>${p.desc}</p>
    <h4>$${p.price}</h4>
    </div>`;
    
});

});
//couple product
couple.addEventListener('click',()=>{
    h.style.opacity = 0; // fade out
    setTimeout(() => {
        h.innerHTML = '|Couple watches|';
        h.style.opacity = 1; // fade in
    }, 500);
    coupleproduct.innerHTML = '';
    container.style.display = 'none'
    allProduct.style.display = 'none'
    maleproduct.style.display = 'none'
    femaleproduct.style.display = 'none'
    kidproduct.style.display = 'none'
    coupleproduct.style.display = 'grid'
    coup.forEach(p => {
    coupleproduct.innerHTML += `
    <div class='product' data-id='${p.id}'>
    <img src = "images/couple/${p.image}" alt = "${p.name}">
    <h3>${p.name}</h3>
    <p>${p.desc}</p>
    <h4>$${p.price}</h4>
    </div>`;
    
});

});
// kid product
kid.addEventListener('click',()=>{
    h.style.opacity = 0; // fade out
    setTimeout(() => {
        h.innerHTML = '|Kids watches|';
        h.style.opacity = 1; // fade in
    }, 500);
    kidproduct.innerHTML = '';
    container.style.display = 'none'
    allProduct.style.display = 'none'
    maleproduct.style.display = 'none'
    femaleproduct.style.display = 'none'
    coupleproduct.style.display = 'none'
    kidproduct.style.display = 'grid'
    kidi.forEach(p => {
    kidproduct.innerHTML += `
    <div class='product' data-id='${p.id}'>
    <img src = "images/kids/${p.image}" alt = "${p.name}">
    <h3>${p.name}</h3>
    <p>${p.desc}</p>
    <h4>$${p.price}</h4>
    </div>`;
    
});

});


const modal = document.getElementById("productModal");
const modalImg = document.getElementById("modalImg");
const modalName = document.getElementById("modalName");
const modalDesc = document.getElementById("modalDesc");
const modalPrice = document.getElementById("modalPrice");
const closeBtn = document.querySelector(".close");

// Add click event to all products
const buyBtn = document.getElementById("buyNowBtn");

document.body.addEventListener("click", function(e) {
    const productEl = e.target.closest(".product");
    if (!productEl) return;

    const productId = Number(productEl.getAttribute("data-id"));

    currentProduct = Allproducts.find(prod => prod.id == productId)
        || products.find(prod => prod.id == productId)
        || femal.find(prod => prod.id == productId)
        || mal.find(prod => prod.id == productId)
        || coup.find(prod => prod.id == productId)
        || kidi.find(prod => prod.id == productId);

    if (!currentProduct) return;

    let folder = currentProduct.folder || 'all';

    modal.style.display = "block";
    modalImg.src = `images/${folder}/${currentProduct.image}`;
    modalName.textContent = currentProduct.name;
    modalDesc.textContent = currentProduct.desc;
    modalPrice.textContent = `$${currentProduct.price}`;

    // Set href for WhatsApp
    const message = `Assalamualaikum! I want more info about this watch: ${currentProduct.name}
Price: $${currentProduct.price}
Description: ${currentProduct.desc}
Check image here: ${window.location.origin}/images/${folder}/${currentProduct.image}`;

    buyBtn.href = `https://wa.me/+923185067668?text=${encodeURIComponent(message)}`;
});

// Buy Now button click
buyBtn.addEventListener("click", function(e){
    if (!currentProduct) {
        e.preventDefault(); // agar koi product click nahi kiya to prevent
    }
    // href already updated, so clicking will open WhatsApp without reload
});




// Close modal
closeBtn.onclick = function() {
    modal.style.display = "none";
}

// Click outside modal to close
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Buy Now button
// document.getElementById("buyNowBtn").addEventListener("click", () => {
//     alert("Redirecting to purchase page..."); // yahan aap real purchase link add kar sakte ho
// });
// const buyBtn = document.getElementById("buyNowBtn");

// buyBtn.addEventListener("click", function(e){
//     e.preventDefault(); // ye prevent kare reload ya default action
//     if(!currentProduct) return; // currentProduct wo variable hoga jisme clicked product store hai

//     const message = `Assalamualaikum! I want more info about this watch: ${currentProduct.name}
// Price: $${currentProduct.price}
// Description: ${currentProduct.desc}
// Image: ${window.location.origin}/images/${currentProduct.folder}/${currentProduct.image}`;

//     buyBtn.href = '`https://wa.me/+923185067668?text=${encodeURIComponent(message)}`';
// });

