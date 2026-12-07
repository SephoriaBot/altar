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
};
