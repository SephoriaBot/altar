// Longer Rider-Waite interpretations, keyed by a card's shared `key`
// (the name without "The ", e.g. "Fool", "High Priestess", "Ace of Cups").
// Each entry is [upright, reversed]. Any card missing here keeps the short
// meaning from cards.ts, so this file can grow a few cards at a time.

export const RWS_LONG: Record<string, [string, string]> = {
  Fool: [
    "A fresh start is opening in front of you, and it asks for trust more than a plan. You may not know where the path leads, and that is part of the point. Bring curiosity, keep your eyes open, and let yourself begin before you feel completely ready. The Fool is not careless so much as willing, and willingness is what gets things moving.",
    "Either you are leaping without looking, or fear is holding you at the edge of something you actually want. Check where your footing is solid and where you are ignoring a real risk. Sometimes the Fool reversed is the pause before the jump, and sometimes it is a reminder to stop repeating the same naive move. Decide which one this is, then step forward with your eyes open.",
  ],
  Magician: [
    "You already have what you need: the skills, the tools and the idea. This card says it is time to focus your intention and turn it into something real. Pick one direction, commit your energy to it, and act. Confidence here comes from knowing your craft, not from pretending.",
    "Talent is going unused, or it is being pointed in the wrong direction. Watch for scattered energy, half-finished projects, or spin and self-deception, either yours or someone else's. Ask what you are really trying to make happen. Once the goal is honest and clear, your abilities come back into line.",
  ],
  'High Priestess': [
    "Quiet down and listen. The answer you are looking for is arriving through intuition, dreams, patterns and what nobody is saying out loud. You do not need to force clarity right now. Give the question room, trust the part of you that already knows, and let the picture fill in on its own.",
    "You may be talking yourself out of a gut feeling, or missing information that has not been shared. Something is hidden, whether in a situation, a person or your own mind. Slow down, notice what does not add up, and give your inner voice more weight than the noise around you.",
  ],
  Empress: [
    "Growth flourishes under care. This is a card of abundance, creativity, comfort and the senses, and it invites you to nurture your work, your relationships and yourself. Let beauty, rest and good things in. Whatever you tend patiently now is likely to bloom.",
    "Care has fallen out of balance. You may be giving so much that you are running empty, holding on so tightly that you smother something, or neglecting your own needs and creative life. Refill your own cup first. Nurturing works best when it is mutual and unforced.",
  ],
  Emperor: [
    "Build on solid ground. The Emperor stands for structure, clear boundaries, steady leadership and the discipline to see something through. Set the rules, make a plan, and take responsibility for the outcome. Order is on your side here, and it frees you more than it limits you.",
    "Control has tipped into rigidity, or structure is missing altogether. Look for where stubbornness, a need to dominate or an unyielding boss is causing friction. Or notice where a lack of discipline is leaving things shaky. Aim for authority that is firm and fair, not forceful.",
  ],
  Hierophant: [
    "Established wisdom is useful right now. A teacher, a tradition, an institution or a shared set of values can give you guidance and a sense of belonging. Learning the rules properly serves you before you decide how to bend them. Ask for advice, join the circle, or become the mentor someone else needs.",
    "The old rulebook no longer fits, and you are being invited to define your own beliefs and methods. This can be healthy questioning, a break from convention, or a refusal to be told what to think. Just be sure you are choosing freedom, not rebelling out of habit. Keep what still holds true for you and drop the rest.",
  ],
  Lovers: [
    "A meaningful connection, or a choice that reflects who you really are. This card is about alignment: being honest about your values and choosing what you can fully stand behind. In relationships it points to real partnership and mutual openness. When it shows up around a decision, pick the path that lets you stay whole.",
    "Something is out of alignment. It may be a relationship where the two of you want different things, or a choice that goes against your own values. It can also point to avoiding a decision and hoping it resolves itself. Name the mismatch honestly, because that is the first step toward repairing it or walking away.",
  ],
  Chariot: [
    "Willpower is steering opposing forces in one direction. This is a card of determination, momentum and victory earned through focus. You may feel pulled several ways, but you can hold the reins and move forward. Choose your destination, stay disciplined, and keep going.",
    "You are being pulled in different directions, pushing too hard, or moving without a clear destination. Progress may be stalled, or you may be forcing it through aggression instead of steady control. Slow down long enough to regain the reins, decide where you are actually heading, and then accelerate.",
  ],
  Strength: [
    "Gentle, steady courage wins where force cannot. Strength is about patience, compassion and quiet confidence, and about meeting your own wild side with warmth instead of a fight. You do not need to be loud to be powerful. Stay calm, stay kind to yourself, and trust that you can handle this.",
    "Confidence is low, or your emotions are running wilder than you would like. You may be doubting yourself, feeling drained, or tempted to lash out or collapse. Rebuild trust in yourself in small steps. Real strength here means being gentle with your fear instead of fighting it.",
  ],
  Hermit: [
    "Step back from the noise. Time alone, reflection and your own inner guidance are what you need now, and they will bring clarity that the crowd cannot. This is not loneliness but a chosen retreat to find your answer. Take what you learn and carry it like a lantern for yourself, and for others when you are ready.",
    "Solitude has turned into isolation, or you are avoiding advice that would actually help. You may be withdrawing out of fear, or refusing to come back out and rejoin life. Ask whether you are searching or hiding. Reaching out to one trusted person can be the way back to the light.",
  ],
  'Wheel of Fortune': [
    "Things are turning. This card marks a change in luck, a cycle completing, or a moment of destiny you did not entirely plan. Some of it is beyond your control, and that is easier to bear when you remember that everything moves. Stay flexible, make use of the timing while it is in your favor, and trust the larger pattern.",
    "A run of resistance, bad timing, or a cycle you keep repeating. It may feel like the wheel is turning against you, but this phase is temporary. Look at what you can learn from the pattern and what part of it is yours to change. Letting go of what you cannot control is often what lets the wheel move on.",
  ],
  Justice: [
    "Truth, fairness and consequences are at the center of this moment. Decisions made honestly and with clear eyes are the ones that hold up. Weigh the facts, own your part, and expect cause and effect to play out evenly. If a legal or ethical matter is involved, the outcome is likely to be fair.",
    "Something is out of balance: dishonesty, an unfair outcome, or a refusal to take accountability. Look for where you or someone else is avoiding consequences or bending the truth. The way through is to face the facts squarely and make things right, even when that is uncomfortable.",
  ],
  'Hanged Man': [
    "Pause and see it differently. You are in a holding pattern, and fighting it will not help. Surrender, let go of the need to control, and look at the situation from a completely new angle. What feels like a delay is giving you a perspective you could not get while rushing.",
    "You are stalling, or making a sacrifice that is not actually getting you anywhere. Resistance to letting go can keep you stuck in limbo. Ask what you are really waiting for and whether the wait is still serving you. Sometimes the answer is to stop waiting and decide.",
  ],
  Death: [
    "An ending is making room for something new. This card is rarely literal. It speaks to transformation, closing a chapter and releasing what has run its course. Grieve what needs grieving, then let it go. What comes next cannot start until this finishes.",
    "You are resisting a change that is already underway, or clinging to something that has ended. Holding on is making the transition harder and longer than it needs to be. Ask what you are afraid of losing, and what you might gain by letting it go. Change is coming either way, so meet it willingly.",
  ],
  Temperance: [
    "Balance, patience and a steady blend of different parts of your life. Temperance asks for moderation, calm and the slow work of bringing things together, as a good mixture needs time. Avoid extremes, find the middle path, and trust a gradual approach. Healing and harmony come in small, even steps.",
    "Things are out of balance: too much or too little of something, or a lack of patience for the slow process. You may be swinging between extremes or ignoring what you need to feel steady. Look at where you are overdoing it and bring things back toward the middle, one adjustment at a time.",
  ],
  Devil: [
    "Something has a hold on you, and the chains are looser than they look. This card points to attachments, habits, temptations or unhealthy dynamics that feel hard to escape. It is not a judgment, only a call to see the pattern clearly. Once you name what has been controlling you, you can begin to choose differently.",
    "You are starting to loosen the grip: breaking a habit, leaving an unhealthy dynamic, or finally seeing what has been holding you. It can also be the stage where the pull feels strongest before it breaks. Stay honest about what you are doing and reach for support. Freedom is closer than it feels.",
  ],
  Tower: [
    "Something false is coming down, suddenly and loudly. This is a shake-up that breaks structures built on shaky ground, whether a belief, a plan or a situation. It is jarring, but it also clears the way for something truer. Take care of yourself through the shock and start rebuilding on a stronger foundation.",
    "A disruption you are trying to avoid, or one you have narrowly escaped. You may be delaying an inevitable change, or still recovering from an upheaval. Do not rebuild the same weak structure. Use this time to look honestly at what needs to change before the next shake-up forces it.",
  ],
  Star: [
    "Hope returns, and with it a sense of calm and renewal. After difficulty, the Star offers healing, inspiration and trust in the future. Be gentle with yourself, let yourself dream again, and take small steps that feel true. You are being restored, and the way forward is clearer than it was.",
    "Hope feels thin, or you are having trouble believing things will improve. You may be exhausted, disconnected from your purpose, or doubting your own worth. Start small with rest, honest comfort and one thing that gives you meaning. The light has not gone out, and it needs tending.",
  ],
  Moon: [
    "Things are not entirely clear, and that is okay. This card is about intuition, dreams, uncertainty and what moves beneath the surface. Trust your instincts, but be careful not to let fear fill in the gaps with worst-case stories. Move slowly and wait for more light before making big decisions.",
    "A fog is lifting, and what was hidden is becoming visible. Or you are being pulled deeper into anxiety, confusion or self-deception. Separate what is actually happening from what you are imagining. Talking things through with someone grounded can help you see more clearly.",
  ],
  Sun: [
    "Joy, warmth and success. The Sun brings clarity, vitality and the simple pleasure of things going well. You are seen, you feel confident, and good energy is flowing. Enjoy it fully, share it with others, and let yourself feel hopeful without waiting for the other shoe to drop.",
    "The good news is still on its way, or you are having trouble letting yourself enjoy it. Optimism may be dimmed by fatigue, doubt or unrealistic expectations. Look for the small sources of warmth that are already available. Joy does not have to be dramatic to be real.",
  ],
  Judgement: [
    "A moment of reckoning and renewal. You are being called to look honestly at your past, forgive what needs forgiving, and step into a fuller version of yourself. This is a wake-up call you have been preparing for. Answer it with honesty and compassion, and leave behind what no longer fits.",
    "You are doubting yourself or avoiding the call to change. Harsh self-criticism or refusing to learn from the past can keep you stuck. Practice forgiveness, toward yourself first. The chance to begin again is still there, and it does not require perfection.",
  ],
  World: [
    "A cycle is complete, and you have arrived. The World stands for wholeness, accomplishment and the satisfaction of finishing something meaningful. Celebrate what you have done and take in how far you have come. A new chapter is waiting, and you carry everything you have learned into it.",
    "You are close to the finish line but something is unresolved. It could be a loose end, a fear of finishing, or difficulty letting go of one chapter to begin another. Identify what is left to do and see it through. Closure is within reach, and it is yours to complete.",
  ],
};
