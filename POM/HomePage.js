const { expect } = require('@playwright/test');
const { describe } = require('node:test');


        const expectedProduct1 = "Build your own expensive computer";
        const expectedProduct2 = "Smartphone";
        const expectedQty = "2";
 class HomePage {
 
    /**
     * @param {Page} page
     */
    //Constructor called to memory creation for the objects
    constructor(page) {
        this.page = page;
        this.homeurl = 'https://demowebshop.tricentis.com/';
        this.search_box = page.locator("//input[@id='small-searchterms']").describe("Search Box");
        this.search_btn = page.locator("//input[@class='button-1 search-box-button']").describe('Search Button');
        //this.addToCart = page.locator("//*[@id='add-to-cart-button-75']").describe('Add To Cart');
        this.addedToCart_Msg = page.locator("//*[@class='content']").describe("Added to Cart Message");

        this.cart = page.locator("//a[@href='/cart']//span[@class='cart-label']").describe("Cart Button");
        this.cartProduct = page.locator("//a[@class='product-name']").describe("Cart List");
        this.orderQty = page.locator("//input[@class='qty-input']").describe("Order Quantity");

        this.selectCountry = page.locator("//select[@class='country-input']").describe("Select Country");
        this.zip = page.locator("//input[@class='zip-input']").describe("Zip Code");
        this.estimate_shipping = page.locator("//input[@class='button-2 estimate-shipping-button']").describe("Estimate Shiping button");

        this.IAgree_checkbox = page.locator("//input[@name='termsofservice']").describe("I Agree Checkbox");
        this.checkOut_btn = page.locator("//button[@class='button-1 checkout-button']").describe("Checkout");

    }
 
        

        //Methods created
    async gotoLandingPage() {      //browser open and redirect to this page
        await this.page.goto('https://demowebshop.tricentis.com/');
       
    }
 
    async search_ExpensiveComputer() {          //searching and Addin into cart the Expensive Computer product
       await this.search_box.fill(expectedProduct1);
       await this.search_btn.click();
       
       this.ExpensivePC = this.page.locator("//input[@class='button-2 product-box-add-to-cart-button']").describe("Expensive Computer");
        //await expect(this.ExpensivePC).toBeVisible(); 
       await this.ExpensivePC.click();
       
       await this.page.locator('//*[@id="product_attribute_74_5_26_82"]').check();
       await this.page.locator('//*[@id="product_attribute_74_6_27_85"]').check();
       await this.page.locator('//*[@id="product_attribute_74_3_28_87"]').check();
       await this.page.locator('//*[@id="product_attribute_74_8_29_89"]').check();
       await this.page.locator("//input[@id='addtocart_74_EnteredQuantity']").fill(expectedQty);
       await this.page.locator("//input[@id='add-to-cart-button-74']").click();

       await expect(this.addedToCart_Msg).toBeVisible();        //Assertion
       await expect(this.addedToCart_Msg).toContainText("The product has been added to your ");
       console.log(`${expectedProduct1} with qty ${expectedQty} added into Cart.`);
    }
    
    async check_cart() {
        await this.cart.click(); // Go to cart page

        // Locate all cart rows
        const cartRows = this.page.locator('tr.cart-item-row');

        // Filter rows containing expectedProduct
        const productRow = cartRows.filter({ hasText: expectedProduct1 });

        // Get the number of matching rows
        const count = await productRow.count();

        // Assert that at least one row exists
        if (count === 0) {
            throw new Error(`Product "${expectedProduct1}" not found in the cart!`);
        }
            else
        console.log(`"${expectedProduct1}" is present in the Cart. Found ${count} row(s).`);


        // Check quantity for each row (or just first one if that is sufficient)
        for (let i = 0; i < count; i++) {
            const row = productRow.nth(i);
            const qty = await row.locator('input.qty-input').inputValue(); // get the qty from input box
            if (qty !== expectedQty) 
            {
                    throw new Error(`Quantity mismatch for "${expectedProduct1}" in row ${i + 1}: expected ${expectedQty}, found ${qty}`);
            }
        }

        console.log(`All occurrences of "${expectedProduct1}" have the expected quantity: ${expectedQty}`);

        }

    
}
 
module.exports = { HomePage };
 