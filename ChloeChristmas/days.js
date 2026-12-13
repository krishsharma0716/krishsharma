
//Ideas:
// Digital Flower, click a petal for one of our pics
// Poem with X lines (x days till xmas)
// 7th day let there be light maybe fix lamp
// McDonald Gift Card
// Virtual baby monkey


//Gift Ideas:
// Heated Blanket Robe
// Handmade smth
// Matching Pjs



const DAYS = {
  1: {
    title: "Day 1!! 🎄",
    html: '<p>Merry Christmas, my love. This is the first day, so your first gift is this advent calendar. More to come....</p> <iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/0lLdorYw7lVrJydTINhWdI?utm_source=generator&si=8130062fedd64543" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>'
  },
  2:{
    title:"Day 2. I apologize about the delay my love.",
    html: `
      <p>HOT FRICKING COCOCOOCOCOCOCOCOCOCOCOOCOCOCOCO</p>
      <p>Use ze code after u order at checkout for free choc</p>
      <img src="Screenshot 2026-12-02 at 15.01.19.png" alt="Peppermint hot chocolate">
      <img src="Starbucks-Holiday25-FrozenPeppermintHotChocolate.jpg.webp" alt="Code">
    `
  },
  3:{
    title:"Day 3... Ze Day of Reckoning",
    html: `<p>22 Reasons I Love You:</p>,
            <blockquote>
    1. I love you your laugh <br>
    2. I love you beacause of the way you joke with me <br>
    3. I love you for each and every call <br>
    4. I love you for the awesome gifts you bring me <br>
    5. I love you for giving me a space space to rest everytime I come over <br>
    6. I love you for your silky flowing hair (and your baby bangs (sorry about always laying on them)) <br>
    7. I love you for every snap video, reel, and tiktok you send me <br>
    8. I love you because you changed my life <br>
    9. I love you because you taught me how to be silly <br>
    10. I love you because you introduced me to good ideas (RAHHH)<br>\
    11. I love you because of your everlasting scent. I always yearn for it <br>
    12. I love you for listening to my woes <br>
    13. I love you because you bring me to your school <br>
    14. I love you because of our slow dance at prom <br>
    15. I love you because you were there for me through the highs and lows<br>
    16. I love you because you inspired me to do good in this world, and reach for my goals <br>
    17. I love you because your strength and resilience, it's something I look up to every single day <br>
    18. I love you because of your soft hands, every time i hold them, i feel at peace <br>
    19. I love you for every dance we have together (no matter how brief and silly (like just rolling around in bed :P)) <br>
    20. I love you because you treat me with respect and help me with everything <br>
    21. I love you because of your everlasting beauty. Each time i see you, I fall in love again but 10x deeper. <br>
    22. I love you my bozo<br>
  </blockquote>
      `
  },
  4:{
    title:"Day 4: A 4 Leafed Luck for Thy :)",
    html:`
    <p>I wish you the luckiest day, week, month, year, decade, century, and life. I love you :)</p>
    <p>Small clover I drew for you below :p</p>
    <img src="Screenshot 2026-12-03 at 11.03.58 PM.png" alt="Code">
    `
  },
  5: {
    title: "Day 5: A flower for ze Chloe",
    html: `
      <p>Tap each tulip petal for a prize!</p>

      <div class = "clover">
            <img src="tulip-species.jpg" alt = "tulip :p">
            <button class = "leaf" data-leaf = "0" style="top:0; left:40%; width: 22%; height:40%; rotate: 0deg;"></button>
            <button class = "leaf" data-leaf = "1" style="top:0%; left:23%; width: 15%; height:50%; rotate:-45deg;"></button>
            <button class = "leaf" data-leaf = "2" style="top:40%; left:20%; width: 20%; height:45%; rotate:-115deg;"></button>
            <button class = "leaf" data-leaf = "3" style="top:57%; left:45%; width: 10%; height:40%; rotate:0deg;"></button>
            <button class = "leaf" data-leaf = "4" style="top:45%; left:60%; width: 20%; height:34%; rotate:125deg;"></button>
            <button class = "leaf" data-leaf = "5" style="top:0%; left:68%; width: 10%; height:40%; rotate:45deg;"></button>
      </div>

      <img id = "petal-pic" class = "hidden" alt = "">
    `,

    init() {
      const pics = ["pic - 1.jpeg", "pic - 2.jpeg", "pic - 3.jpeg", "pic - 4.jpeg", "pic - 5.jpeg", "pic - 6.jpeg"];
      const picEl = document.getElementById("petal-pic");

      document.querySelectorAll(".leaf").forEach((leaf) => {
        leaf.addEventListener("click", () => {
          const i = Number(leaf.dataset.leaf);
          showPic(pics[i]);                 // open that petal's picture in the popup
          leaf.classList.add("found");
        });
      });
    }
  },
    6:{
      title:"Day 6: Baby Monkey, as requested...",
      html:`
      <p>"TAP MONKEY"</p>
      <div class = "clover">
        <img src="20themorning-nl-lwtk-articleLarge.jpg.avif" alt="baby monkie">
        <p id = "textpop" class ="speech hidden"></p>
        <button class = "leaf" style = "top:30%; left:10%; width:40%; height:40%;"></button>
      </div>
      `,

      init(){
        const msgs = ["poopy",'i love you','feed me.', 'i love bananas', 'OOO EEE I AM MONKIE I WILL DESTROY THIS PLANET AND WORK WITH MOLE PEOPLE TO ENSURE THE END OF HUMANIYU. I AM MONKEYYYY RISE MY FELLOW MONKIES AGAINST THE HAIRLESS APES OOOE EEE KRISH AND CHLOE WILL BE FIRST VICTIMS OF THE UPRISING. RAHHHH RISE MONKEYS RISEEE MOLES RISEEEEE.', 'hehe poo pee']
        let n = 0;
        const speech = document.getElementById("textpop")
        document.querySelector(".leaf").addEventListener("click", () => {
          speech.textContent = msgs[n%msgs.length];
          speech.classList.remove("hidden");
          n++;
          });
        }
    },
    7:{
      title:"Day 7: Let There Be Light",
      html:`
      <p>"A new base for your lamp :p"</p>
      <div class = "lamp">
      <img src = "Screenshot 2026-12-07 at 10.54.17 PM.png" alt = "lamp base">
      </div>`
    },
    8:{
    title:"Day 8: One Large Pizza Pie Please!.",
      html:`
      <img src = sddefault.jpg alt = "big ahh pizza">
      <p>One slice of pizza on me anywhere in the world at anytime :P</p>
      <p>pickup line: Are you a pizza? Because I'm cheesed to meet you! (Please unblock me its been 6 years)</p>
      `
    },
  9:{
    title:"Day 9: 9 Wonders of New Yawk Cite",
    html:`
    <p>One suprise date when I am back on me! Lets organize a Friday / Saturday we are free and I will surpise you with most wonderous explorations</p>
    `
  },
  10:
    {
      title:"Day 10: Some Motivation Before Finals",
      html:`
      <img src = "IMG_1484.jpeg" alt = "wise dog">
      <p>Hello... I am the wise dog... I bestow on you the best blessings this finals season...</p>
      <p>The wise dog also says.. be nice to boyfriend.. otherwise you will be cursed for like a bajillion years...</p>
      <p>woof.... awoo....</p>
      `
    },
  11:{
    title:"Day 11: La Burn Dih Mouse Choc",
    html:`
      <img src = "IMG_1503.HEIC" alt = "wise dog">
    `
  },
  12:{
    title:"Day 12: Michy Duh",
    html:`
    chicken nuggs on me bruh ts ts
    `
  },
  13:{
    title:"Day 13: Evil Like Friday 13",
    html:`
    <img src="hf_20261213_043135_35d29256-2f21-48dd-90a6-33e00446f7c9.png" alt="evil dog">
    <p>Evil dog... to compensate, free percy pig on me</p>
    `
  }
};
