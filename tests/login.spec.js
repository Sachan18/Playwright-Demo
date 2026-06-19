const {test, expect} = require ('@playwright/test');


test('loginpage', async  ({page}) => {

    const Products= page.locator(".card-body b");
    const Email= 'arpitsachan40@gmail.com'
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill(Email);
    await page.locator("#userPassword").fill('#Simba2442');
    await page.locator("#login").click();
    // await page.waitForLoadState('networkidle');
    await page.locator(".card-body").first().waitFor();

    const product = (await page.locator(".card-body b").nth(1).textContent());
    console.log(product);
    //console.log(await page.locator("[style*='text-transform: uppercase;']").allTextContents());
    await page.locator("//div[@class='row']//div[2]//div[1]//div[1]//button[2]").click();
    await page.locator("[routerlink*='cart']").click();
    await expect(page.locator("div[class='cartSection'] h3")).toContainText(product);
    await page.locator("//button[normalize-space()='Checkout']").click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 200 });
    const Dropdown= page.locator(".ta-results");
    await Dropdown.waitFor();
    const optionbutton= await Dropdown.locator("button").count();
    for(let i=0;i<optionbutton;i++)
    {
        const text= await Dropdown.locator("button").nth(i).textContent();
        console.log (text);
        if(text===" India")
        {
            await Dropdown.locator("button").nth(i).click();
            break;
        }
    }
    await page.locator(".ddl").first().selectOption("04");
    await page.locator('.ddl').last().selectOption("24");
    await page.locator(".input.txt").nth(1).fill("024");
    await page.locator('.input.txt').nth(2).fill("Arpit Sachan");
    await page.locator(".input.txt").nth(3).fill("Rahul");
    expect(page.locator(".user__name [type='text']").first()).toHaveText(Email);
    await page.locator(".action__submit").click();
    expect (page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const OrderID= await page.locator("label.ng-star-inserted").textContent();
    console.log(OrderID);
    await page.locator(".btn.btn-custom[routerlink='/dashboard/myorders']").click();
    await page.waitForSelector("th[scope='row']");
    const AllOrders=await page.locator("th[scope='row']").allTextContents();
    console.log(AllOrders);
    const cleanOrderID = OrderID.replace(/\s/g, '');
    await page.locator("button[class='btn btn-primary']").nth(0).click();
   

   
    
    

await page.pause();







});
