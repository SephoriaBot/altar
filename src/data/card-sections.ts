// Topic breakdowns shown on each card's detail sheet, keyed by a card's shared `key`
// (the Rider-Waite short name, e.g. "Fool", "Ace of Wands"). Every tradition uses these.
// Each topic is [upright, reversed]. Cards missing here simply show no topic sections.

export interface CardSection {
  love: [string, string];
  money: [string, string];
  life: [string, string];
}

export const SECTIONS: Record<string, CardSection> = {
  Fool: {
    love: [
      "A new connection or a fresh chapter in an existing one. Approach it with openness and a light heart, without needing to know where it leads. Playfulness and honesty make a good start.",
      "Rushing in without thought, or holding back out of fear of getting hurt. Check whether you are ignoring warning signs, or letting past pain keep you from a good beginning.",
    ],
    money: [
      "A new venture or a first step with money, possibly a small leap of faith. Take it with some preparation. A modest, curious start beats waiting for perfect certainty.",
      "Careless spending or a risk taken without checking the facts. Slow down and read the terms. A little homework now saves a lot of regret later.",
    ],
    life: [
      "A time to begin something that excites you: a trip, a hobby, a change of direction. Trust your curiosity and take the first step, even before you feel ready.",
      "Hesitation, or a plan that has no footing. Ask whether you are avoiding a leap you really want, or about to take one without looking.",
    ],
  },
  Magician: {
    love: [
      "Communication and intention make things happen. Say what you want clearly and act on it. Charm and attention are strong, and the connection responds to real effort.",
      "Mixed messages or manipulation, from you or from someone else. Notice when words and actions do not match. Honest speech is what repairs this.",
    ],
    money: [
      "You have the skills and resources to make something profitable. Focus them on one clear goal. Good timing for negotiation, pitching or launching.",
      "Scattered efforts or deals that are too good to be true. Check who benefits from what is being offered. Aim your talent at one thing and be honest about the terms.",
    ],
    life: [
      "A strong moment to use your abilities and turn ideas into action. You already have most of what you need. Choose a focus and begin.",
      "Talent going unused, or energy spread too thin. Decide what you really want to make happen, and drop what does not serve it.",
    ],
  },
  'High Priestess': {
    love: [
      "Depth, intuition and unspoken understanding. There may be more going on beneath the surface than has been said. Let the connection reveal itself at its own pace and trust what you sense.",
      "Secrets, distance or a wall of silence. Something is not being shared, or you are ignoring a gut feeling. Gently ask what is unsaid.",
    ],
    money: [
      "Wait and gather information before committing. Your instincts about a deal or a decision are worth listening to. Quiet research pays off.",
      "Missing information or hidden terms. Do not sign or invest until you understand everything. If something feels off, it probably is.",
    ],
    life: [
      "A period for reflection, dreams and listening to yourself. Journaling, quiet time and intuition guide you better than outside noise right now.",
      "Disconnection from your inner voice, or overthinking in place of feeling. Give yourself quiet time and trust what you already know.",
    ],
  },
  Empress: {
    love: [
      "Warmth, affection and sensual enjoyment. A nurturing connection that grows with care. This can also point to fertility, family life or a loving home.",
      "Smothering or neglect. One side may be giving too much, or the closeness has been starved of attention. Rebalance care between you.",
    ],
    money: [
      "Growth and abundance from steady, caring effort. Creative projects and generous planning are favored. What you tend now can flourish.",
      "Overspending on comfort, or letting a good source of income go untended. Check that your resources are being looked after.",
    ],
    life: [
      "A time to enjoy beauty, nature and your own comfort, and to nurture creative projects. Take care of your body and your surroundings.",
      "Burnout from giving too much, or creative blocks. Make time for rest and pleasure that is just for you.",
    ],
  },
  Emperor: {
    love: [
      "Stability, commitment and a dependable partner. This is a relationship built on clear boundaries and mutual responsibility. Protective and steady.",
      "Control, rigidity or emotional distance. One person may be too domineering, or the relationship lacks reliable footing. Aim for security without control.",
    ],
    money: [
      "Good for budgets, planning and long-term security. Structure and discipline pay off. Authority figures or institutions can help.",
      "Poor discipline with money, or an overbearing boss or system. Set clear limits and review your plan, rather than leaving things to chance.",
    ],
    life: [
      "Time to set routines, take responsibility and lead. Organize your life around what matters most to you.",
      "Stubbornness, or a lack of structure. Look at where you are too rigid, or where a lack of order is holding you back.",
    ],
  },
  Hierophant: {
    love: [
      "Commitment, shared values and traditional milestones like engagement or marriage. A relationship that grows through mutual respect and common beliefs.",
      "Pressure to follow convention, or values that do not match. Ask whether you are doing what you want or what is expected.",
    ],
    money: [
      "Reliable, well-established methods and good advice. A bank, advisor or tried-and-true approach serves you better than a gamble.",
      "Outdated advice or institutions that do not serve you. Look for alternatives and think for yourself about what fits your situation.",
    ],
    life: [
      "A good time to learn from a mentor, study, or join a community. Tradition and shared wisdom have something to offer.",
      "Feeling restricted by rules or expectations. You may need to make your own path and decide which beliefs are really yours.",
    ],
  },
  Lovers: {
    love: [
      "A deep, honest connection and a choice made from the heart. This card is about true partnership and shared values. Be open and authentic.",
      "A mismatch of values, or a choice being avoided. Disharmony or temptation may be at play. Be honest about what you each really want.",
    ],
    money: [
      "A financial choice that reflects your values, or a partnership that benefits both sides. Choose what you can fully stand behind.",
      "A conflict of interest, or a decision made against your better judgment. Check that money matters are aligned with what you believe in.",
    ],
    life: [
      "A meaningful choice about who you want to be. Follow what aligns with your values, even if it is harder.",
      "Inner conflict or putting off a decision. Name what is pulling you in two directions, and choose consciously.",
    ],
  },
  Chariot: {
    love: [
      "Determination to make a relationship work, or a push to pursue someone. Progress comes from clear intention and steady effort.",
      "Competition or a struggle for control. You may be pulling in different directions. Agree on a shared direction before you speed ahead.",
    ],
    money: [
      "Drive and focus bring financial progress. A good time to push toward a goal and overcome obstacles through effort.",
      "Aggressive moves that backfire, or no clear financial direction. Slow down and set a real goal before spending energy.",
    ],
    life: [
      "Momentum and willpower. Set a goal, harness your energy and move forward with confidence.",
      "Scattered effort or feeling out of control. Choose a direction and rebuild your self-discipline.",
    ],
  },
  Strength: {
    love: [
      "Patience, tenderness and quiet confidence. A relationship deepened by compassion and trust. Gentle courage in vulnerability.",
      "Self-doubt or emotional outbursts getting in the way. Be kind to yourself, and meet your partner's feelings with calm.",
    ],
    money: [
      "Calm, steady handling of money pressures. Patience and quiet persistence work better than panic. You can handle this.",
      "Fear or impulse driving financial choices. Take a breath, and remember a solid plan is more effective than a reaction.",
    ],
    life: [
      "Resilience and inner courage. Meet your challenges with patience and self-compassion, not force.",
      "Low confidence or being worn down. Rebuild your trust in yourself in small, gentle steps.",
    ],
  },
  Hermit: {
    love: [
      "Time alone or a more thoughtful approach to love. Reflect on what you want from a relationship. A deep, quiet bond can be built slowly.",
      "Isolation or withdrawing from a partner. Loneliness is being mistaken for solitude. Reach out to someone you trust.",
    ],
    money: [
      "Careful, considered planning. A good time to review your finances, study options and avoid rushing.",
      "Avoiding financial matters or going it alone when you need advice. Ask a trusted professional for input.",
    ],
    life: [
      "A time for solitude, reflection and finding your own answers. Step back from the noise and listen to yourself.",
      "Withdrawal has turned into isolation. Reconnect with people who support you, and share what you have learned.",
    ],
  },
  'Wheel of Fortune': {
    love: [
      "A turning point, often a fortunate one. Fate or timing may bring someone into your life or shift a relationship. Stay open to change.",
      "Bad timing or repeating old patterns. Consider what you keep re-creating, and what you can change about your part in it.",
    ],
    money: [
      "A positive shift in luck or circumstances. Take advantage of an opening, and remember that cycles change.",
      "A downturn or run of bad luck. It is temporary. Protect what you have and avoid big gambles until things turn.",
    ],
    life: [
      "A new cycle begins. Embrace the change, and make the most of good timing.",
      "Feeling stuck in a loop or at the mercy of events. Focus on what is in your control, and wait out the rest.",
    ],
  },
  Justice: {
    love: [
      "Honesty, fairness and accountability in a relationship. Truthful communication and balanced give and take. Commitments are taken seriously.",
      "Dishonesty, unfairness or avoiding accountability. Address imbalance directly, and own your part.",
    ],
    money: [
      "Fair dealings, contracts and legal matters resolve well. Keep records straight and act ethically. Balance the books.",
      "Unfair terms, legal trouble or errors in paperwork. Read the fine print and get proper advice.",
    ],
    life: [
      "Take responsibility, make a fair decision and live by your values. The consequences of past choices become clear.",
      "Avoiding accountability, or being too harsh with yourself. Look honestly at the facts and act with fairness.",
    ],
  },
  'Hanged Man': {
    love: [
      "A pause in the relationship, or a willingness to see your partner's point of view. Patience and letting go of control help.",
      "Stalling, or sacrificing too much for someone who does not return it. Decide whether the wait is worth it.",
    ],
    money: [
      "Financial matters are on hold. Wait, rethink your approach and avoid forcing a decision. A new angle may reveal better options.",
      "Stalling for no reason, or sacrificing too much. Decide, or cut your losses.",
    ],
    life: [
      "A moment to pause, surrender control and see things differently. The stillness is useful.",
      "Resisting a necessary pause, or stuck in indecision. Let go of what you are holding onto, and choose.",
    ],
  },
  Death: {
    love: [
      "An ending, or a deep transformation of a relationship. Release what is finished, and make room for something truer. It can also mean a rebirth of a bond.",
      "Clinging to a relationship that has run its course, or fearing change. Letting go may be what allows healing.",
    ],
    money: [
      "An old financial chapter ends, such as a job, income source or habit. It clears the way for something new. Plan for the change.",
      "Holding on to a failing venture or old financial habits. Accept the change and adapt.",
    ],
    life: [
      "A major transition and a chance to let go of an old identity. Allow the ending, and welcome what follows.",
      "Resisting change, which only delays it. Ask what you are afraid to release, and what you might gain.",
    ],
  },
  Temperance: {
    love: [
      "Harmony, patience and balanced give and take. A relationship that blends two people gently over time. Healing and compromise are favored.",
      "Imbalance, or extremes in how you relate. One side may be doing too much. Look for the middle ground.",
    ],
    money: [
      "Careful budgeting, moderation and steady progress. A balanced approach to spending and saving works. Slow and steady wins.",
      "Overspending or erratic habits. Bring things back into proportion, and avoid extremes.",
    ],
    life: [
      "A period of balance, health and calm progress. Blend your different priorities, and do not hurry.",
      "Overdoing it, or feeling out of balance. Find where you are going to extremes and ease toward the center.",
    ],
  },
  Devil: {
    love: [
      "Intense attraction, passion or an unhealthy attachment. Be honest about whether this is a connection or a compulsion. Desire itself is not the problem.",
      "Freeing yourself from a toxic dynamic or addiction. You see the pattern clearly, and are ready to break it.",
    ],
    money: [
      "Money has a hold on you through debt, greed or overspending. Look honestly at what you are tied to, and make a plan to free yourself.",
      "Breaking free from debt or a bad financial habit. Keep going, and get support where you can.",
    ],
    life: [
      "Habits, temptations or beliefs that limit you. Naming them is the first step toward choosing differently.",
      "Releasing an unhealthy hold, but the pull may still be strong. Stay honest and ask for support.",
    ],
  },
  Tower: {
    love: [
      "A sudden upheaval or revelation in a relationship. It is shaking, and it clears out what was not honest. Allow the truth to come out and rebuild on something real.",
      "Avoiding a needed break, or recovering from a shock. Do not rebuild the same shaky structure. Heal first.",
    ],
    money: [
      "A sudden financial shock, such as job loss or unexpected expense. Protect yourself and prepare to rebuild more securely.",
      "A close call, or delaying a necessary change. Use the warning to fix what is unstable before it breaks.",
    ],
    life: [
      "Something false falls away. It is jarring, but frees you to build on firmer ground. Look after yourself through the shock.",
      "Resisting an inevitable change, or still recovering from one. Take time to heal, and avoid repeating old patterns.",
    ],
  },
  Star: {
    love: [
      "Hope, healing and renewed trust. A gentle, honest connection, or recovery after a hard time. Be open and kind.",
      "Disillusionment or doubt about love. Be gentle with yourself, and let hope return slowly.",
    ],
    money: [
      "Optimism and steady improvement. A good time to plan for the future and trust that things are getting better.",
      "Discouragement about money. Take small, concrete steps to rebuild your confidence.",
    ],
    life: [
      "Renewal, inspiration and calm after difficulty. Take care of yourself and follow what gives you hope.",
      "Feeling disconnected or low on hope. Rest, reach for small comforts, and reconnect with your purpose.",
    ],
  },
  Moon: {
    love: [
      "Strong feelings, intuition and some uncertainty. Not everything is clear, so move slowly and do not act on assumptions. Dreams and moods run high.",
      "Confusion clearing, or anxiety distorting things. Check what is real, and talk it through openly.",
    ],
    money: [
      "Unclear financial situations. Hold off on big decisions until you have clearer information. Be wary of hidden details.",
      "Hidden problems come to light, or fear is distorting your view. Verify the facts and stay grounded.",
    ],
    life: [
      "A time of dreams, intuition and uncertainty. Trust your feelings but test them against reality.",
      "Fear and anxiety are loosening their grip, or deepening. Seek grounding and support.",
    ],
  },
  Sun: {
    love: [
      "Joy, warmth and openness in love. A happy, honest relationship, and a time to enjoy each other. Good for celebrations.",
      "Joy is dimmed or expectations are too high. Look for simple pleasures, and be patient.",
    ],
    money: [
      "Success, clarity and good results. Things are going well, so enjoy and share it. A positive outlook for finances.",
      "Success is delayed or smaller than hoped. Stay realistic and keep going.",
    ],
    life: [
      "Vitality, confidence and happiness. A bright time. Let yourself enjoy it and be seen.",
      "Low energy or trouble feeling joy. Seek warmth in small things, and rest.",
    ],
  },
  Judgement: {
    love: [
      "A moment of reckoning and renewal. Forgive, speak honestly, and begin again. A relationship may be called to a new level, or end with grace.",
      "Self-judgment or unwillingness to forgive. Release old grudges, and give yourself and others a fresh start.",
    ],
    money: [
      "A review and a clear-eyed decision about your finances. Learn from past choices and make a fresh start.",
      "Avoiding a financial reckoning. Face the numbers now, so they do not catch you later.",
    ],
    life: [
      "A call to rise to a new stage. Reflect on your past, forgive, and answer what is calling you.",
      "Doubt or harsh self-criticism. Practice forgiveness, and accept the chance to begin again.",
    ],
  },
  World: {
    love: [
      "Wholeness and fulfillment. A relationship reaches a milestone, or you feel complete in yourself. Celebrate what you have built.",
      "Something is unfinished. A loose end or fear of commitment may keep things from completing. Name what is missing.",
    ],
    money: [
      "A financial goal is achieved. Enjoy the result, and think about what is next. Well-earned success.",
      "Close to the goal, but not there. Review what is left to do, and finish it.",
    ],
    life: [
      "Completion, accomplishment and a sense of belonging. A cycle ends well, and a new one is ready to begin.",
      "Unfinished business or reluctance to end a chapter. Identify what remains and see it through.",
    ],
  },
  'Ace of Wands': {
    love: [
      "A spark of attraction or a burst of fresh passion. Follow the excitement, and be direct about what you feel.",
      "A spark that fizzles, or desire without follow-through. Check whether the interest is real or only a passing thrill.",
    ],
    money: [
      "A promising new idea, project or income source. Act on it while the energy is high.",
      "A good idea that stalls, or a launch that is badly timed. Reassess your plan and try again when you are ready.",
    ],
    life: [
      "A surge of motivation and creative drive. Start what you have been putting off.",
      "Low energy or blocked inspiration. Rest, then look for what truly excites you.",
    ],
  },
  'Two of Wands': {
    love: [
      "Deciding where a relationship is headed, or looking beyond the familiar. Share your plans and be honest about what you want next.",
      "Fear of commitment or of leaving a comfortable situation. Ask what you are protecting by staying put.",
    ],
    money: [
      "Planning a bigger financial step. Weigh your options and choose a direction.",
      "Overplanning without acting, or a plan that does not add up. Take one practical step to test it.",
    ],
    life: [
      "A moment to look ahead and set a goal beyond your current comfort zone. Make a plan and commit to it.",
      "Hesitating at the edge of a change. Decide whether you are waiting for good reason or out of fear.",
    ],
  },
  'Three of Wands': {
    love: [
      "A relationship is moving forward, or someone may be coming from a distance. Be patient and open to what arrives.",
      "Delays, distance or mismatched expectations. Communicate clearly and do not assume the other person sees what you see.",
    ],
    money: [
      "Early efforts begin to pay off, and expansion is possible. Look ahead and prepare for growth.",
      "Delays or slow returns. Check your assumptions and be patient while you adjust the plan.",
    ],
    life: [
      "Your plans are in motion, and the horizon is opening. Stay forward-looking.",
      "Setbacks or things taking longer than hoped. Adapt rather than give up on the vision.",
    ],
  },
  'Four of Wands': {
    love: [
      "Celebration, commitment and a stable, happy bond. Engagements, weddings and homecomings are favored.",
      "Tension at home or a lack of stability. Talk about what is unsettled and rebuild a sense of security.",
    ],
    money: [
      "A solid financial base and cause for celebration, such as a milestone, a home or a steady income.",
      "Instability at home or work finances. Shore up the basics before expanding.",
    ],
    life: [
      "A happy milestone, a feeling of home and belonging. Enjoy it with people you care about.",
      "Feeling out of place or disconnected from community. Build belonging through small, honest gestures.",
    ],
  },
  'Five of Wands': {
    love: [
      "Squabbles, competing needs or friction that does not have to be destructive. Talk it out and keep it good-humored.",
      "Avoiding conflict that needs to be addressed, or fighting that is winding down. Seek peace without burying the issue.",
    ],
    money: [
      "Competition at work or in business. Hold your ground and stay focused on your goals.",
      "Conflict is easing, or you are avoiding a financial disagreement. Find a fair compromise.",
    ],
    life: [
      "Many voices and pressures pulling at you. Stand your ground while staying open to ideas.",
      "Inner tension is settling, or you are avoiding a needed confrontation. Clear the air.",
    ],
  },
  'Six of Wands': {
    love: [
      "Pride in your partnership, public recognition of a bond, or confidence in love. Celebrate each other.",
      "Ego getting in the way, or a lack of appreciation. Make sure both people feel seen.",
    ],
    money: [
      "Recognition and reward for good work, such as a raise, promotion or win. Accept it.",
      "A reward that is late or less than you hoped. Stay steady and do not lean on praise alone.",
    ],
    life: [
      "A moment of success and self-confidence. Acknowledge what you have achieved.",
      "Self-doubt or waiting for approval. Measure success by your own standards.",
    ],
  },
  'Seven of Wands': {
    love: [
      "Defending a relationship or standing up for what you need. Hold your ground, and do it with care.",
      "Feeling overwhelmed by constant defensiveness. Ask whether the fight is worth it, and whether you can lower your guard.",
    ],
    money: [
      "Protecting your position against competition. Stay confident and hold to your strategy.",
      "Feeling worn down, or giving up ground too soon. Pick the battles that matter.",
    ],
    life: [
      "Standing up for your beliefs and boundaries. You have good reason to hold firm.",
      "Exhaustion from always defending yourself. Rest, and let go of fights that are not yours.",
    ],
  },
  'Eight of Wands': {
    love: [
      "Things move fast: messages, meetings, new developments. Respond openly and honestly.",
      "Mixed signals or a rush that leaves details behind. Slow down and check in.",
    ],
    money: [
      "Quick progress, news or deals. Act promptly while momentum is on your side.",
      "Delays, mix-ups or hasty decisions. Check the details before you sign or send.",
    ],
    life: [
      "A burst of momentum and clearing of the backlog. Ride the pace.",
      "Scattered energy or things stalling. Prioritize, and slow down where you need to.",
    ],
  },
  'Nine of Wands': {
    love: [
      "Guarded after past hurt, but still standing. Let someone in a little at a time. Persistence in love is a strength.",
      "Building walls that keep out the good with the bad. Consider what it would take to trust again.",
    ],
    money: [
      "Weary but nearly through a financial challenge. Hold on and finish the job.",
      "Burnout or running out of reserves. Ask for help and take a breather before you go on.",
    ],
    life: [
      "You are tired but resilient, and the end of a long effort is near. Keep going and rest when you can.",
      "Exhaustion and defensiveness. Let your guard down with someone safe and take real rest.",
    ],
  },
  'Ten of Wands': {
    love: [
      "Carrying too much of the load in a relationship. Share the responsibilities and say what you need.",
      "Putting down the burden, or being relieved of it. Let go of what is not yours to carry.",
    ],
    money: [
      "Overwork and heavy obligations. Delegate or cut back where possible. The end is in sight.",
      "Burnout from too many commitments, or finally releasing a financial burden. Simplify.",
    ],
    life: [
      "You are overloaded. Look at what you can set down, and keep going toward the finish.",
      "Overcommitment catching up with you. Decide what is truly yours to carry.",
    ],
  },
  'Page of Wands': {
    love: [
      "An exciting new attraction or a playful message. Be spontaneous and enjoy the discovery.",
      "Flirtation without follow-through, or mixed intentions. Be clear about what you want.",
    ],
    money: [
      "A fresh idea or opportunity worth exploring. Start small and learn as you go.",
      "A half-formed plan or hasty start. Do a little more research first.",
    ],
    life: [
      "Curiosity and the urge to try something new. Follow it with enthusiasm.",
      "Restlessness or procrastination. Pick one thing and start.",
    ],
  },
  'Knight of Wands': {
    love: [
      "A passionate, exciting pursuit or a whirlwind connection. Enjoy the energy and stay honest.",
      "Commitment issues or a fling that burns out fast. Look for consistency, not only intensity.",
    ],
    money: [
      "A bold move with energy behind it. Move quickly, but have a plan.",
      "Impulsive financial choices. Pause before you leap.",
    ],
    life: [
      "Adventure, momentum and spontaneity. Go for it, and keep your eyes on where you are headed.",
      "Scattered energy or impatience. Slow down and focus on one direction.",
    ],
  },
  'Queen of Wands': {
    love: [
      "Warm, confident and magnetic in relationships. Be yourself fully and encourage your partner to do the same.",
      "Jealousy, possessiveness or a need to control. Rebuild your confidence from within.",
    ],
    money: [
      "Confident, creative approach to money and business. Lead with charm and good judgment.",
      "Overextending to impress. Keep your spending aligned with what matters to you.",
    ],
    life: [
      "Confidence, creativity and a full life. Step into the spotlight with warmth.",
      "Self-doubt or burnout from giving too much. Reconnect with what you love and set boundaries.",
    ],
  },
  'King of Wands': {
    love: [
      "A confident, passionate and loyal presence, or you embodying those traits. Lead with honesty and generosity.",
      "Domineering behavior or big promises without action. Make sure power is shared.",
    ],
    money: [
      "A visionary, bold approach to business or money. Lead decisively and follow through.",
      "Impulsive investments or ignoring advice. Check the plan before you commit.",
    ],
    life: [
      "Leadership and vision. Take charge of your direction and inspire others by example.",
      "Impatience or an overbearing attitude. Listen more, and channel the fire carefully.",
    ],
  },
  'Ace of Cups': {
    love: [
      "A new love, deep affection or an emotional awakening. Open your heart and receive it.",
      "Emotional blockage or fear of vulnerability. Heal gently before you offer yourself.",
    ],
    money: [
      "A fulfilling opportunity that feeds both pocket and heart. Follow what you care about.",
      "Work that feels empty, or a missed opportunity. Look for what makes it meaningful.",
    ],
    life: [
      "Emotional renewal, creativity and compassion. Let yourself feel and share generously.",
      "Feeling numb or drained. Tend to your own heart first.",
    ],
  },
  'Two of Cups': {
    love: [
      "A true partnership based on mutual respect and attraction. A good sign for new love and committed relationships.",
      "Imbalance or a rift. Talk about what each of you needs, and repair trust.",
    ],
    money: [
      "A fair, cooperative partnership in business or money. Share the effort and the reward.",
      "A partnership with uneven terms. Clarify roles and expectations.",
    ],
    life: [
      "Meaningful connection and balance with others. Invest in the relationships that feel mutual.",
      "A strained bond or loneliness. Reach out and be honest about what you need.",
    ],
  },
  'Three of Cups': {
    love: [
      "Joyful celebrations with friends and partner. Social happiness supports the relationship.",
      "Social drama, a third party or overindulgence. Protect your bond from gossip.",
    ],
    money: [
      "Collaboration and shared success. A team effort pays off.",
      "Overspending on socializing, or group conflict. Keep celebrations within your means.",
    ],
    life: [
      "Friendship, community and fun. Make time for people who lift you up.",
      "Feeling left out, or too wrapped up in social life. Seek quality over quantity.",
    ],
  },
  'Four of Cups': {
    love: [
      "Feeling bored or distant, and missing what is being offered. Reflect on what you really want.",
      "Re-engaging, or finally noticing what was in front of you. Open up again.",
    ],
    money: [
      "Dissatisfaction with a work or financial offer. Consider whether it truly fits what you want.",
      "Taking a second look at an opportunity you dismissed. It may be worth it.",
    ],
    life: [
      "A time of reflection, apathy or restlessness. Ask what would feel meaningful.",
      "Motivation returns. Say yes to something new.",
    ],
  },
  'Five of Cups': {
    love: [
      "Grief or regret about a past relationship. Let yourself mourn, and notice who is still with you.",
      "Healing, forgiveness and moving forward. You are ready to turn toward what remains.",
    ],
    money: [
      "A financial loss or disappointment. Acknowledge it, then look at what you can still salvage.",
      "Recovery from a setback. Rebuild with what you have learned.",
    ],
    life: [
      "Sadness over what is lost. Feel it, then look for what remains.",
      "Acceptance and recovery are starting. Take small steps toward the future.",
    ],
  },
  'Six of Cups': {
    love: [
      "Nostalgia, an old flame or a sweet, innocent connection. Enjoy the warmth, and keep one foot in the present.",
      "Living in the past or comparing the present to it. Let old memories be what they were.",
    ],
    money: [
      "Generosity, family resources or something from the past paying off. Share what you can.",
      "Holding to old financial habits. Update your approach to fit the present.",
    ],
    life: [
      "Childhood memories, simple pleasures and kindness. Reconnect with what once brought you joy.",
      "Stuck in the past. Honor memories, then return to now.",
    ],
  },
  'Seven of Cups': {
    love: [
      "Many options or fantasies about love. Sort the real from the imagined.",
      "Clarity about what you want. Commit to what is genuine.",
    ],
    money: [
      "Tempting opportunities, not all of which are realistic. Choose carefully and test them.",
      "Narrowing your options and committing to a plan. Act on it.",
    ],
    life: [
      "Daydreams and many possibilities. Choose one to pursue.",
      "Overwhelm or indecision. Decide what is real, and take one concrete step.",
    ],
  },
  'Eight of Cups': {
    love: [
      "Leaving a relationship that no longer fulfills you, or looking for deeper meaning in love. Trust your instinct.",
      "Hesitating to leave, or returning to what you left. Ask honestly whether it has changed.",
    ],
    money: [
      "Walking away from a job or investment that is not satisfying. Seek something more meaningful.",
      "Staying in an unfulfilling situation out of fear. Weigh the cost of staying.",
    ],
    life: [
      "A quest for deeper purpose. Let go of what no longer serves you.",
      "Drifting or avoiding the search. Face what you are really looking for.",
    ],
  },
  'Nine of Cups': {
    love: [
      "Contentment and emotional satisfaction. Enjoy the happiness of a fulfilling bond.",
      "Complacency or wanting more than the relationship can give. Look at what is missing underneath.",
    ],
    money: [
      "Financial comfort and a wish fulfilled. Enjoy it and share the good fortune.",
      "Overindulgence or a hollow win. Check that money is meeting a real need.",
    ],
    life: [
      "Satisfaction and gratitude. Savor what you have worked for.",
      "Pleasure that does not satisfy. Look for deeper fulfillment.",
    ],
  },
  'Ten of Cups': {
    love: [
      "Deep emotional fulfillment and a loving home. A relationship or family that feels safe and joyful.",
      "Family tension or a picture-perfect surface hiding strain. Address what is out of tune.",
    ],
    money: [
      "Financial security that supports a happy home. Enjoy the stability.",
      "Money causing family stress. Communicate openly about finances.",
    ],
    life: [
      "Harmony, belonging and lasting happiness. Appreciate what you have built.",
      "Disconnection from the people you care about. Repair bonds with honest effort.",
    ],
  },
  'Page of Cups': {
    love: [
      "A sweet message, a romantic gesture or a tender, curious feeling. Be open and sincere.",
      "Emotional immaturity or hesitation to share what you feel. Take small steps toward openness.",
    ],
    money: [
      "A creative or intuitive idea with potential. Explore it gently.",
      "An unrealistic plan or emotional spending. Ground it in practical details.",
    ],
    life: [
      "Imagination, sensitivity and creative inspiration. Follow your intuition.",
      "Moodiness or creative block. Give your feelings room, then express them.",
    ],
  },
  'Knight of Cups': {
    love: [
      "Romance, charm and a heartfelt offer. Welcome it, and keep your feet on the ground.",
      "Mixed signals, moodiness or unrealistic expectations. Look at actions over words.",
    ],
    money: [
      "An opportunity that appeals to your values. Consider it with both heart and head.",
      "Promises that are not backed by substance. Check the facts.",
    ],
    life: [
      "Following your heart and your ideals. Act on what inspires you.",
      "Daydreaming without action. Match your feelings with follow-through.",
    ],
  },
  'Queen of Cups': {
    love: [
      "Compassion, emotional depth and intuitive understanding. Offer and accept real care.",
      "Codependency or taking on too much of another person's feelings. Keep your own boundaries.",
    ],
    money: [
      "Intuition guides good decisions, and caring for others is part of the plan. Trust your instincts and check the numbers.",
      "Making money decisions out of emotion. Take time to analyze them.",
    ],
    life: [
      "Emotional wisdom and nurturing. Listen to your inner voice and to others.",
      "Feeling drained by others' needs. Refill your own cup.",
    ],
  },
  'King of Cups': {
    love: [
      "Emotional maturity, steadiness and generosity. Lead with calm and kindness.",
      "Suppressed feelings or emotional manipulation. Express what you feel honestly.",
    ],
    money: [
      "Balanced, fair handling of money and business, with diplomacy. Lead with composure.",
      "Letting emotion cloud financial judgment. Step back and think clearly.",
    ],
    life: [
      "Calm, wise and generous. Use your emotional intelligence to guide others.",
      "Moodiness or bottling things up. Find healthy ways to express what you feel.",
    ],
  },
  'Ace of Swords': {
    love: [
      "A moment of honesty that clears the air. Say what is true, kindly and plainly, and a relationship can reset on firmer ground.",
      "Words that wound, or a truth being avoided. Check your facts and your tone before you speak.",
    ],
    money: [
      "A clear idea or decision about money. Cut through the confusion, and act on a well-reasoned plan.",
      "Muddled thinking or a rushed decision. Slow down and get the facts straight before you commit.",
    ],
    life: [
      "Mental clarity and a breakthrough. Use it to make a decision you have been putting off.",
      "Confusion or harsh self-talk. Give your mind rest and return to the facts.",
    ],
  },
  'Two of Swords': {
    love: [
      "A stalemate or a feeling you are keeping at arm's length. Say what you are avoiding, and make the choice.",
      "The impasse breaks, or a hidden truth surfaces. Face it openly and decide.",
    ],
    money: [
      "A tough financial choice with no obvious answer. Gather more information and trust your judgment.",
      "Indecision or information overload. Decide with what you have, since waiting costs too.",
    ],
    life: [
      "A crossroads where you are holding back from deciding. Look at what you are avoiding, and weigh it honestly.",
      "Pressure to choose before you are ready. Trust your gut and take a small step.",
    ],
  },
  'Three of Swords': {
    love: [
      "Heartache, betrayal or a painful truth. Let yourself grieve, and be kind to yourself while you heal.",
      "Healing begins, or old pain is still held in. Forgive where you can, and let it go in your own time.",
    ],
    money: [
      "A painful financial loss or disappointment. Accept it, and learn from what it shows you.",
      "Recovering from a setback, or avoiding facing a loss. Look at the situation directly.",
    ],
    life: [
      "Sorrow or heartbreak that deserves to be felt. Reach out for comfort.",
      "Releasing grief. Let yourself move forward slowly, with support.",
    ],
  },
  'Four of Swords': {
    love: [
      "A pause in the relationship, or time to recover from conflict. Rest and reflect before you talk it through.",
      "Avoiding a conversation, or coming back too soon. Give yourself the time you need.",
    ],
    money: [
      "A break from financial stress. Step back, recharge, and plan from a calmer place.",
      "Restlessness or ignoring burnout. Slow down before making big decisions.",
    ],
    life: [
      "Rest, recovery and quiet. Give yourself permission to stop.",
      "Struggling to rest, or returning too early. Your body and mind need real recovery.",
    ],
  },
  'Five of Swords': {
    love: [
      "A fight that leaves a hollow victory. Ask whether being right is worth the damage, and consider making peace.",
      "Reconciliation, or lingering resentment. Offer an apology if one is due, and let it go.",
    ],
    money: [
      "A deal or dispute won at too high a cost. Think about the long-term relationship, not only the win.",
      "Regret over a financial conflict. Make amends if you can, and move on.",
    ],
    life: [
      "Conflict where pride is at stake. Choose your battles and walk away from the ones that are not worth it.",
      "Letting go of an old fight. Forgive yourself and others to move on.",
    ],
  },
  'Six of Swords': {
    love: [
      "Moving away from trouble toward calmer waters in love. The transition is gentle and healing.",
      "Struggling to leave behind old baggage. Process what you carry, and let yourself move on.",
    ],
    money: [
      "A move toward more stable finances. Leave behind what did not work, and keep what did.",
      "Delays in a transition or carrying old financial problems into a new start. Address them directly.",
    ],
    life: [
      "A quiet journey toward better days. Let healing happen at its own pace.",
      "Resistance to change or unresolved issues dragging behind. Process them and move forward.",
    ],
  },
  'Seven of Swords': {
    love: [
      "Secrecy, evasion or a lack of full honesty. Ask yourself or your partner what is not being said.",
      "A confession or being found out. Honesty now can repair trust.",
    ],
    money: [
      "A risky shortcut or a deal where someone may not be telling you everything. Check the details, and stay honest.",
      "Getting caught or deciding to come clean. Correct the course.",
    ],
    life: [
      "Strategy and independent action, with a note of caution about cutting corners. Keep your integrity.",
      "Guilt or a conscience that will not rest. Make it right.",
    ],
  },
  'Eight of Swords': {
    love: [
      "Feeling trapped or powerless in a relationship. Look for which limits are real and which are fear.",
      "A new perspective frees you. Take a step toward honesty and independence.",
    ],
    money: [
      "Feeling stuck with limited options. Look at what is really available, and ask for advice.",
      "Seeing a way out of a money bind. Take the first practical step.",
    ],
    life: [
      "Self-imposed limits and fear hold you back. You have more freedom than you think.",
      "Reclaiming your power. Move one step at a time.",
    ],
  },
  'Nine of Swords': {
    love: [
      "Anxiety or sleepless worry about love. Share your fears with someone you trust, because they shrink in daylight.",
      "Worry easing, or hiding how bad it feels. Reach out for support.",
    ],
    money: [
      "Money anxiety, worse in the dark than in the numbers. Write out the facts and make a plan.",
      "The worst is passing, or you are avoiding looking. Face the figures with support.",
    ],
    life: [
      "Fears and worries keep you up at night. Talk to someone, and get some rest.",
      "Emerging from anxiety. Seek help and lean on healthy routines.",
    ],
  },
  'Ten of Swords': {
    love: [
      "A painful ending. It is over, and you can start to heal. Allow yourself to rest.",
      "Slow recovery, or clinging to what has ended. Accept it and begin to rebuild.",
    ],
    money: [
      "A financial low point or collapse. It cannot get much worse, and rebuilding can begin.",
      "Recovering from a financial blow. Take it step by step.",
    ],
    life: [
      "Rock bottom, and a new dawn behind it. Let it end, and recover.",
      "Dragging out an ending that has already happened. Accept it, and start again.",
    ],
  },
  'Page of Swords': {
    love: [
      "Curious, witty and direct communication. Ask questions and listen honestly.",
      "Gossip, sharp words or careless remarks. Think before you say it.",
    ],
    money: [
      "Research, learning and fresh ideas. Gather information before you act.",
      "Rushed or poorly researched decisions. Check the facts.",
    ],
    life: [
      "A hungry, curious mind. Learn, ask and speak up.",
      "Scattered thoughts or speaking before thinking. Slow down and organize your ideas.",
    ],
  },
  'Knight of Swords': {
    love: [
      "Direct, fast-moving and intense. Be honest and avoid rushing past the other person's feelings.",
      "Coming on too strong or being tactless. Slow down and listen.",
    ],
    money: [
      "Quick, decisive action on a goal. Move fast, but keep an eye on risks.",
      "Reckless decisions. Think about the consequences first.",
    ],
    life: [
      "Ambition and drive. Charge ahead, and watch who you run over.",
      "Burnout or impulsive action. Pause, plan and aim.",
    ],
  },
  'Queen of Swords': {
    love: [
      "Honest, clear and independent. Say what you need and set boundaries without apology.",
      "Coldness or bitterness after being hurt. Let a little warmth in while keeping your clarity.",
    ],
    money: [
      "Sharp judgment and good boundaries around money. Rely on facts and independent thinking.",
      "Being too critical or guarded in financial dealings. Soften and collaborate where it helps.",
    ],
    life: [
      "Clear thinking and honest communication. Trust your discernment.",
      "Harsh self-criticism or isolating yourself. Balance logic with compassion.",
    ],
  },
  'King of Swords': {
    love: [
      "Clear communication, fairness and respect. Think it through and speak with integrity.",
      "Coldness, control or using logic as a weapon. Make space for feeling.",
    ],
    money: [
      "Smart, fair and strategic financial decisions. Good for legal and contractual matters.",
      "Unfair dealings or rigid thinking. Check the ethics and keep an open mind.",
    ],
    life: [
      "Intellectual authority and sound judgment. Use clear reasoning to guide your choices.",
      "Detachment or a harsh stance. Balance reason with empathy.",
    ],
  },
  'Ace of Pentacles': {
    love: [
      "A grounded, sincere start to a relationship, with real potential for stability. Build slowly and show up consistently.",
      "A missed chance, or a relationship that lacks footing. Be practical about what you each can offer.",
    ],
    money: [
      "A solid financial opportunity: a job offer, investment or new income. Take practical first steps.",
      "A missed or poorly planned opportunity. Review the details and be ready for the next one.",
    ],
    life: [
      "A new start in health, home or work. Plant the seed and care for it.",
      "Hesitating to begin, or starting without a plan. Take a small, realistic step.",
    ],
  },
  'Two of Pentacles': {
    love: [
      "Balancing a relationship with other responsibilities. Make time for each other, and stay flexible.",
      "Overwhelm, with relationships getting less attention than they need. Prioritize what matters.",
    ],
    money: [
      "Juggling bills, jobs and priorities. Stay organized and adaptable.",
      "Disorganization or overspending. Simplify and make a plan.",
    ],
    life: [
      "Managing many demands with grace. Keep your rhythm and humor.",
      "Overwhelmed or dropping things. Decide what truly needs your attention.",
    ],
  },
  'Three of Pentacles': {
    love: [
      "Building something together with patience and skill. Share the effort and respect each other's contribution.",
      "Lack of teamwork or unspoken resentments. Clarify roles and listen.",
    ],
    money: [
      "Teamwork and skilled work pay off. Collaborate and seek feedback.",
      "Poor quality or lack of cooperation. Improve communication and standards.",
    ],
    life: [
      "Recognition for skill and effort. Learn from others and share your craft.",
      "Working alone when you need support. Ask for input.",
    ],
  },
  'Four of Pentacles': {
    love: [
      "Guarding your heart or holding on tightly to a partner. Notice whether security has turned into control.",
      "Loosening the grip, or learning to share. Open up and trust more.",
    ],
    money: [
      "Saving, protecting and being careful with resources. Prudence is good, hoarding is not.",
      "Letting go of money control, or overspending. Find a healthy balance.",
    ],
    life: [
      "A need for security and stability. Keep what is yours, and stay open to growth.",
      "Releasing the need to control. Share and let go a little.",
    ],
  },
  'Five of Pentacles': {
    love: [
      "Feeling left out or lonely, or going through a hard time together. Reach out. Support is available.",
      "Recovery after a hard stretch. Accept help and warmth.",
    ],
    money: [
      "Financial hardship or fear of it. Seek support and make an honest plan.",
      "Improvement after hardship. Rebuild with care.",
    ],
    life: [
      "A hard time of loss or isolation. You do not have to carry it alone.",
      "Things are improving, or pride keeps you from asking for help. Let someone in.",
    ],
  },
  'Six of Pentacles': {
    love: [
      "Generosity and fairness in a relationship. Give and receive in balance.",
      "One-sided giving or keeping score. Look at fairness and mutual support.",
    ],
    money: [
      "Generosity, fair exchange or help arriving. Share and accept support.",
      "Debt, strings attached or uneven terms. Check the fine print.",
    ],
    life: [
      "Giving and receiving well. Offer help where you can, and accept it with grace.",
      "Imbalanced giving. Make sure your generosity is sustainable.",
    ],
  },
  'Seven of Pentacles': {
    love: [
      "Patience and tending a relationship over time. Check in, and keep nurturing it.",
      "Impatience or neglect. Do not give up too soon, or ignore what needs attention.",
    ],
    money: [
      "Long-term investments need time. Assess progress, and stay patient.",
      "Poor returns or frustration. Reassess your strategy.",
    ],
    life: [
      "Pause and review your progress. The harvest is coming.",
      "Impatience or wasted effort. Reconsider where you are putting your energy.",
    ],
  },
  'Eight of Pentacles': {
    love: [
      "Putting in steady effort to build a relationship. Care and attention to detail count.",
      "Neglecting the relationship for work, or going through the motions. Reconnect with intention.",
    ],
    money: [
      "Dedicated work and skill-building lead to income. Keep honing your craft.",
      "Boredom, shortcuts or perfectionism. Find purpose in the work.",
    ],
    life: [
      "Focus, practice and mastery. Commit to the process.",
      "Burnout or repetitive work without growth. Reconnect with why you started.",
    ],
  },
  'Nine of Pentacles': {
    love: [
      "Self-sufficiency and being at ease alone. A relationship should add to a full life.",
      "Isolation or relying too much on others. Balance independence with connection.",
    ],
    money: [
      "Financial independence and comfort earned through effort. Enjoy the rewards.",
      "Overspending or relying on appearances. Check your real security.",
    ],
    life: [
      "Self-reliance, luxury and enjoyment of your own accomplishments.",
      "Insecurity under a polished surface. Look at what security means to you.",
    ],
  },
  'Ten of Pentacles': {
    love: [
      "A lasting, stable bond, perhaps with family or a long-term commitment. Build a future together.",
      "Family friction or instability in the foundation. Communicate openly.",
    ],
    money: [
      "Long-term wealth, inheritance or financial security that lasts. Plan for the future.",
      "Money disputes or instability. Put things in writing and reinforce the foundation.",
    ],
    life: [
      "Legacy, family and a sense of belonging. Invest in what will outlast you.",
      "Family conflict or insecurity. Rebuild trust and stability.",
    ],
  },
  'Page of Pentacles': {
    love: [
      "A sincere, slow-building connection. Show up with patience and real interest.",
      "Lack of effort or unrealistic expectations. Be concrete about what you want.",
    ],
    money: [
      "A good time to learn, study or start a practical plan. Begin small.",
      "Procrastination or an unrealistic goal. Break it into small steps.",
    ],
    life: [
      "A new skill or goal that needs steady work. Be a diligent student.",
      "Lack of focus or progress. Choose one realistic next step.",
    ],
  },
  'Knight of Pentacles': {
    love: [
      "Loyalty, reliability and slow, steady commitment. Show up consistently.",
      "Stagnation or boredom in the relationship. Add a little spontaneity.",
    ],
    money: [
      "Steady, careful progress toward financial goals. Be thorough and patient.",
      "A stuck routine or overcaution. Be willing to adjust.",
    ],
    life: [
      "Dependable effort and routines. Keep going at a steady pace.",
      "Stagnation or workaholism. Break the routine a little.",
    ],
  },
  'Queen of Pentacles': {
    love: [
      "Nurturing, practical care and a warm home. Show love through everyday gestures.",
      "Smothering or neglecting your own needs. Balance caregiving with self-care.",
    ],
    money: [
      "Resourceful, generous and good at managing money and home. Build security with care.",
      "Overworking or worrying about security. Rebalance work and rest.",
    ],
    life: [
      "Comfort, practicality and generosity. Care for your space and the people in it.",
      "Self-neglect or overextension. Tend to your own needs too.",
    ],
  },
  'King of Pentacles': {
    love: [
      "A dependable, generous and stable partner, or you being one. Offer steady support.",
      "Stubbornness or valuing possessions over people. Show affection openly.",
    ],
    money: [
      "Financial success, wise investment and strong stewardship. Lead with patience.",
      "Greed, stubbornness or poor money habits. Revisit what wealth is for.",
    ],
    life: [
      "Security, success and a grounded sense of self. Share your abundance.",
      "Materialism or rigidity. Remember what truly matters.",
    ],
  },
};
