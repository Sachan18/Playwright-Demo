import{test, expect} from "@playwright/test";
test("Get user",async({request})=>{
    const resp= await request.get("https://jsonplaceholder.typicode.com/posts/1");

    //to get status of the responce
    const respstatus= await resp.status();
    console.log(respstatus);
    // to get the status code of the responce
    const respstatustext = await resp.statusText();
    console.log(respstatustext);
    const responseBody = await resp.body();
    console.log(responseBody);
    const responsejson = await resp.json();
    console.log(responsejson);
    const responseHeaders = await resp.headers();
    console.log(responseHeaders);
    const responceheaderarray = await resp.headersArray();
    console.log(responceheaderarray);

// validation on responce
expect(respstatus).toBe(200);
expect(respstatustext).toBe("OK");
expect(resp.ok()).toBeTruthy();
expect(responsejson).toHaveProperty("userId",1);
expect(responsejson).toHaveProperty("id",1);
expect(responsejson.body).toContain("quia et suscipit");

});