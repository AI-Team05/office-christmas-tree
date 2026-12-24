/**
 * ============================================================================
 * OFFICE CHRISTMAS EXPERIENCE — CONFIGURATION
 * ============================================================================
 * Personal links:
 *   Add ?name=Shaily (or ?to=Shaily) to the URL to greet someone personally!
 *   Dedicated profile pages:
 *   person.html?member=<slug>
 * ============================================================================
 */

window.CHRISTMAS_CONFIG = {
  companyName: "Our Office Family",
  headline: "Merry Christmas & Happy New Year!",
  subheadline: "Tap any hanging bauble to meet the person, or open their dedicated profile page.",

  teamPhoto: {
    image: "images/team-photo.jpg",
    caption: "Our Amazing Office Crew — Ready for an Incredible 2027!"
  },

  // Admin Dashboard Passcode (used on admin.html)
  adminPasscode: "christmas2027",

  // Wish Wall & Analytics Database Configuration
  // Currently "local" (browser localStorage). To share wishes across all teammates' devices:
  // Set provider to "supabase" (or "firebase") and paste your free project URL & key below.
  wishWall: {
    provider: "firebase", // "local" | "supabase" | "firebase"
    supabaseUrl: "",
    supabaseAnonKey: "",
    supabaseTable: "wishes",
    firebaseDbUrl: "https://office-christmas-tree-default-rtdb.firebaseio.com"
  },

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

  tiers: {
    ceo: {
      label: "Leadership • CEO",
      ribbonColor: "#fbbf24",
      members: [
        {
          slug: "shaily-gupta",
          name: "Shaily Gupta",
          role: "CEO",
          image: "images/shaily.jpg",
          wish: "Ma’am — We really appreciate everything you do for us. Your support, patience, and guidance mean a lot. We feel lucky to have a boss who not only leads but also understands and encourages her team!",
          funFact: "Always brings inspiring energy and big ideas to every team huddle.",
          profileFunFact: "Keeps a notebook full of 2027 moonshot ideas and loves spontaneous chai breaks.",
          workInfo: "Leads with support, patience, and clear guidance—not just directing the company, but truly understanding and encouraging her entire team.",
          personality: ["Supportive", "Patient", "Encouraging", "True Leader"],
          personalityNote: "Shaily Ma’am is a boss who genuinely understands and encourages her team every step of the way, balancing leadership with warmth and patience."
        },
        {
          slug: "ishaan-narang",
          name: "Ishaan Narang",
          role: "CEO",
          image: "images/ishaan.jpg",
          wish: "Wishing you continued success, bigger achievements, and new milestones ahead! Keep leading, keep growing, and keep being the amazing person you are!",
          funFact: "Celebrates every milestone win with the whole crew.",
          profileFunFact: "No matter how busy his schedule is, he always makes time for one-to-one guidance and brings a funny, friendly vibe to the office.",
          workInfo: "Leads by example as an extremely solution-oriented CEO—handling big decisions and challenges while encouraging everyone to take ownership, think independently, and grow alongside the organisation.",
          personality: ["Solution-Oriented", "Grounded", "Approachable", "Growth Mindset"],
          personalityNote: "Incredibly humble, funny, and down-to-earth—Ishaan makes everyone feel comfortable, valued, and heard rather than maintaining distance like a typical boss. His willingness to share knowledge and guide people through difficulties makes a huge difference every day."
        }
      ]
    },
    tl: {
      label: "Team Leaders",
      ribbonColor: "#ef4444",
      members: [
        {
          slug: "chanda-prajapati",
          name: "Chanda Prajapati",
          role: "Sales Team Lead",
          image: "images/chanda.jpg",
          wish: "Cheers to all our closed deals and big wins—have a magical Christmas!",
          funFact: "Can turn any tough call into a win with a smile.",
          profileFunFact: "Has an undefeated streak in closing deals before the holiday bell rings.",
          workInfo: "Leads the sales squad, coaches client pitches, and keeps revenue targets on track.",
          personality: ["Persuasive", "Resilient", "Mentor"]
        },
        {
          slug: "hitesh-sharma",
          name: "Hitesh Sharma",
          role: "Sales Team Lead",
          image: "images/hitesh.jpg",
          wish: "May your holidays be filled with warmth, laughter, and new records in 2027!",
          funFact: "Always keeps the sales floor motivated and upbeat.",
          profileFunFact: "Never starts a morning pitch without his signature upbeat playlist.",
          workInfo: "Oversees client acquisition, deal pipelines, and team performance coaching.",
          personality: ["Driven", "Optimistic", "Leader"]
        },
        {
          slug: "jasmeet-kaur",
          name: "Jasmeet Kaur",
          role: "Social Media Team Lead",
          image: "",
          wish: "Wishing you viral joy, festive reels, and cozy winter evenings!",
          funFact: "Spots trending audio before it even hits the feed.",
          profileFunFact: "Always has three backup reel transitions ready in her camera roll.",
          workInfo: "Directs social media strategy, content calendars, and brand storytelling across channels.",
          personality: ["Trendsetter", "Storyteller", "Expressive"]
        },
        {
          slug: "kissna-gupta",
          name: "Kissna Gupta",
          role: "Performance Marketing Team Lead",
          image: "images/kissna.jpg",
          wish: "Thank you for being such a wonderful mentor, friend, and guide! Wishing you lots of happiness, success, and everything you deserve. Merry Christmas and a Very Happy New Year! ❤️",
          funFact: "Loves optimizing campaigns almost as much as holiday desserts.",
          profileFunFact: "Sometimes his senior side comes out 😂—but it never lasts long before he's right back to treating you like a best friend!",
          workInfo: "Leads Performance Marketing with admirable dedication, patiently teaching, guiding, and making everything easier without ever creating a senior-junior gap.",
          personality: ["Kindest TL", "Mentor & Friend", "Dedicated", "Amazing Personality"],
          personalityNote: "More than just a great Team Lead, Kissna is one of the kindest people you'll meet—treating teammates like best friends, sharing knowledge generously, and helping everyone grow from day one."
        }
      ]
    },
    management: {
      label: "Management",
      ribbonColor: "#3b82f6",
      members: [
        {
          slug: "diksha-mahour",
          name: "Diksha Mahour",
          role: "HR",
          image: "images/diksha.jpg",
          wish: "Sending warmth, happiness, and holiday cheer to our amazing office family!",
          funFact: "Makes every office celebration unforgettable.",
          profileFunFact: "Secretly plans the office party games weeks in advance.",
          workInfo: "Champions hiring, employee engagement, and keeping our workplace warm and supportive.",
          personality: ["Warm", "People-First", "Organized"]
        },
        {
          slug: "anjali",
          name: "Anjali",
          role: "HR",
          image: "images/anjali.jpg",
          wish: "Wishing everyone peaceful holidays and a bright start to 2027!",
          funFact: "Always there with a helping hand and a warm greeting.",
          profileFunFact: "Brings the best festive vibes and keeps everyone smiling during busy weeks.",
          workInfo: "Manages talent operations, onboarding, and everyday team wellbeing with a heart that never hesitates to help.",
          personality: ["Sweet by Heart", "Sunshine", "Chatterbox", "Helpful"],
          personalityNote: "Sweet by heart, sunshine by nature, a chatterbox by choice, and a heart that never hesitates to help—Anjali has an unforgettable personality. Kindness and happiness wrapped in one beautiful soul!"
        },
        {
          slug: "kashish-singh",
          name: "Kashish Singh",
          role: "EA/PC",
          image: "",
          wish: "May your calendar be clear and your holidays full of joy!",
          funFact: "Keeps every schedule running like clockwork.",
          profileFunFact: "She may not talk much, but her lovely smile and positive presence speak for themselves!",
          workInfo: "Quick to understand things and handles all her responsibilities, executive workflows, and project timelines really well.",
          personality: ["Calm", "Cheerful", "Lovely Smile", "Composed"],
          personalityNote: "A calm and cheerful person who always carries a lovely smile. It's lovely having someone with such a sweet, composed personality and positive presence around!"
        }
      ]
    },
    team: {
      label: "Our Amazing Team",
      ribbonColor: "#10b981",
      subgroups: [
        {
          label: "Sales Team",
          ribbonColor: "#f97316",
          members: [
            {
              slug: "vanshika",
              name: "Vanshika",
              role: "Sales",
              image: "images/vanshika.jpg",
              wish: "Happy Holidays to the best office team!",
              funFact: "Brings great energy to every client conversation.",
          profileFunFact: "Celebrates every client sign-up with a happy desk dance.",
              workInfo: "Connects with prospects, understands client needs, and builds lasting relationships.",
              personality: ["Energetic", "Friendly", "Goal-Getter"]
            },
            {
              slug: "nickey-sharma",
              name: "Nickey Sharma",
              role: "Sales",
              image: "images/nickey.jpg",
              wish: "May your holidays sparkle with joy and celebration!",
              funFact: "Always ready to jump in and support the team.",
          profileFunFact: "Has a knack for remembering every client's favorite detail.",
              workInfo: "Drives client outreach, follow-ups, and smooth onboarding handoffs.",
              personality: ["Collaborative", "Proactive", "Cheerful"]
            },
            {
              slug: "surbhi",
              name: "Surbhi",
              role: "Sales",
              image: "",
              wish: "Wishing you warmth, smiles, and a wonderful New Year!",
              funFact: "Keeps the team spirit high all year round.",
          profileFunFact: "Always the first to cheer when a teammate hits their target.",
              workInfo: "Manages client consultations and helps businesses find the right solutions.",
              personality: ["Empathetic", "Upbeat", "Dedicated"]
            }
          ]
        },
        {
          label: "Social Media",
          ribbonColor: "#ec4899",
          members: [
            {
              slug: "rishika",
              name: "Rishika",
              role: "Social Media",
              image: "images/rishika.jpeg",
              wish: "Hope you continue learning, exploring new opportunities, building your skills, and achieving great success in 2027!",
              funFact: "Always has the sharpest creative captions ready.",
              profileFunFact: "Picked up the Social Media ropes remarkably fast and gets along effortlessly with everyone.",
              workInfo: "A quick learner who adapted rapidly and already handles Social Media projects with confidence and curiosity.",
              personality: ["Quick Learner", "Friendly", "Approachable", "Positive Energy"],
              personalityNote: "Though Rishika joined relatively recently, her approachable nature, willingness to understand things, and positive energy make her a wonderful addition to the Social Media Team."
            },
            {
              slug: "diya-sood",
              name: "Diya Sood",
              role: "Social Media",
              image: "",
              wish: "Hope you continue to shine, take on new challenges, and achieve great things in 2027!",
              funFact: "Brings fresh ideas to every brainstorm.",
              profileFunFact: "Always ahead of time with her tasks—while secretly being the cutest, most talkative, and slightly mischievous spark in the room!",
              workInfo: "Always ahead of deadlines—keeps everything organised, maintains proper updates, and ensures Social Media workflows run smoothly.",
              personality: ["Organised", "Ahead of Time", "Talkative", "Mischievous"],
              personalityNote: "Responsible and super efficient, Diya balances flawless organisation with a cute, lively, talkative, and playfully mischievous energy that keeps the whole team smiling."
            },
            {
              slug: "sanvi",
              name: "Saanvi",
              role: "Social Media",
              image: "",
              wish: "Keep building confidence, exploring new things, and growing both personally and professionally—wishing you lots of success in 2027!",
              funFact: "Loves crafting engaging stories for the brand.",
              profileFunFact: "Even though she's a little quiet, her dedication and on-time work speak volumes!",
              workInfo: "Sincere and responsible—completes every assigned task on time and always steps up for new responsibilities without ever saying no.",
              personality: ["Sweet", "Sincere", "Soft-Spoken", "Dedicated"],
              personalityNote: "Saanvi is a very sweet, shy, and soft-spoken teammate whose quiet dedication and willingness to contribute make a huge impact every day."
            },
            {
              slug: "payal",
              name: "Payal",
              role: "Social Media",
              image: "",
              wish: "Keep smiling, learning, achieving new milestones, and growing in your career in 2027!",
              funFact: "Always brings positive vibes to the social squad.",
              profileFunFact: "One of the funniest and most innocent people on the team—guaranteed to make any workday brighter!",
              workInfo: "Dedicated and sincere toward her work, balancing fun and responsibilities with ease.",
              personality: ["Funny", "Innocent", "Cheerful", "Dedicated"],
              personalityNote: "Payal has a simple, genuine, and cheerful personality that makes the workplace so much more enjoyable, pairing innocent humor with sincere work ethic."
            }
          ]
        },
        {
          label: "Performance Marketing",
          ribbonColor: "#8b5cf6",
          members: [
            {
              slug: "ankit-kushwaha",
              name: "Ankit Kushwaha",
              role: "Performance Marketing",
              image: "images/ankit.jpg",
              wish: "Wishing you a fantastic future ahead! Keep learning, keep growing, scale all your clients successfully, and reach greater heights in your career!",
              funFact: "Always tracking the numbers with laser focus.",
              profileFunFact: "Gets genuinely excited when a campaign's CTR jumps overnight—even if he occasionally forgets where he put his notes!",
              workInfo: "Doing a great job in PPC with consistent growth—gradually taking on more responsibilities, handling things independently, and learning to manage the team like a senior.",
              personality: ["Positive Attitude", "Eager to Learn", "Good Heart", "Growing Leader"],
              personalityNote: "Ankit is genuinely a wonderful person with a very positive attitude and a good heart. He is always eager to learn and puts sincere effort into understanding new things. Although he sometimes forgets a few things, his willingness to learn, improve, and give his best is truly appreciable."
            }
          ]
        },
        {
          label: "Web Developers",
          ribbonColor: "#10b981",
          members: [
            {
              slug: "piyush-mittal",
              name: "Piyush Mittal",
              role: "Web Developer",
              image: "",
              wish: "Zero bugs, fast builds, and a very Merry Christmas—keep bringing that warm smile and cheerful energy to 2027! ✨",
              funFact: "Turns coffee into clean code faster than Santa's sleigh.",
              profileFunFact: "Whenever he smiles, his eyes crinkle up so cute that it instantly brightens the whole room!",
              workInfo: "Hardworking, intelligent, and dedicated—always gives his best to his work and is always ready to help teammates out.",
              personality: ["Hardworking", "Intelligent", "Helpful", "Charming"],
              personalityNote: "Tall, charming, and kind-hearted, Piyush communicates with everyone with a warm smile and makes people feel comfortable around him. His supportive nature and positive presence make the workplace brighter every day."
            },
            {
              slug: "sarika",
              name: "Sarika",
              role: "Web Developer",
              image: "",
              wish: "Wishing you pixel-perfect holidays and an amazing 2027—keep bringing that wonderful spark to the team!",
              funFact: "Notices even a 1px alignment detail.",
              profileFunFact: "Brings a playful, childlike charm to the office that makes every workday lively, warm, and enjoyable.",
              workInfo: "One of the most hardworking and dedicated coworkers—gives 100% to every task, learns quickly, and bravely takes on new development challenges.",
              personality: ["Hardworking", "Brave", "Quick Learner", "Cheerful"],
              personalityNote: "Her playful, cheerful, and fun-loving nature adds a lovely spark to the workplace. Combining genuine dedication to her work with innocent charm and positive energy, Sarika is a joy to work alongside."
            }
          ]
        }
      ]
    }
  }
};
