import{test,expect} from '@playwright/test';
test('Special Locator',async({page})=>{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator("[name='name']").first().fill("Arpit Sachan");
    await page.locator("[name='email']").fill("arpitsachan40@gmail.com");
    await page.getByPlaceholder("Password").fill("#Simba2442");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Gender").selectOption("Male");
    await page.getByLabel("Employed").click();
    await page.getByRole("button",{name:'Submit'}).click();
    expect(page.getByText('× Success! The Form has been')).toBeVisible();
    await page.getByRole("link",{name:'Shop'}).click();
    await page.locator("app-card").filter({hasText: 'Samsung Note 8'}).getByRole("button").click();
    await page.getByText("Checkout").click();
    expect(page.getByText("Samsung Note 8")).toBeVisible();
    await page.getByRole("button",{name:'checkout'}).click();
    await page.locator(".filter-input").pressSequentially("Ind");
    
    await page.getByText("India").click();
    await page.locator("label[for='checkbox2']").click();
    await page.getByRole("button",{name:'Purchase'}).click();
    await expect(page.getByText('× Success! Thank you! Your')).toBeVisible();





    
    
    
//await page.pause();
});
