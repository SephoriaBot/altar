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
  'Ace of Wands': [
    "A spark of inspiration, energy or ambition is arriving. This is the raw start of something you feel drawn to, whether a project, a creative idea or a new burst of drive. You do not need the whole plan yet. Act on the enthusiasm while it is fresh and let momentum carry you into the first steps.",
    "The spark is there but it is not catching. You may be facing delays, low energy or an idea that fizzles before it begins. Check whether you are waiting for perfect conditions or whether this is truly not the right fire for you. Rest, then try again with something that excites you.",
  ],
  'Two of Wands': [
    "You have made some progress and are now deciding what comes next. The world is in your hands, and it is time to plan beyond what is familiar. Look at the bigger picture, weigh your options, and commit to a direction. Comfort is nice, but the next stage will ask you to step further out.",
    "Fear of the unknown or uncertainty about the plan is keeping you close to home. You may be overplanning, or hesitating because the next step feels too big. Take a small step that tests the waters. Staying put is a choice too, so make sure it is yours.",
  ],
  'Three of Wands': [
    "Your efforts are beginning to pay off, and you can see the horizon. Plans you set in motion are returning results or opportunities, and it is time to look ahead and expand. Be patient with timing while staying ready for what is coming in. Your foresight is working in your favor.",
    "Delays, miscommunication or results that are slower than expected are testing your patience. You may be waiting on something outside your control. Revisit the plan, check for gaps, and stay flexible. Frustration is a signal to adjust, not to give up the vision.",
  ],
  'Four of Wands': [
    "A moment of celebration, stability and belonging. A milestone is reached, a home is made welcoming, or people gather around good news. Let yourself enjoy it and share it with the people who matter. This is a happy, grounded pause worth savoring.",
    "Something is unsettled at home or within your community. You may feel out of place, or a celebration is delayed or less joyful than hoped. Tension in the group deserves honest attention. Build the sense of belonging deliberately, one honest conversation at a time.",
  ],
  'Five of Wands': [
    "Competing voices, friction and a lot of energy pulling in different directions. This can be healthy competition or simply chaos, with everyone sure they are right. Hold your ground, but listen too. Disagreement here can sharpen the outcome if it is not allowed to turn personal.",
    "Conflict is easing, or you are avoiding a disagreement that needs to happen. It may also point to tension that is simmering instead of being resolved. Look for common ground and decide which battles are worth the effort. Peace comes faster when someone is willing to speak plainly.",
  ],
  'Six of Wands': [
    "Recognition and a well-earned win. Your hard work is seen, and others are cheering you on. Accept the praise and let it build your confidence. Victory feels best when you remember the people who helped you get here.",
    "The recognition you hoped for is delayed, or the win feels hollow. You may be doubting yourself, or struggling with pride and a fear of failure. Measure success by your own standards, not only by applause. Your effort still counts even when nobody is watching.",
  ],
  'Seven of Wands': [
    "You are defending a position, and you have the high ground. Others may challenge you, but you have good reason to stand firm. Hold your ground with confidence and stay clear about what you believe in. Resistance is a sign that what you are protecting matters.",
    "You feel worn down by constantly defending yourself, or you are giving ground you should hold. Exhaustion and overwhelm can make it tempting to quit or to lash out. Choose where to spend your energy. It is okay to step back from fights that are not yours.",
  ],
  'Eight of Wands': [
    "Things are moving quickly. News, travel, messages and progress all arrive in a rush after a stall. Stay alert and respond fast, because the momentum will not wait. This is a good moment to act decisively and clear the backlog.",
    "Delays, mix-ups or too much happening at once. You may feel scattered, or stuck waiting for something to move. Slow down and check the details instead of rushing. Haste right now can cost more time than patience would.",
  ],
  'Nine of Wands': [
    "You are tired but still standing. You have been through a lot, and the last stretch is the hardest. Stay watchful and draw on your resilience, but remember that you do not have to do it all alone. Rest if you can, then keep going.",
    "Exhaustion and defensiveness are wearing you down. You may be pushing through when you need to stop, or holding onto old wounds that make you guarded. Ask for help and let some walls come down. Burnout is a message, not a weakness.",
  ],
  'Ten of Wands': [
    "You are carrying a heavy load, and you can see the end of the road. Responsibility, obligation and effort have piled up, often because you kept saying yes. Keep going, but look at what you can set down or share. The finish line is near.",
    "The burden has become too much, or you are finally putting it down. You may be overcommitted and close to burnout, or ready to delegate and release what is not yours. Be honest about your limits. Asking for help is not failure, it is good management.",
  ],
  'Page of Wands': [
    "Curious, energetic and ready to explore. A new idea, a message about an opportunity or a spirited beginner's attitude is showing up. Follow the excitement and try something new, without worrying about being an expert yet. Enthusiasm is the best fuel right now.",
    "Big ideas without follow-through, or enthusiasm that burns out quickly. You may be waiting for the perfect moment or feeling held back by self-doubt. Pick one small thing and do it. Practice turns passing sparks into real skill.",
  ],
  'Knight of Wands': [
    "Charging ahead with passion, charm and energy. This is a bold, adventurous period, full of action and enthusiasm. Move with purpose and enjoy the pace. Just keep an eye on where you are headed, so that speed does not become recklessness.",
    "Impulsiveness, impatience or a stop-start approach. Energy may be scattered, or promises made in excitement may not be kept. Slow down and think before you leap. Channel the fire into one clear direction.",
  ],
  'Queen of Wands': [
    "Confident, warm and magnetic. This Queen leads with passion and generosity, and she is comfortable in her own skin. Step into your full self, take up space and encourage others to do the same. Your charisma and creativity are at their best right now.",
    "Confidence is shaky, or you are being demanding, jealous or domineering. You may be burning out from giving too much, or hiding your light to avoid conflict. Reconnect with what you love and set healthy boundaries. Warmth should heat the room, not scorch it.",
  ],
  'King of Wands': [
    "A visionary leader who turns ideas into action. This King combines big-picture thinking with the courage to take charge. Lead with honesty and confidence, and inspire others through your example. You have the drive and the experience to make the vision real.",
    "Leadership has turned controlling, impulsive or overbearing. You may be making big promises, ignoring advice, or expecting too much from yourself or others. Pause and reconsider the plan. Real authority listens as well as it commands.",
  ],
  'Ace of Cups': [
    "Your heart is opening to something new. This is an offering of love, compassion, creativity or emotional renewal. Let yourself receive it and respond with generosity. A new feeling, friendship or spiritual spark is flowing in, so stay open.",
    "Emotions feel blocked, or love is being held at a distance. You may be avoiding vulnerability, feeling empty or struggling to receive care. Tend to your own heart first. The cup can be refilled, but you have to let it be filled.",
  ],
  'Two of Cups': [
    "A real connection between two people, built on mutual respect and affection. This can be romance, a close friendship or a partnership where each side gives and receives. Be open and honest. The bond grows stronger when both people show up equally.",
    "A relationship is out of balance, or communication has broken down. One side may be giving more, or there is mistrust, distance or a quarrel to repair. Speak honestly about what you each need. Connection can be restored when both are willing.",
  ],
  'Three of Cups': [
    "Joy shared with friends. This card celebrates community, support and the happiness of being among people who care about you. Say yes to the invitation and make time for connection. Good company is part of good health.",
    "Overindulgence, gossip or a friend group that has grown strained. You may be feeling left out, or too tangled in social drama. Spend time with people who feel genuinely supportive. Quality matters more than quantity here.",
  ],
  'Four of Cups': [
    "You are feeling bored, withdrawn or unmoved by what is in front of you. Something new may be on offer, but you are too focused inward to notice. Take time to reflect on what you really want. An open hand might be waiting just outside your attention.",
    "A fog of apathy is lifting, and you are ready to see what you were missing. Or you are still turning away from opportunities out of habit. Look up and engage with what is being offered. Motivation often follows action, not the other way around.",
  ],
  'Five of Cups': [
    "Grief and regret are taking up most of your attention. You are looking at what was lost, and it hurts. Allow the sadness, but remember that something remains standing behind you. When you are ready, turn around and see what is still there.",
    "You are starting to move past loss and turn toward what remains. Healing, forgiveness and acceptance are beginning. Or you are stuck in the sorrow and need support to shift. Be gentle with yourself and take small steps forward.",
  ],
  'Six of Cups': [
    "Memory, nostalgia and the warmth of the past. An old friend, a childhood place or a simple kindness comes back into your life. Let yourself enjoy the sweetness, and notice what it is teaching you about what you value. Gentle generosity is part of this card.",
    "You may be stuck in the past or idealizing how things used to be. It can also point to an unresolved memory that is asking for attention. Honor what was, then bring your focus back to the present. Growth means carrying the best of the past with you.",
  ],
  'Seven of Cups': [
    "Many options, many dreams, and not all of them real. Imagination is running wild, and choices glitter in every direction. Enjoy the daydreaming, but sort the fantasies from the practical possibilities. Pick the one worth acting on.",
    "Clarity is arriving, and you are narrowing your choices. You may be tired of illusions and ready to commit. Or you are overwhelmed and avoiding decisions. Get honest about what is realistic and take one concrete step.",
  ],
  'Eight of Cups': [
    "You are walking away from something that no longer fulfills you, even though it was not easy to leave. This is a conscious choice to search for deeper meaning. Trust your instinct that there is more for you. Letting go makes room for what is next.",
    "You are hesitating to leave, or leaving without a clear reason. You may be drifting, running away from a problem or clinging to something that no longer fits. Ask what you are really searching for. The answer may require facing something, not fleeing it.",
  ],
  'Nine of Cups': [
    "Satisfaction and a wish fulfilled. You have worked for this, and it is okay to enjoy the pleasure and comfort it brings. Savor it fully and share the abundance if you can. Contentment is a real accomplishment.",
    "A hollow success, or enjoyment that has become excess. You may be chasing pleasure to fill a gap that it cannot fill, or feeling that what you wished for is less satisfying than expected. Check what you truly want underneath the wish. Real fulfillment comes from within.",
  ],
  'Ten of Cups': [
    "Emotional fulfillment, a loving home and lasting happiness. This is the picture of a family or community that feels safe and joyful. Appreciate what you have built and who you share it with. Harmony is not an accident, it is cared for.",
    "Disconnection, family tension or a gap between how things look and how they feel. A perfect image may be hiding real strain. Name what is out of tune and work toward honest repair. The happiness you want can be built with small, sincere efforts.",
  ],
  'Page of Cups': [
    "A tender message, a creative idea or an invitation arrives. This is a gentle, curious energy that asks you to follow your intuition. Be open to surprise and let your imagination play. A small emotional gesture may mean more than it seems.",
    "Feelings are raw, and creative inspiration is blocked. You may be overly sensitive, daydreaming instead of doing, or hesitating to share what is in your heart. Give your emotions room, then express them in a safe way. Imagination needs practice to flow.",
  ],
  'Knight of Cups': [
    "A romantic, idealistic arrival: an offer, an invitation or a heartfelt gesture. This Knight follows his heart and brings charm and creativity. Respond with openness, and keep your feet on the ground. Romance is wonderful when it is also honest.",
    "Charm without substance, moodiness or unrealistic expectations. Someone may be all talk, or you may be lost in fantasy. Look at actions instead of promises. Feelings are real, but they need to be matched with follow-through.",
  ],
  'Queen of Cups': [
    "Compassionate, intuitive and emotionally wise. This Queen listens deeply and cares without losing herself. Trust your inner voice, offer support gently and keep your own well filled. Emotional intelligence is your strength now.",
    "Boundaries are blurry, and you may be absorbing everyone else's feelings. Codependency, martyrdom or emotional overwhelm can leave you drained. Take space to find your own feelings again. Compassion needs limits to stay healthy.",
  ],
  'King of Cups': [
    "Emotional balance and steady wisdom. This King feels deeply and stays composed, offering calm guidance and generous support. Lead with both heart and head. Diplomacy and maturity are available to you right now.",
    "Feelings are being suppressed, or they are being used to manipulate. Moodiness, coldness or emotional volatility can strain relationships. Find healthy ways to express what you feel. Balance comes from acknowledging emotion, not burying it.",
  ],
  'Ace of Swords': [
    "A breakthrough of clarity and truth. A sharp idea, a clear decision or a moment of seeing things as they are cuts through confusion. Speak plainly and act on what you now understand. This is a powerful beginning for anything that needs honesty.",
    "Confusion, or a truth used too harshly. Your thinking may be clouded, or words may be landing as a weapon. Slow down and get the facts straight. Clarity is available once you stop forcing it.",
  ],
  'Two of Swords': [
    "A difficult decision with no easy answer. You may be avoiding the choice by keeping your guard up and your eyes closed. Gather the information you are missing and listen to your gut. A stalemate only lasts as long as you refuse to look.",
    "Indecision is dragging on, or you are overwhelmed by information and options. A choice may be forced on you before you feel ready. Trust your own judgment and make the best decision you can with what you have. Waiting for certainty can cost more than choosing.",
  ],
  'Three of Swords': [
    "Heartbreak, grief or a painful truth. It hurts because it is real, and it deserves to be felt instead of brushed aside. Let yourself grieve, and be gentle with yourself while you do. Pain this clear can also show you what matters most.",
    "Healing is starting, and you are beginning to release the pain. Or you are holding it in and it needs somewhere to go. Forgiveness, toward yourself or others, can ease the weight. Time and honest expression help the wound close.",
  ],
  'Four of Swords': [
    "Rest, recovery and quiet. After stress or conflict, your mind and body need time to recharge. Step back without guilt and let yourself heal. Rest is part of the work, not a break from it.",
    "Restlessness, burnout or a return to activity before you are ready. You may be unable to rest, or rushing back into things too soon. Listen to what your body and mind are asking for. Real recovery cannot be skipped.",
  ],
  'Five of Swords': [
    "A conflict that may cost more than it is worth. Someone wins, but at a price, and the aftermath feels hollow. Ask whether this fight is really worth it and whether pride is driving it. Sometimes the strongest move is to walk away.",
    "Reconciliation, regret or the end of a fight. You may be ready to let it go, or still carrying resentment about what happened. Consider making amends where you can. Moving on frees you more than being right ever will.",
  ],
  'Six of Swords': [
    "A gradual move toward calmer waters. You are leaving something difficult behind, and while the journey is quiet and a little sad, it leads somewhere better. Carry only what you need. Healing is happening, even if slowly.",
    "You are resisting the transition, or carrying emotional baggage that makes it harder to move on. Unfinished business may be pulling you back. Take time to process what you need to, then let the current carry you. Moving on is easier with lighter luggage.",
  ],
  'Seven of Swords': [
    "Strategy, stealth or a bit of sneakiness. You may be acting alone or avoiding a direct approach, or someone else may not be fully honest with you. Ask whether this path is truly the one you want to take. Cleverness works best when it is paired with integrity.",
    "A confession, a conscience that will not let you rest, or being found out. You may be ready to come clean, or to rethink a risky plan. Honesty now is less costly than hiding later. A clear conscience is worth more than a clever escape.",
  ],
  'Eight of Swords': [
    "You feel trapped, but the bindings are looser than they appear. Limiting beliefs, fear or self-doubt are building the walls. Look closely at what is really stopping you and which of those limits you can set down. You have more freedom than you think.",
    "You are starting to see a way out and reclaim your power. The blindfold is loosening, and new perspective is possible. Take one step at a time, and trust yourself. Freedom begins when you choose to move.",
  ],
  'Nine of Swords': [
    "Worry, anxiety and sleepless nights. Your mind is replaying fears, and in the dark they feel bigger than they really are. Talk to someone you trust and look at what is real instead of what is imagined. Many of these thoughts shrink in daylight.",
    "The worst of the anxiety is easing, or it is time to reach out for help. You may be breaking a cycle of dread, or hiding how bad it has gotten. Be honest about what you are feeling and get support. You do not have to carry this alone.",
  ],
  'Ten of Swords': [
    "A painful ending, and the worst is behind you. It may feel like rock bottom, but there is nowhere further to fall. Let it be over and allow yourself to recover. Dawn is already on the horizon.",
    "You are slowly recovering, or dragging out an ending that has already happened. Resisting the end only prolongs the pain. Accept what has finished and start rebuilding. Survival is its own kind of strength.",
  ],
  'Page of Swords': [
    "A sharp, curious mind eager to learn. Ideas are flowing, and you are full of questions and quick observations. Gather information, speak up and keep learning. Curiosity is a real strength right now.",
    "Gossip, haste or careless words. Thoughts may be scattered, or you may be speaking before thinking. Slow down and check your facts. A sharp tongue works best when it is aimed with care.",
  ],
  'Knight of Swords': [
    "Charging ahead with sharp intent and fast thinking. You are direct, ambitious and focused on a goal. Speed can help if it is aimed well. Keep an eye on how your words land as you move.",
    "Impulsive action, tactlessness or burning out. You may be rushing in without a plan or running over people along the way. Pause, listen and aim before you strike. Momentum is only useful if it goes somewhere.",
  ],
  'Queen of Swords': [
    "Clear, honest and discerning. This Queen sees through excuses and speaks the truth with composure. Rely on independent thinking and clear boundaries. Her honesty is a gift when it is paired with fairness.",
    "A sharp tongue, coldness or bitterness. You may be criticizing too harshly or shutting people out to avoid being hurt. Let a little warmth in without giving up your clarity. Truth lands better with kindness.",
  ],
  'King of Swords': [
    "Intellectual authority, truth and fairness. This King uses logic and ethics to make sound decisions. Think clearly, speak with integrity and let reason guide you. Good judgment is available to you now.",
    "Cold logic, manipulation or authority used unfairly. Someone may be using intelligence as a weapon, or rules are being applied without compassion. Balance reason with empathy. Power without fairness loses its credibility.",
  ],
  'Ace of Pentacles': [
    "A tangible new opportunity in money, work, health or home. This is the seed of something solid and real. Plant it with care and give it time to grow. Practical first steps now can build lasting security.",
    "A missed opportunity, shaky start or a scarcity mindset. You may be too cautious to act, or rushing without a plan. Look again at what is being offered and what you need to make it work. Opportunity often returns when you are ready for it.",
  ],
  'Two of Pentacles': [
    "Juggling several demands and keeping them in motion. You are adapting well, but it takes constant attention. Prioritize and stay flexible. A little rhythm and humor go a long way.",
    "Overwhelm, disorganization or a dropped ball. You may be stretched too thin and unable to keep up. Decide what truly matters and let the rest wait. Balance is something you rebuild, not something you maintain forever.",
  ],
  'Three of Pentacles': [
    "Skilled teamwork builds something lasting. Your work is valued, and collaboration brings out the best in everyone. Ask for feedback and share the credit. Craftsmanship shows when people work well together.",
    "A lack of cooperation, poor quality or going it alone when you need help. Standards may be slipping, or roles are unclear. Communicate expectations and invite others in. Good work is rarely done in isolation.",
  ],
  'Four of Pentacles': [
    "Holding tight to what you have, whether for security or from fear. Stability is good, but a clenched fist cannot receive anything new. Ask whether you are protecting or hoarding. A little openness may serve you better.",
    "Loosening the grip, whether by choice or through overspending. You may be learning to share, or letting go of control in a healthy way. Or you may be spending to avoid insecurity. Aim for a middle ground between holding and releasing.",
  ],
  'Five of Pentacles': [
    "Hardship, loss or feeling left out in the cold. Help may be closer than you think, even if it is hard to ask for. Reach out to those who can support you. Difficult times pass, and you do not have to face this alone.",
    "Things are beginning to improve, and help is arriving. Or you are refusing support out of pride or shame. Accept assistance and recognize the worth you still have. Recovery begins when you let someone in.",
  ],
  'Six of Pentacles': [
    "Giving and receiving in balance. Generosity, fair exchange and shared resources flow in both directions. Offer help where you can and accept it when you need it. Healthy giving has no strings attached.",
    "An imbalance in giving, strings attached or one-sided generosity. Someone may be keeping score, or you may be giving beyond your means. Look at who holds the power in the exchange. Fairness is part of true generosity.",
  ],
  'Seven of Pentacles': [
    "Pause and assess your growth. You have put in long effort and the harvest is slow. Check what is working and what needs adjusting. Patience pays off when your effort is aimed well.",
    "Impatience or effort that is not producing the results you hoped for. You may be putting energy into the wrong area, or giving up too soon. Reassess your approach and be honest about what is worth continuing. A change of direction is not a failure.",
  ],
  'Eight of Pentacles': [
    "Dedicated practice builds real skill. You are putting in the focused work, one detail at a time. Commit to the process and take pride in the craft. Mastery comes from steady, patient effort.",
    "Perfectionism, boredom or a grind that has lost its meaning. You may be repeating the same task without growth, or losing focus. Reconnect with why you started. Quality comes from care, not from overwork.",
  ],
  'Nine of Pentacles': [
    "Self-made comfort and independence. You have earned your ease through discipline and effort. Enjoy the rewards and appreciate your own accomplishments. Luxury feels best when you know you built it.",
    "Appearance over substance, or reliance on others for your comfort. You may be overspending, overworking to maintain a lifestyle or feeling financially unsteady. Look at what security means for you. True independence is more than a nice surface.",
  ],
  'Ten of Pentacles': [
    "Lasting security, family and legacy. This is wealth that is built over time and shared across generations. Invest in the foundations that will outlast you. Stability and belonging are within reach.",
    "Instability, a family dispute or a loss that shakes your sense of security. Success may be fleeting, or inheritance and money may be causing tension. Reinforce the foundations and communicate openly. Real wealth includes strong relationships.",
  ],
  'Page of Pentacles': [
    "A student of a practical goal. You are curious about building something real, whether a skill, a career or a financial plan. Start small and be patient with the learning. A steady beginning leads to solid results.",
    "Lack of progress, procrastination or goals that are not grounded. You may be dreaming without doing, or losing focus. Break the goal into small, concrete steps. Even a little action beats a perfect plan.",
  ],
  'Knight of Pentacles': [
    "Reliable, patient and thorough. This Knight takes steady steps and sees things through. Keep to your routine and do the work properly. Slow progress still gets you where you are going.",
    "Stagnation, boredom or workaholism. You may be stuck in a rut, or so focused on doing it perfectly that you do not move. Break routine a little and let some flexibility in. Steady does not have to mean stuck.",
  ],
  'Queen of Pentacles': [
    "Practical warmth that helps a home and its resources flourish. This Queen is nurturing, resourceful and generous, and she knows how to make a space feel secure. Care for your surroundings and the people in them. Abundance grows through steady attention.",
    "Overextension, self-neglect or being preoccupied with security. You may be so busy taking care of everyone else that your own needs fall away. Rebalance work, home and rest. A well-cared-for caregiver is better for everyone.",
  ],
  'King of Pentacles': [
    "A secure builder who shares wealth wisely. This King is steady, successful and generous, with a strong sense of responsibility. Lead with patience and practical wisdom. Abundance is best when it supports others too.",
    "Materialism, stubbornness or poor money habits. You may be placing too much value on possessions or status, or refusing to adapt. Revisit what you actually value. Wealth means more when it serves a purpose beyond itself.",
  ],
};
