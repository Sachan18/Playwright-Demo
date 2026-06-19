import{test,expect} from "@playwright/test";
test("Post call with Tocken",async({request})=>{

    const authdata={
    "username" : "admin",
    "password" : "password123"
}


    const response= await request.post("https://restful-booker.herokuapp.com/auth",
        {headers:{"content-type":"application/json"},
        data:authdata});
    const responsejson = await response.json();
    console.log(responsejson);
    const token=responsejson.token;
    console.log(token);
    const respstatus = await response.status();
    console.log(respstatus);
    const respstatustext = await response.statusText();
    console.log(respstatustext);
    //const responseBody = await response.body();

    //const responseHeaders = await response.headers();
    //const responseHeaderArray = await response.headersArray();
    
    
    //console.log(responseBody);
    //console.log(responseHeaders);
    //console.log(responseHeaderArray);

expect(respstatus).toBe(200);
expect(respstatustext).toBe("OK");
expect(responsejson).toHaveProperty("token");
expect(token).not.toBeNull();
});

test.only("Post call with booking data",async({request})=>{

    const bookingdata={
    "firstname" : "Arpit",
    "lastname" : "Sachan",
    "totalprice" : 1500,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2026-04-24",
        "checkout" : "2026-04-25"
    },
    "additionalneeds" : "Breakfast"
}


    const response= await request.post("https://restful-booker.herokuapp.com/booking",
        {headers:{"content-type":"application/json"},
        data:bookingdata});
    const responsejson = await response.json();
    console.log(responsejson);
    const bookingid=responsejson.bookingid;
    console.log(bookingid);
    const respstatus = await response.status();
    console.log(respstatus);
    const respstatustext = await response.statusText();
    console.log(respstatustext);

    expect(respstatus).toBe(200);
expect(respstatustext).toBe("OK");
expect(responsejson).toHaveProperty("bookingid");
expect(bookingid).not.toBeNull();
expect(responsejson.booking.firstname).toBe("Arpit");
expect(responsejson.booking.lastname).toBe("Sachan");
expect(responsejson.booking.totalprice).toBe(1500);
expect(responsejson.booking.depositpaid).toBe(true);
expect(responsejson.booking.bookingdates.checkin).toBe("2026-04-24");
expect(responsejson.booking.bookingdates.checkout).toBe("2026-04-25");
expect(responsejson.booking.additionalneeds).toBe("Breakfast");

});