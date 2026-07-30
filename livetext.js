const liveText = `I was never ready for you 
Was not looking for love 
Then you came with that big smile on your face 
Sitting next to me and I was like why?
 But Something was different this time 
At first I was too afraid to give you a try
But that spark in your eyes says otherwise 
I was fallen deep from sorry I am not wanting a relationship to dating you and then being in a relationship from a meaningless break to talking again you have been the most beautiful chapter of my life this year and today is your day 
I stand with you no matter what is against you
Your smile and that cute laugh is my instant mood lifter
That brown t shirt or the red shirt 
You are the most beautiful girl for me 
Today is your day 
Happy girlfriends day love
Never imagined that will share this day with you
At last I just want to say something that is 
Ha choone(touch) se badhta hoga 
Na choone se ghatta nahi 
Sade , gale , gahre badhe voh ishq kya
Happy girlfriends day
Love you a lot ❤️ ❤️ ❤️
 _
I LOVE YOU
_ _
ICH LIEBE DICH
_ _
TE IUBESC
_ _
ΣΕ ΑΓΑΠΩ
_ _
Я ТЕБЯ ЛЮБЛЮ
_ _
MILUJI TĚ
_ _
愛してます
_ _
我爱你
_ _
मुझे तुमसे प्यार है`;
const typedText = document.getElementById("typed-text");
const cursor = document.getElementById("cursor");

let index = 0;

function typeNextChar() {
  if (index < liveText.length) {
    typedText.textContent += liveText.charAt(index);
    index++;
    setTimeout(typeNextChar, 80);
  }
}

window.addEventListener("load", typeNextChar);
