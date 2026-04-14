const { expect } = require('@playwright/test');

 
 class sidebarPage {
 
    /**
     * @param {Page} page
     */
    //Constructor called to memory creation for the objects
    constructor(page) {
        this.page = page;

        //Categories Section
        this.books = page.locator("//div[@class='listbox']//a[contains(text(),'Books')]").describe("Books");
        this.computers = page.locator("//div[@class='listbox']//a[contains(text(),'Computers')]").describe('computers');
        this.desktops = page.locator("//a[normalize-space()='Computers']/following-sibling::ul[@class='sublist']//a[contains(text(),'Desktops')]").describe("Desktops");
        this.notebooks = page.locator("//a[normalize-space()='Computers']/following-sibling::ul[@class='sublist']//a[contains(text(),'Notebooks')]").describe("Notebooks");
        this.accessories = page.locator("//a[normalize-space()='Computers']/following-sibling::ul[@class='sublist']//a[contains(text(),'Accessories')]").describe("Accessories");
        
        this.electronics = page.locator("//div[@class='listbox']//a[contains(text(),'Electronics')]").describe('Electronics');
        this.camera_photos = page.locator("//a[normalize-space()='Electronics']/following-sibling::ul[@class='sublist']//a[contains(text(),'Camera, photo')]").describe('camera_photos');
        this.cell_phones = page.locator("//a[normalize-space()='Electronics']/following-sibling::ul[@class='sublist']//a[contains(text(),'Cell phones')]").describe('cell_phones');

        this.digital_downloads = page.locator("//div[@class='listbox']//a[contains(text(),'Digital downloads')]").describe("Digital Downloads");

        this.apparel_Shoes = page.locator("//div[@class='listbox']//a[contains(text(),'Apparel & Shoes')]").describe("Apparel & Shoes");
        
        this.jewelry = page.locator("//div[@class='listbox']//a[contains(text(),'Jewelry')]").describe('Jewelry');
        
        this.gift_cards = page.locator("//div[@class='listbox']//a[contains(text(),'Gift Cards')]").describe('Gift Cards');

        //Sorting Menus
        this.sort_by = page.locator("//select[@id='products-orderby']").describe("Sort By");
        this.display = page.locator("//select[@id='products-pagesize']").describe("Display Count");
        this.view = page.locator("//select[@id='products-viewmode']").describe("View as");

    }
 
        
    // async goto() {      //browser open and redirect to this page
    //     await this.page.goto('https://demowebshop.tricentis.com/login');
        
    // }
    
    async Categories_section_check(){
        console.log("\n Categories Section \n");

            await this.books.click();
            try {
                await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Books");
                console.log("Header matched: Books \n");
                }
            catch (error) {
                console.log(" Text did NOT match");
                }

            console.log("From Books Page selecting the Drop Down :-")
            //Drop down selection
            await this.sort_by.selectOption({ label: 'Name: A to Z'});
            console.log("Selected Sort By :: Name: A to Z");
            
            await this.display.selectOption({label: '12'});
            console.log("Selected Grid: 12");

            await this.view.selectOption({label: 'Grid'});
            console.log("Selected Grid: Grid \n")



            await this.computers.click();
            try {
                await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Computers");
                console.log("Header matched: Computers \n");
                }
            catch (error) {
                console.log(" Text did NOT match");
                }

            //sublist
            await this.computers.click();
            await this.desktops.click();
            try {
                await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Desktops");
                console.log("Header matched: Desktops");
                }
            catch (error) {
                console.log(" Text did NOT match");
                }
            console.log("\nFrom Desktop Page selecting the Drop Down :-")
            //Drop down selection
            await this.sort_by.selectOption({ label: 'Name: A to Z'});
            console.log("Selected Sort By :: Name: A to Z");
            
            await this.display.selectOption({label: '12'});
            console.log("Selected Grid: 12");

            await this.view.selectOption({label: 'Grid'});
            console.log("Selected Grid: Grid")

            console.log("\nRedirected to Notebooks page ");
            await this.computers.click();
            await this.notebooks.click();
            try {
                await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Notebooks");
                console.log("Header matched: Notebooks");
                }
            catch (error) {
                console.log(" Text did NOT match");
                }
            
            console.log("\nFrom Notebooks Page selecting the Drop Down :-")
            //Drop down selection
            await this.sort_by.selectOption({ label: 'Name: A to Z'});
            console.log("Selected Sort By :: Name: A to Z");
            
            await this.display.selectOption({label: '12'});
            console.log("Selected Grid: 12");

            await this.view.selectOption({label: 'Grid'});
            console.log("Selected Grid: Grid \n")


            await this.computers.click();
            await this.accessories.click();
            try {
                await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Accessories");
                console.log("Header matched: Accessories");
                }
            catch (error) {
                console.log(" Text did NOT match");
                }
            
            console.log("\nFrom Accessories Page selecting the Drop Down :-")
            //Drop down selection
            await this.sort_by.selectOption({ label: 'Name: A to Z'});
            console.log("Selected Sort By :: Name: A to Z");
            
            await this.display.selectOption({label: '12'});
            console.log("Selected Grid: 12");

            await this.view.selectOption({label: 'Grid'});
            console.log("Selected Grid: Grid \n")

            

            
            await this.electronics.click();
            try {
                await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Electronics");
                console.log("Header matched: Electronics");
                }
            catch (error) {
                console.log(" Text did NOT match");
                }
            
            //sublist
            await this.electronics.click();
            await this.camera_photos.click();
            try {
                await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Camera, photo");
                console.log("Header matched: Camera, photo");
                }
            catch (error) {
                console.log(" Text did NOT match");
                }
            console.log("\nFrom Camera & Photos Page selecting the Drop Down :-")
            //Drop down selection
            await this.sort_by.selectOption({ label: 'Name: A to Z'});
            console.log("Selected Sort By :: Name: A to Z");
            
            await this.display.selectOption({label: '12'});
            console.log("Selected Grid: 12");

            await this.view.selectOption({label: 'Grid'});
            console.log("Selected Grid: Grid \n")


            await this.electronics.click();
            await this.cell_phones.click();
            try {
                await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Cell phones");
                console.log("Header matched: Cell phones");
                }
            catch (error) {
                console.log(" Text did NOT match");
                }
            
            console.log("\nFrom Cell Phones Page selecting the Drop Down :-")
            //Drop down selection
            await this.sort_by.selectOption({ label: 'Name: A to Z'});
            console.log("Selected Sort By :: Name: A to Z");
            
            await this.display.selectOption({label: '12'});
            console.log("Selected Grid: 12");

            await this.view.selectOption({label: 'Grid'});
            console.log("Selected Grid: Grid \n")


        //apparel_Shoes
            await this.apparel_Shoes.click();
            try {
                await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Apparel & Shoes");
                console.log("Header matched: Apparel & Shoes");
                }
            catch (error) {
                console.log(" Text did NOT match");
                }
            
            console.log("\nFrom Apparel & Shoes Page selecting the Drop Down :-")
            //Drop down selection
            await this.sort_by.selectOption({ label: 'Name: A to Z'});
            console.log("Selected Sort By :: Name: A to Z");
            
            await this.display.selectOption({label: '12'});
            console.log("Selected Grid: 12");

            await this.view.selectOption({label: 'Grid'});
            console.log("Selected Grid: Grid \n")
            
        
            //Digital downloads
            await this.digital_downloads.click();
            try {
                await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Digital downloads");
                console.log("Header matched: Digital downloads");
                }
            catch (error) {
                console.log(" Text did NOT match");
                }

        //Jewelry
            await this.jewelry.click();
            try {
                await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Jewelry");
                console.log("Header matched: Jewelry");
                }
            catch (error) {
                console.log(" Text did NOT match");
                }   
            
            console.log("\nFrom Jewelry Page selecting the Drop Down :-")
            //Drop down selection
            await this.sort_by.selectOption({ label: 'Name: A to Z'});
            console.log("Selected Sort By :: Name: A to Z");
            
            await this.display.selectOption({label: '8'});
            console.log("Selected Grid: 12");

            await this.view.selectOption({label: 'Grid'});
            console.log("Selected Grid: Grid \n")
            
            
        //Gift Cards    
            await this.gift_cards.click();
            try {
                await expect(this.page.locator("//div[@class='page-title']//h1")).toHaveText("Gift Cards");
                console.log("Header matched: Gift Cards");
                }
            catch (error) {
                console.log(" Text did NOT match");
                }  
            
            console.log("\nFrom Gift Cards Page selecting the Drop Down :-")
            //Drop down selection
            await this.sort_by.selectOption({ label: 'Name: A to Z'});
            console.log("Selected Sort By :: Name: A to Z");
            
            await this.display.selectOption({label: '12'});
            console.log("Selected Grid: 12");

            await this.view.selectOption({label: 'List'});
            console.log("Selected Grid: List")
    }


   
}
 
module.exports = { sidebarPage };
 