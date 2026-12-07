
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
  5:{
    title:"Day 5: A flower for ze Chloe",
    html:`
      <p>Tap each tulip petal for a prize!</p>

      <div class = "flower">
            <img src="tulip-species.jpg" alt = "tulip :p">
            <button class = "flower" data-petal = "0" style"top:0; left:50%; width: 22%; height:30%; transform: rotate(0deg);"></button>
            <button class = "flower" data-petal = "1" style"top:2%; left:20%; width: 15%; height:20%; transform: rotate(-45deg);"></button>
            <button class = "flower" data-petal = "2" style"top:65%; left:85%; width: 20%; height:25%; transform: rotate(-115deg);"></button>
            <button class = "flower" data-petal = "3" style"top:60%; left:50%; width: 22%; height:30%; transform: rotate(0deg);"></button>
            <button class = "flower" data-petal = "4" style"top:60%; left:60%; width: 23%; height:25%; transform: rotate(125deg);"></button>
            <button class = "flower" data-petal = "5" style"top:30%; left:70%; width: 22%; height:30%; transform: rotate(45deg);"></button>
      </div>

      <img id = "petal-pic" class = "hidden" alt = "">
    `,

    init() {
      const pics = ["pic - 1.jpg", "pic - 2.jpg", "pic - 3.jpg", "pic - 4.jpg", "pic - 5.jpg", "pic - 6.jpg"];
      const picEl = document.getElementById("petal-pic");

      document.querySelectorAll(".leaf").forEach((leaf) => {
        leaf.addEventListener("click", () => {
          const i = Number(leaf.dataset.leaf);
          showPic(pics[i]);                 // open that petal's picture in the popup
          leaf.classList.add("found");
        });
      });
    }
  }
};
