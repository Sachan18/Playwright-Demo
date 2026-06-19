import{test,expect} from '@playwright/test';
test("PopUp",async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.goBack(); // it will take to the 1 URL
    await page.goForward(); // it will take to the second url
    await page.goBack();
    await expect(page.locator('#name')).toBeVisible();
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();
    page.on('dialog',dialog=> dialog.accept());
    await page.locator('#confirmbtn').click();
    await page.locator('#mousehover').hover();
    await page.locator('.mouse-hover-content').first().click();
    const Framepage= page.frameLocator('#courses-iframe');
    await Framepage.locator("a[href*='learning-path']:visible").click();
    await Framepage.locator("li a[href*='lifetime-access']:visible").click();
    const Freametext= await Framepage.locator(".text h2").textContent();
    console.log(Freametext);
    console.log(Freametext.split(" ") [1]);



});