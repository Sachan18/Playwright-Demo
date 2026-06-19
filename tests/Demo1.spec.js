import{test,expect} from '@playwright/test';
import { promises } from 'node:dns';

test('Demo1',async({page,context})=>{
     await page.goto("https://webdriveruniversity.com/");

  // Handle new tab
  const [newPage] = await Promise.all([context.waitForEvent('page'),
    page.click('#contact-us')]);

  await newPage.waitForLoadState();

  // Validate page
  await expect(newPage.getByRole('heading', { name: 'CONTACT US'}).first()).toBeVisible();

  // Fill form
  await newPage.getByPlaceholder("First Name").fill("Arpit");
  await newPage.getByPlaceholder("Last Name").fill("Sachan");
  await newPage.getByPlaceholder("Email Address").fill("arpit.sachan40@gmail.com");
  await newPage.getByPlaceholder("Comments").fill("Hello, this is a message.");
  await newPage.getByRole("button", { name: "Submit" }).click();

  await expect(newPage.getByText("Thank You for your Message!")).toBeVisible();
  
  await newPage.goBack();
  await newPage.getByPlaceholder("Email Address").fill("arpit.sachan.com");
  await newPage.getByPlaceholder("Comments").clear();
  await newPage.getByPlaceholder("Comments").pressSequentially("Hello");
  await newPage.getByRole("button", { name: "Submit" }).click();
  await expect(newPage.getByText("Error: Invalid email address")).toBeVisible();


  await newPage.goBack();
  await newPage.getByPlaceholder("First Name").clear();
  await newPage.getByPlaceholder("Last Name").clear();
  await newPage.getByRole("button", { name: "Submit" }).click();
  await expect(newPage.getByText("Error: all fields are required")).toBeVisible();





  await newPage.close();
  // Handle new tab 2
  const [newpage2]=await Promise.all([context.waitForEvent('page'),
    page.click('#login-portal')]);

    await newpage2.waitForLoadState();
    await newpage2.getByPlaceholder("Username").fill("webdriver");
    await newpage2.getByPlaceholder("Password").fill("webdriver123");
    
    //await expect(newpage2.getByText("validation succeeded")).toBeVisible();
    newpage2.once("dialog", async dialog=>{
      console.log(dialog.message());
      expect(dialog.message()).toBe("validation succeeded");
      
      await dialog.accept();
    });
    await newpage2.getByRole("button", { name: "Login" }).click();


    await newpage2.getByPlaceholder("Username").fill("webdrive");
    await newpage2.getByPlaceholder("Password").fill("webdriver");
    //await newpage2.getByRole("button", { name: "Login" }).click();
    newpage2.once("dialog", async dialog =>{
      console.log(dialog.message());
      expect(dialog.message()).toContain("validation failed");
      await dialog.accept();  
    });
    await newpage2.getByRole("button", { name: "Login" }).click();
    await newpage2.pause();



});
