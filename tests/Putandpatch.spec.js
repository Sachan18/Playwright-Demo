import{test,expect} from "@playwright/test";
test("Post call with Tocken",async({request})=>{

    const authdata={
    "username" : "admin",
    "password" : "password123"
}


    const response= await request.post("https://restful-booker.herokuapp.com/auth",
        {headers:{"content-type":"application/json"},data:authdata});
    const responsejson = await response.json();
    console.log(responsejson);
    const authtoken=responsejson.token;
    console.log("token is " + authtoken);



    const bookingdata= {
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01" },
    "additionalneeds" : "Breakfast"}

    const newBookingResponse = await request.post("https://restful-booker.herokuapp.com/booking",
        {headers:{"content-type":"application/json","Accept":"application/json"},
        data:bookingdata});
    const newBookingResponseJson = await newBookingResponse.json();
    console.log(newBookingResponseJson);
    const bookingid = newBookingResponseJson.bookingid;
    console.log("booking id is " + bookingid);

    const newbookdata = {
    "firstname" : "Arpit",
    "lastname" : "Sachan",
    "totalprice" : 2000,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2026-04-14",
        "checkout" : "2026-04-24"
    },
    "additionalneeds" : "Dinner"}

    const updatebookingresponse = await request.put("https://restful-booker.herokuapp.com/booking/"+bookingid,
        {headers:{"content-type":"application/json","Accept":"application/json",
        "Cookie": "token=" + authtoken},data:newbookdata});
    const updatebookingresponsejson = await updatebookingresponse.json();
    console.log(updatebookingresponsejson);
    expect(updatebookingresponsejson.additionalneeds).toContain("Dinner");
    expect(updatebookingresponsejson.totalprice).toContain(2000);

    




    
});