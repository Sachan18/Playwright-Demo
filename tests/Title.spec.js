const { test, expect } = require('@playwright/test');
const { text } = require('node:stream/consumers');

test('Browser context test', async ({browser})=> {

   
   

   const context= await browser.newContext();
   const page= await context.newPage();
   const UserName= page.locator('#username');
   const PassWord= page.locator('#password');
   const SignIN= page.locator("#signInBtn");
   const CardTitle= page.locator(".card-body a");


   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const title= await page.title();
   console.log('Page Title is:',title);
   await UserName.fill("Rahulshetty");
   await PassWord.fill("Learning");

   await SignIN.click();
   console.log (await page.locator("[style*='block']").textContent());
   await expect(await page.locator("[style*='block']")).toContainText('Incorrect username/password.')

   await UserName.fill('rahulshettyacademy');
   await PassWord.fill('Learning@830$3mK2');
   await SignIN.click();
   
   //console.log (await CardTitle.nth(0).textContent());
   const AllTitle= await CardTitle.allTextContents();
   console.log(AllTitle);
    
   
});

test('UI login',async ({page})=>{
   const DocumentLink= page.locator("[href*='documents-request']");

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   await page.locator("#username").fill('rahulshettyacademy');
   await page.locator("#password").fill('Learning@830$3mK2');
   await page.locator("select.form-control").selectOption('Teacher');
   await page.locator(".checkmark").last().click();
   await page.locator("#okayBtn").click();
   console.log (await page.locator(".checkmark").last().isChecked());// thisreturn boolean value in output
   await expect (page.locator(".checkmark").last()).toBeChecked();
   await page.locator("#terms").click();
   await expect(page.locator("#terms")).toBeAttached();
   await page.locator("#terms").uncheck();
   console.log (expect (await page.locator("#terms").isChecked()).toBeFalsy());
   await expect(DocumentLink).toHaveAttribute("class","blinkingText");


   //await page.pause();
});

test('child window handling', async ({browser})=> {

   const context= await browser.newContext();
   const page= await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const DocumentLink= page.locator("[href*='documents-request']");

   const [newPage] =await Promise.all([
      context.waitForEvent('page'),
      DocumentLink.click(),
   ])

    const text= await newPage.locator(".red").textContent();
    console.log(text)
   




});

 
