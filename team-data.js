/**
 * ============================================================================
 * OFFICE CHRISTMAS EXPERIENCE — CONFIGURATION
 * ============================================================================
 * Edit this file to customize your team, photos, ribbons, Secret Santa
 * messages, team photo, and optional shared Wish Wall database.
 *
 * Personal links:
 *   Add ?name=Shaily (or ?to=Shaily) to the URL to greet someone personally!
 *   Example: https://your-site.netlify.app/?name=Shaily
 * ============================================================================
 */

window.CHRISTMAS_CONFIG = {
  companyName: "Our Office Family",
  headline: "Merry Christmas & Happy New Year!",
  subheadline: "Tap any hanging bauble to read a holiday wish and fun fact.",

  // Finale Group / Team Photo
  // Put your real photo in images/team-photo.jpg, or leave as "" for the festive placeholder
  teamPhoto: {
    image: "images/team-photo.jpg",
    caption: "Our Amazing Office Crew — Ready for an Incredible 2027!"
  },

  // Wish Wall Database Configuration
  // Default "local" stores greetings in the browser's localStorage (works offline).
  // For a live shared wall across all colleagues, switch provider to "supabase" or "firebase"
  // and paste your free project credentials below.
  wishWall: {
    provider: "local", // "local" | "supabase" | "firebase"
    supabaseUrl: "",
    supabaseAnonKey: "",
    supabaseTable: "wishes",
    firebaseDbUrl: ""
  },

  // Secret Santa Compliments & Office-Friendly Jokes
  secretSantaMessages: [
    "Secret Santa says: Your positive energy makes even Monday mornings feel lighter!",
    "Why did the developer go broke at Christmas? Because they used up all their cache!",
    "Secret Santa says: Someone on the team is secretly grateful for how helpful you always are.",
    "What do you call an elf who sings? A wrapper!",
    "Secret Santa says: You're the reason our team hits big goals and still has fun doing it.",
    "Why does Santa go down the chimney? Because it soots him!",
    "Secret Santa says: Wishing you a holiday season full of cozy cocoa and zero urgent pings!",
    "What kind of music do elves listen to? Wrap music!",
    "Secret Santa says: Your attention to detail never goes unnoticed. Keep shining in 2027!"
  ],

  // Tree Tiers (displayed bottom-to-top during the lighting sequence, CEO at the top)
  tiers: {
    ceo: {
      label: "Leadership • CEO",
      ribbonColor: "#fbbf24", // Gold
      members: [
        {
          name: "Shaily Gupta",
          role: "CEO",
          image: "",
          wish: "Thank you for an incredible year of dedication, creativity, and teamwork. Merry Christmas!",
          funFact: "Always brings inspiring energy and big ideas to every team huddle."
        },
        {
          name: "Ishaan Narang",
          role: "CEO",
          image: "",
          wish: "Wishing everyone and their families a joyful Christmas and an extraordinary 2027!",
          funFact: "Celebrates every milestone win with the whole crew."
        }
      ]
    },
    tl: {
      label: "Team Leaders",
      ribbonColor: "#ef4444", // Crimson Red
      members: [
        {
          name: "Chanda Prajapati",
          role: "Sales",
          image: "",
          wish: "Cheers to all our closed deals and big wins—have a magical Christmas!",
          funFact: "Can turn any tough call into a win with a smile."
        },
        {
          name: "Hitesh Sharma",
          role: "Sales",
          image: "",
          wish: "May your holidays be filled with warmth, laughter, and new records in 2027!",
          funFact: "Always keeps the sales floor motivated and upbeat."
        },
        {
          name: "Jasmeet Kaur",
          role: "Social Media",
          image: "",
          wish: "Wishing you viral joy, festive reels, and cozy winter evenings!",
          funFact: "Spots trending audio before it even hits the feed."
        },
        {
          name: "Kissna Gupta",
          role: "Performance Marketing",
          image: "",
          wish: "High ROAS, zero stress, and a very Merry Christmas!",
          funFact: "Loves optimizing campaigns almost as much as holiday desserts."
        }
      ]
    },
    management: {
      label: "Management",
      ribbonColor: "#3b82f6", // Royal Blue
      members: [
        {
          name: "Diksha Mahour",
          role: "HR",
          image: "images/diksha.jpg",
          wish: "Sending warmth, happiness, and holiday cheer to our amazing office family!",
          funFact: "Makes every office celebration unforgettable."
        },
        {
          name: "Anjali",
          role: "HR",
          image: "images/anjali.jpg",
          wish: "Wishing everyone peaceful holidays and a bright start to 2027!",
          funFact: "Always there with a helping hand and a warm greeting."
        },
        {
          name: "Kashish Singh",
          role: "EA/PC",
          image: "",
          wish: "May your calendar be clear and your holidays full of joy!",
          funFact: "Keeps every schedule running like clockwork."
        }
      ]
    },
    team: {
      label: "Our Amazing Team",
      ribbonColor: "#10b981", // Emerald Green
      members: [
        {
          name: "Ankit Kushwaha",
          role: "Performance Marketing",
          image: "",
          wish: "Merry Christmas! Wishing you a bright and successful 2027!",
          funFact: "Always tracking the numbers with laser focus."
        },
        {
          name: "Vanshika",
          role: "Sales",
          image: "",
          wish: "Happy Holidays to the best office team!",
          funFact: "Brings great energy to every client conversation."
        },
        {
          name: "Nickey Sharma",
          role: "Sales",
          image: "",
          wish: "May your holidays sparkle with joy and celebration!",
          funFact: "Always ready to jump in and support the team."
        },
        {
          name: "Surbhi",
          role: "Sales",
          image: "",
          wish: "Wishing you warmth, smiles, and a wonderful New Year!",
          funFact: "Keeps the team spirit high all year round."
        },
        {
          name: "Piyush Mittal",
          role: "Web Developer",
          image: "",
          wish: "Zero bugs, fast builds, and a very Merry Christmas!",
          funFact: "Turns coffee into clean code faster than Santa's sleigh."
        },
        {
          name: "Sarika",
          role: "Web Developer",
          image: "",
          wish: "Wishing everyone pixel-perfect holidays and a great 2027!",
          funFact: "Notices even a 1px alignment detail."
        },
        {
          name: "Rishika",
          role: "Social Media",
          image: "",
          wish: "May your feed be full of festive cheer and happy moments!",
          funFact: "Always has the sharpest creative captions ready."
        },
        {
          name: "Diya Sood",
          role: "Social Media",
          image: "",
          wish: "Sending warm holiday wishes and creative vibes for 2027!",
          funFact: "Brings fresh ideas to every brainstorm."
        },
        {
          name: "Sanvi",
          role: "Social Media",
          image: "",
          wish: "Merry Christmas! Hope your holidays are cozy and bright!",
          funFact: "Loves crafting engaging stories for the brand."
        },
        {
          name: "Payal",
          role: "Social Media",
          image: "",
          wish: "Wishing you joy, laughter, and an amazing 2027!",
          funFact: "Always brings positive vibes to the social squad."
        }
      ]
    }
  }
};
