import{test,expect} from "@playwright/test";

test("Demo2", async ({page,context})=>{
    await page.goto("https://webdriveruniversity.com/");

    const [Newpage]= await Promise.all([context.waitForEvent('page'),
         page.click("#button-clicks")]);

    await Newpage.waitForLoadState();
    await expect(Newpage.getByText("WebElement Click")).toBeVisible();
    await expect(Newpage.getByRole('heading',{name: "JavaScript Click"})).toBeVisible();
    await expect(Newpage.getByRole('heading',{name: "Action Move & Click"})).toBeVisible();

    await Newpage.locator("#button1").click();
    await expect(Newpage.getByText("Congratulations!")).toBeVisible();
    await expect(Newpage.getByText("Well done for successfully using the click() method!")).toBeVisible();
    await Newpage.getByRole("button", { name: "Close" }).click();
    
    await Newpage.locator("#button2").click();
    await expect(Newpage.getByText("It’s that Easy!!  Well I think it is.....")).toBeVisible();
    await Newpage.getByRole("button", { name: "Close" }).click();

    await Newpage.locator("#button3").click();
    await expect(Newpage.locator(".modal-title").last()).toContainText("Well done");
    await Newpage.getByRole("button", { name: "Close" }).click();
    

});
