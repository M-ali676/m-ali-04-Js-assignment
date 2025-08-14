//______________________________ Q-01 Display current date and time ______________________//

// var currentDate = new Date();
// alert("Current Date and Time: " + currentDate);

//______________________________ Q-02 Alert current month in words __________________________//

// var monthNames = ["January", "February", "March", "April", "May", "June",
//      "July", "August", "September", "October", "November", "December"
// ];
// var now = new Date();
// var month = monthNames[now.getMonth()];
// alert("Current Month: " + month);

//______________________________ Q-03 Alert first three letters of current day _____________________//

// var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// var today = new Date();
// var day = dayNames[today.getDay()];
// alert("Today is: " + day);

//_____________________________ Q-04 "It's Fun day" if it's Saturday or Sunday ________________________//

// var today = new Date().getDay();
// if (today === 0 || today === 6) {
//     alert("It's Fun day");
// }
// alert("It's Fun day");

//___________________________ Q-05 first fifteen day or last day of the month _______________________________//

// var date = new Date().getDate();
// if (date < 16) {
//     alert("First fifteen day of the month");
// } else {
//     alert("Last days of the month");
// }

//___________________________ Q-06 Minutes since jan 1, 1970 __________________________________//

// var today = new Date();
// var minutesSince1970 = today.getTime() / (1000 * 60);
// alert("Minutes since Jan 1, 1970: " + minutesSince1970);

//_______________________________ Q-07 AM or PM _______________________________________//

// var hours = new Date().getHours();
// if (hours < 12) {
//     alert("It's AM")
// } else {
//     alert("It's PM");
// }

//_____________________________________ Q-08 December 2020 ki date batio ________________________//

// var laterDate = new Date(2020, 11, 31);
// alert("Later Date: " + laterDate);

//_______________________________________ Q-09 Ramzan se kitne din Guzrgy? ________________________//

// var ramadanDate = new Date("March 18, 2025");
// var today = new Date();
// var diff = today - ramadanDate
// var daysPassed = Math.floor(diff / (1000 * 60 * 24));
// alert(daysPassed + "din guzr chukay hain");

//________________________________ Q-10 Seconds since beginning of 2015? _______________________________//

// var refDate = new Date();
// var start2015 = new Date("January 1, 2015");
// var seconds = (refDate - start2015) / 1000;
// alert("Seconds since beginning of 2015: " + seconds);
