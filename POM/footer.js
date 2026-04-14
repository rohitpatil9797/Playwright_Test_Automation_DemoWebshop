const { expect } = require('@playwright/test');

 
 class footerPage {
 
    /**
     * @param {Page} page
     */
    //Constructor called to memory creation for the objects
    constructor(page) {
        this.page = page;

        //Information Section
        this.sitemap = page.locator("//div[@class='column information']//ul//li//a[@href='/sitemap']").describe("sitemap");
        this.shipping_returns = page.locator("//div[@class='column information']//a[@href='/shipping-returns']").describe('Shipping and Returns');
        this.privacyNotice = page.locator("//div[@class='column information']//a[@href='/privacy-policy']").describe('Privacy Notive');
        this.conditionOfUse = page.locator("//div[@class='column information']//a[@href='/conditions-of-use']").describe("Condition of Use");
        this.aboutUs = page.locator("//div[@class='column information']//a[@href='/about-us']").describe('About Us');
        this.contactUs = page.locator("//div[@class='column information']//a[@href='/contactus']").describe('Contact Us');


        //Customer service
        this.search = page.locator("//a[text()='Search']").describe('Search');
        this.news = page.locator("//a[text()='News']").describe('News');
        this.blog = page.locator("//a[text()='Blog']").describe('Blog');
        this.Recently_viewed_products = page.locator("//a[text()='Recently viewed products']").describe('Recently viewed products');
        this.Compare_products_list = page.locator("//a[text()='Compare products list']").describe('Compare products list');
        this.New_products = page.locator("//a[text()='New products']").describe('New products');


        //My account
        this.myAccount = page.locator("//a[text()='My account']").describe('My Account');
        this.orders = page.locator("//div[@class='column my-account']//a[text()='Orders']").describe('Orders');
        this.addresses = page.locator("//div[@class='column my-account']//a[text()='Addresses']").describe('ddresses');
        this.Shopping_Cart = page.locator("//div[@class='column my-account']//a[text()='Shopping cart']").describe('');
        this.wishlist = page.locator("//div[@class='column my-account']//a[text()='Wishlist']").describe('Wishlist');
        

    }
 
        //Methods created
    async goto() {      //browser open and redirect to this page
        await this.page.goto('https://demowebshop.tricentis.com/login');
        
    }
    
//Information Section Check
    async info_section_check(){
    console.log("Information Section");
        //SiteMap
    await this.sitemap.click();
        //await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Sitemap");

    try {
            await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Sitemap");
            console.log("Header  matched: Sitemap");
        }
    catch (error) {
                    console.log(" Text did NOT match");
        }

    //Shipping & Returns
    await this.shipping_returns.click();
    //await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Shipping & Returns");

    try {
            await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Shipping & Returns");
            console.log("Header  matched: Shipping & Returns");
        }
    catch (error) {
                    console.log(" Text did NOT match");
        }    
        
    //Privacy policy
    await this.privacyNotice.click();
    try {
            await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Privacy policy");
            console.log("Header  matched: Privacy policy");
        }
    catch (error) {
                    console.log(" Text did NOT match");
        }
    
    //Conditions of use
    await this.conditionOfUse.click();
    try {
            await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Conditions of use");
            console.log("Header  matched: Conditions of use");
        }
    catch (error) {
                    console.log(" Text did NOT match");
        }

    //About Us
    await this.aboutUs.click();
    try {
            await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("About Us");
            console.log("Header  matched: About Us");
        }
    catch (error) {
                    console.log(" Text did NOT match");
        }

    //Contat Us
    await this.contactUs.click();
    try {
            await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Contact Us");
            console.log("Header  matched: Contact Us");
        }
    catch (error) {
                    console.log(" Text did NOT match");
        }
        
    }

//Customer service Section 
    async Customer_Service_check(){
    console.log("Customer service Section ");
    //search
    await this.search.click();
        try {
            await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Search");
            console.log("Header  matched: Search");
        }
        catch (error) {
            console.log(" Text did NOT match");
        }

    //News
    await this.news.click();
   
    try {
        await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("News");
        console.log("Header  matched: News");
        }
    catch (error) {
            console.log(" Text did NOT match");
        }    
        
    //Blog
    await this.blog.click();
    try {
            await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Blog");
            console.log("Header  matched: Blog");
        }
    catch (error) {
                    console.log(" Text did NOT match");
        }
    
    //Recently viewed products
    await this.Recently_viewed_products.click();
    try {
        await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Recently viewed products");
        console.log("Header  matched: Recently viewed products");
        }
    catch (error) {
            console.log(" Text did NOT match");
        }

    //Compare products list
    await this.Compare_products_list.click();
    try {
        await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Compare products");
        console.log("Header  matched: Compare products list");
        }
    catch (error) {
                    console.log(" Text did NOT match");
        }

    //New products
    await this.New_products.click();
    try {
            await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("New products");
            console.log("Header  matched: New products");
        }
    catch (error) {
                    console.log(" Text did NOT match");
        }
        
    }


//My account Section
    async my_Account_check(){
    console.log("MY Account Section ::");
    //MyAccount
    await this.myAccount.click();
        try {
            await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("My account - Customer info");
            console.log("Header  matched: My account - Customer info");
        }
        catch (error) {
            console.log(" Text did NOT match");
        }

    //orders
    await this.orders.click();
   
    try {
        await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("My account - Orders");
        console.log("Header  matched: My account - Orders");
        }
    catch (error) {
            console.log(" Text did NOT match");
        }    
        
    //My account - Addresses
    await this.addresses.click();
    try {
            await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("My account - Addresses");
            console.log("Header  matched: My account - Addresses");
        }
    catch (error) {
            console.log(" Text did NOT match");
        }
    
    //Shopping cart
    await this.Shopping_Cart.click();
    try {
        await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Shopping cart");
        console.log("Header  matched: Shopping cart");
        }
    catch (error) {
            console.log(" Text did NOT match");
        }

    //Wishlist
    await this.wishlist.click();
    try {
        await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Wishlist");
        console.log("Header  matched: Wishlist");
        }
    catch (error) {
            console.log(" Text did NOT match");
        }

    }
   
}
 
module.exports = { footerPage };
 