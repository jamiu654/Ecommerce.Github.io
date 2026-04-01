
    const header = document.querySelector(".section")
    console.log("header")   

    console.log(header)

async function fetchProducts() {
    const response = await fetch('https://dummyjson.com/products/category/smartphones')
    const data = await response.json()
    console.log(data)

    const Products = data.products

    console.log(Products)


 Products.forEach(function(product) {
    console.log(product)
    const iphone =`
    
    <div>
            <img src=${product.images[2]} alt="">
            <div class="gap">
                <P>${product.description}</P>
                    <div class="flex">
                <h3>${product.price}</h3>
                <button>BUY HERE</button>
                    </div>
            </div>
        </div>
    
`

header.insertAdjacentHTML('beforeend', iphone) 
})

}

   




fetchProducts()