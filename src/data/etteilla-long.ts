// Longer Etteilla interpretations, keyed by a card's shared `key` (the Rider-Waite
// short name, e.g. "Fool", "Magician", "Ace of Wands"). Each entry is
// [upright, reversed]. Etteilla's method is plain and worldly, so these stay practical:
// news, journeys, money, people and outcomes. Any card missing here keeps the short
// meaning in etteilla.ts.

export const E_LONG: Record<string, [string, string]> = {
  Fool: [
    "Someone sets out without a fixed plan, trusting the road to provide. It is a workable risk when it is taken with open eyes. You do not need every answer before you begin, only enough sense to notice what is in front of you. Move, learn along the way, and keep your wits about you.",
    "The same leap taken blind. There is carelessness here, or a warning that is being ignored. Look again before you commit, because a loss is being invited in. A pause to check the ground now costs far less than a fall later.",
  ],
  Magician: [
    "Ability and will are lined up. You have what you need in your hands, so use it and do not wait for better tools. This is a good moment for skill, speech and initiative to work together. Begin, and let the results show what you can do.",
    "Cleverness turned to deceit, or real talent left idle. Something here is not what it appears, whether in someone else's dealings or in your own. Ask who is being persuaded and to what end. Honest effort will serve you better than a clever trick.",
  ],
  'High Priestess': [
    "What is not yet said still matters. A matter is better held close and left to ripen before you act. Listen for what is not being told, and keep your own counsel for the time being. Patience will reveal what hurry would miss.",
    "A secret comes out before its time, or silence has done harm. Something that has been concealed should now be named. Be honest about what has been kept back, and by whom. The matter will not settle until the truth is spoken.",
  ],
  Empress: [
    "Growth and reward are on the way, earned through care already given. This is a generous season, and what you have tended is ready to bear fruit. Enjoy it, and share what you can. Good things grow best in a steady, open hand.",
    "What should have flourished is checked or delayed. Something has been neglected, or a promise of plenty has fallen short. Look at what has not been tended and give it attention. Growth can resume once the cause of the delay is found.",
  ],
  Emperor: [
    "A steady hand, official or fatherly, brings order to the matter. Structure holds, and rules and authority are on your side. Take advantage of a firm plan and a reliable backer. This is a time to build on solid ground.",
    "Authority is absent, contested or poorly used. The plan lacks the backing it needs, and someone in charge may be stubborn or missing when they are wanted. Do not rely on support that is not there. Put your own structure in place, or find a better ally.",
  ],
  Hierophant: [
    "Someone with real standing offers guidance worth taking. A bond is formalized in good faith, such as a marriage, a contract or a trusted alliance. Seek the advice of an experienced person and respect the form that makes agreements last. What you build on these terms is likely to hold.",
    "The advice or the alliance is unsound. Question who is really being served, and read what you are asked to sign. A formal bond rushed into, or a teacher with their own interests, may lead you astray. Trust your own judgment over the pressure of convention.",
  ],
  Lovers: [
    "A real choice presents itself, and the heart is engaged. This is most often a matter of love or partnership, but it can be any decision that shapes your path. Choose with both reason and feeling. A choice made honestly will not need to be undone.",
    "The choice is being avoided or wrongly made. A pairing may be proposed that will not hold, or desire is overriding good sense. Take more time, and ask whether you are choosing or being steered. What is wrongly chosen is hard to repair.",
  ],
  Chariot: [
    "Progress is underway and will arrive, whether as news, travel or a hard-won advance. Keep moving, and do not let doubt slow you. A victory is within reach if you hold your course. Act with purpose and expect results.",
    "The road is blocked or the news is bad. What was moving toward you has stalled, and a trip or a plan may be postponed. Do not force it. Find out what is in the way and clear it, or choose another route.",
  ],
  Strength: [
    "Real strength, whether physical or of will, is enough for what is in front of you. You can meet the difficulty and come through it. Courage, patience and a steady hand will carry you further than force. Trust your own capacity.",
    "Force is used badly, or the struggle goes the other way. Restraint is called for, and so is honesty about what you can actually do. Do not push beyond your limits or lose your temper. Recover your strength before trying again.",
  ],
  Hermit: [
    "An older or wiser presence offers real guidance. Slow down and seek counsel before you act. A period of prudent withdrawal, study or careful thought will serve you. Take the time to find the answer rather than guessing.",
    "The counsel or the counselor cannot be trusted. Solitude has tipped into isolation, or caution into suspicion. Be wary of advice that is too convenient, and reach out to people you know. Do not let fear keep you alone with the problem.",
  ],
  'Wheel of Fortune': [
    "Fortune shifts in your favor, often suddenly. A turn of luck, a change of circumstance or a timely opening is arriving. Take the opening while it is here. Good timing matters as much as effort now.",
    "The wheel turns against you. Expect a reversal, and plan around it instead of fighting it. A setback may arrive without warning. Stay flexible, protect what you can and wait for the next turn.",
  ],
  Justice: [
    "The matter will be measured fairly, in court or otherwise. Act honestly and trust the outcome. Documents, agreements and legal questions are favored when you have done right. Fairness is on your side.",
    "The verdict, formal or otherwise, goes wrong or drags. Something is being weighed unfairly, or a legal matter is delayed. Check the facts and keep your records in order. Do not assume fairness will fix itself without your attention.",
  ],
  'Hanged Man': [
    "What is in limbo will resolve, but not yet. You are being asked to wait, and what you give up now serves you later. Accept the pause and use it to see the matter differently. The delay has a purpose.",
    "The wait or the sacrifice is for nothing. Something stalled is not going to move, and it is time to stop holding on. Decide what you are really waiting for. Release it and put your effort somewhere that can respond.",
  ],
  Death: [
    "An ending is at hand, and it makes room for what comes next. Let it happen. Something has run its course, and the change is a clearing, not a punishment. A new phase can begin once this one is finished.",
    "Change is being resisted, and the old state festers instead of clearing. It needs to end anyway. Holding on only prolongs the discomfort. Accept the ending, and begin the work of moving on.",
  ],
  Temperance: [
    "Combine what needs combining, carefully and in the right measure. Balance produces success. Patience, moderation and good timing bring things together. Do not rush the mixing.",
    "Something is overdone or mixed badly. Two sides that should meet are instead at odds. Look for the excess or the missing element, and adjust. Harmony returns when the proportions are right.",
  ],
  Devil: [
    "A powerful attachment or drive, not necessarily a bad one, takes hold. It may be passion, ambition or a strong desire for something. Own it consciously. It is a force you can direct if you stay honest about it.",
    "The attachment has become a trap. What looked like power is now a chain. Look for what you are bound to and ask whether you still want it. Freedom starts with admitting the hold it has.",
  ],
  Tower: [
    "A sudden, forceful break in the matter. It cannot be prevented, only met. Something built on a weak footing is coming down, and you may be shaken by it. Stay safe, take stock and prepare to rebuild.",
    "The same collapse, but it was earned or long overdue. Do not mistake it for bad luck alone. Look at what led to it and what could have been done differently. Learn from it so that the next structure stands.",
  ],
  Star: [
    "Genuine hope, well founded. What you are working toward is reachable. Keep faith and take steady steps toward it. The outlook is good, and kindness and patience will carry you there.",
    "Hope was misplaced, or the wish will not be granted as expected. Reassess the goal. It may need to change, or you may need to be more realistic about what is possible. A better hope can replace the one that failed.",
  ],
  Moon: [
    "Something is not fully visible, and caution is warranted. Do not commit until it clears. Hidden enemies, confused facts or deceptive appearances may be in play. Move slowly and wait for clearer information.",
    "The hidden danger is spotted in time, or the deception is caught. Relief follows. What was confusing becomes clear, and you can proceed with better knowledge. Stay alert, and thank your own caution.",
  ],
  Sun: [
    "Plain good fortune, warmth and a bond that holds. Things are going well, and you have good reason to be glad. Enjoy what is working and share it. Success and happiness are close at hand.",
    "The happiness expected does not fully arrive, or a bond weakens. Temper your expectations. Look for what is missing and whether it can be repaired. Even a clouded sun still gives some warmth.",
  ],
  Judgement: [
    "A significant change arrives, often as news that reopens something thought settled. Answer it. A call to act, a decision or a renewal is at hand. Respond with honesty and see what new start it offers.",
    "The needed change is avoided, or a decision is put off out of fear. It will not wait forever. Face what is being asked of you, and do not let delay turn into loss. Making the decision is better than letting it be made for you.",
  ],
  World: [
    "The matter reaches a real, satisfying completion. What was worked for is achieved. Enjoy it, and take pride in the result. A journey or a project ends well, and a new one may begin.",
    "Completion is delayed, or the success, when it comes, is smaller than hoped. Something is still unfinished. Identify what is missing and complete it. A good ending is still possible with a little more effort.",
  ],

  'Ace of Wands': [
    "A venture begins. The spark is real, and the beginning is promising. Commit to it early, while the energy is fresh. Work started now has good prospects.",
    "The start is poor or delayed past its moment. The timing or the plan may be wrong. Wait, or begin differently. Do not force a launch that is not ready.",
  ],
  'Two of Wands': [
    "Two parties join their efforts and gain by it. This is a partnership worth forming, one where each side brings something the other lacks. Agree on terms and move ahead together. What is shared is likely to be stronger than what is done alone.",
    "The alliance runs into trouble, or it should not be formed as planned. Look closely at the terms and the people involved. A hasty partnership can cost more than it gives. Be sure of the match before you commit.",
  ],
  'Three of Wands': [
    "Early progress on a shared undertaking. Momentum is building, and the first results are encouraging. Keep the effort steady and look for the next step. Good news may arrive from a distance.",
    "The undertaking stalls, or overconfidence gets in the way. Do not assume the work is done before it is. Check for gaps and delays. Patience and attention will get it moving again.",
  ],
  'Four of Wands': [
    "A stable base to work and live from, secured through past effort. Home, property or a steady position is in good order. Enjoy the security and use it as a foundation. This is a good time to celebrate or settle.",
    "The home base is unsettled, or a return is delayed. Shore up the foundation. Something needs repair, or a move is postponed. Attend to the practical matters before moving ahead.",
  ],
  'Five of Wands': [
    "Competition, but a healthy kind that can sharpen the outcome. Engage it. Rivals and opponents push you to improve. Stay good-natured and focused on the goal.",
    "The struggle is pointless, or avoidance only prolongs the worry. Decide whether the conflict is worth the trouble. If it is not, step away. If it is, face it directly.",
  ],
  'Six of Wands': [
    "Success arrives and is seen by others. Take the recognition. Good news, a win or public approval is likely. Accept it graciously and thank those who helped.",
    "The win is delayed, exaggerated or does not extend beyond you. Be careful with pride and with promises of praise. Wait for the facts before celebrating. Real success will still be there when it is ready.",
  ],
  'Seven of Wands': [
    "You hold a position against real pressure, and it is the right move. Stand firm. Your case is sound, and perseverance will carry the day. Do not give ground that you do not need to give.",
    "You hesitate too long, or the pressure proves too much this time. Be honest about what you can defend. It may be wise to yield on lesser points. Save your strength for what matters.",
  ],
  'Eight of Wands': [
    "Fast-moving news or travel. Be ready to act quickly on what arrives. Messages, letters or a trip come in a rush. Respond promptly, and keep your plans flexible.",
    "The news or movement is delayed, or something else interferes with the plan. Do not count on a quick result. Check on the details and make backup arrangements. Delays may clear in time.",
  ],
  'Nine of Wands': [
    "You are more prepared for the challenge than you feel. Trust your readiness. You have met difficulty before and held your ground. Stay alert, and finish what you started.",
    "The defenses are weaker than assumed, or suspicion is doing more harm than the threat itself. Check what is really at risk. Do not let wariness turn into paranoia. Rest and ask for help.",
  ],
  'Ten of Wands': [
    "A weight carried near its end. What is heavy now will be set down soon. Keep going, and do not give up on the final stretch. Relief and rest are close.",
    "The burden is finally released, sometimes by discovering a betrayal. A hidden problem may come to light. Take stock of what you have carried and what you can put down. A lighter load is ahead.",
  ],
  'Page of Wands': [
    "A young person or fresh news enters the matter. Take it seriously. A messenger, a student or an eager new helper brings energy and information. Welcome what arrives and learn from it.",
    "The news is bad, or someone is misusing what they were told. Be careful with information and with those who carry it. Verify what you hear. Do not share more than you must.",
  ],
  'Knight of Wands': [
    "A quick, decisive move, often a literal departure or change. Act while it is timely. A journey, a change of residence or a sudden decision is at hand. Go with confidence and prepare as well as time allows.",
    "The move is rash or leads to conflict instead of progress. Look before you leap. A quarrel or a sudden departure may cause problems. Slow down and check your direction.",
  ],
  'Queen of Wands': [
    "A capable, generous presence steadies the household or the matter. A warm, practical woman, or your own best qualities of that kind, brings order and cheer. Lean on her help, or offer your own. Good management and good company go together here.",
    "The same presence turns jealous or cold, or the household is in disorder. Watch for resentment and for neglected responsibilities. Speak plainly and repair what is strained. Warmth can return when old grievances are addressed.",
  ],
  'King of Wands': [
    "A capable man of standing gives sound direction to the venture. Experience and good judgment are available. Seek his advice, or act in that spirit yourself. A confident leader brings the plan together.",
    "The authority is heavy-handed or poorly judged. Question the direction given. A domineering or careless leader may do harm. Trust your own assessment, and do not follow blindly.",
  ],

  'Ace of Cups': [
    "Affection or good feeling is beginning. Let it in without overthinking it. A new love, a friendship or a kindness is on offer. Welcome it with an open heart.",
    "The beginning is not what it seems, or feeling is being held back. Be careful about promises made in the first rush of emotion. Protect your heart without closing it. Let the real feeling prove itself over time.",
  ],
  'Two of Cups': [
    "A close bond holds, and both sides give equally to it. Love, friendship or a good partnership is in balance. Honor the exchange and keep it honest. Mutual respect makes it last.",
    "The bond is under strain, or the feeling is not mutual. One side may be giving more than the other, or a quarrel needs mending. Speak openly about what each of you needs. Repair is possible if both are willing.",
  ],
  'Three of Cups': [
    "Shared joy, worth marking with the people around you. A celebration, a reunion or good news among friends and family. Join in and let the pleasure be shared. Good company is a real blessing.",
    "The celebration is undercut by excess, or news arrives to end it early. Watch for overindulgence and for gossip. Keep the joy simple and sincere. A quiet gathering may serve better than a loud one.",
  ],
  'Four of Cups': [
    "Something offered does not satisfy, and you turn inward instead. That is fine, for now. A period of boredom or reflection is natural. Take time to think about what you want.",
    "Interest returns, or an old offer is worth a second look. Energy comes back, and something you passed over may suit you after all. Reconsider with fresh eyes. Do not hesitate to say yes this time.",
  ],
  'Five of Cups': [
    "A real loss, worth grieving before moving on. Disappointment is natural, and it should be acknowledged. Allow yourself time to feel it. Something remains, and it will matter when you are ready.",
    "The grief begins to ease, or something lost partly returns. Recovery is under way. Accept what has been given back and let the rest go. Your outlook improves as you turn toward what remains.",
  ],
  'Six of Cups': [
    "Someone or something from before comes back into the matter. An old friend, a former love or a familiar place returns. Welcome the memory and see what it offers. A kindness from the past may bring a present benefit.",
    "The past is romanticized too much, or the reunion falls short. Do not expect things to be as they were. Let go of what cannot be restored. The present has its own claims.",
  ],
  'Seven of Cups': [
    "Many possibilities, none yet chosen. Beware getting lost among them. Daydreams and tempting offers abound. Sort out what is real and pick one worth pursuing.",
    "A choice is finally made, and the fog clears. You see what is practical and commit to it. Act on the decision and let the other dreams go. Clarity brings relief.",
  ],
  'Eight of Cups': [
    "You leave a known comfort in search of something more meaningful. It is a deliberate choice, even if it is not easy. Trust that you have reason to go. The search may bring a better life.",
    "You go back to what you left, or fear keeps you from leaving at all. Ask whether you are returning from wisdom or from habit. Be honest about what you need. Staying can be right if it is chosen freely.",
  ],
  'Nine of Cups': [
    "What you hoped for arrives, and you are satisfied with it. A wish is fulfilled, and good health and comfort are likely. Enjoy it, and be generous. Contentment is well earned.",
    "The satisfaction curdles into self-satisfaction, or falls short. Beware of excess and of smugness. Check that what you have really fills your need. Gratitude keeps the pleasure fresh.",
  ],
  'Ten of Cups': [
    "A deep and lasting contentment, especially around home and family. Relationships are warm, and the household is at peace. Appreciate what you have built together. Happiness here is sturdy and shared.",
    "Harmony at home breaks down, or the happiness does not last. A quarrel, an absence or a disappointment disturbs the family. Address problems early and speak kindly. Home can be restored with care.",
  ],
  'Page of Cups': [
    "A gentle, imaginative presence or offer enters the matter. A kind message, a young person with good intentions or a creative idea arrives. Receive it warmly. Small gestures may lead to something larger.",
    "The offer is not sincere, or news arrives that disappoints. Do not take every sweet promise at face value. Check the facts and the motives behind them. Protect your feelings without becoming hard.",
  ],
  'Knight of Cups': [
    "Someone approaches with a genuine, charming offer. Consider it seriously. An invitation, a proposal or a courtship may be on its way. Respond honestly and with an open mind.",
    "The approach is not what it seems, or the opportunity passes you by. Charm may hide weak intentions, or you may hesitate too long. Look at actions rather than words. Act in time if the offer is good.",
  ],
  'Queen of Cups': [
    "A caring, perceptive presence supports the matter with real warmth. A kind, understanding woman, or your own gentler instincts, bring comfort and good advice. Accept the care, and offer it in return. Sympathy and sense go together here.",
    "That support is withdrawn, or the warmth was not genuine. Someone may be unreliable in their kindness, or you may be giving more than you receive. Look to your own needs and set limits. Real care can be recognized over time.",
  ],
  'King of Cups': [
    "A composed, generous man of feeling steadies the matter. He is fair, kind and dependable, and his counsel is worth having. Seek his help or act in his spirit. Calm judgment brings good results.",
    "The same figure turns manipulative or proves unreliable. Smooth words may hide self-interest. Do not depend on promises that are not backed by action. Rely on your own judgment.",
  ],

  'Ace of Swords': [
    "A clear, cutting truth or decision arrives. Face it directly, because there is a win in it. A sharp new idea or a successful resolution is possible. Act with clarity and courage.",
    "The truth is avoided, or the decision is made badly, and it costs you. Words may cut harder than intended. Think before you speak or sign. A clear mind will serve you better than a quick reaction.",
  ],
  'Two of Swords': [
    "Two sides hold an uneasy balance. It will not resolve until someone moves. A stalemate or a hard choice calls for patience and a clear head. Gather what you need to decide.",
    "The truce fails, or dishonesty forces the issue before it is ready. A hidden matter comes to light. Prepare for the consequences, and be honest about what you know. Choose rather than wait to be pushed.",
  ],
  'Three of Swords': [
    "A real, sharp pain, usually from a truth that had to be faced. Grief, a separation or a hurtful message may arrive. Do not hide from the feeling. Healing starts when the pain is acknowledged.",
    "The pain begins to heal, or a long-avoided truth is finally said. Relief is on the way. Forgive what you can and move gently forward. Speaking honestly clears the air.",
  ],
  'Four of Swords': [
    "Step back from the conflict to recover. It will keep until you are ready. Rest, retreat or a period of quiet is needed. Use the time to gather strength.",
    "The rest is interrupted, or you are pulled back before you are ready. Pressing matters demand attention. Take small breaks where you can. Recovery may need to be taken in stages.",
  ],
  'Five of Swords': [
    "You win, but the cost is high, or the win costs a relationship. Think about what is worth gaining. A victory that leaves bitterness is a poor bargain. Consider generosity in how you proceed.",
    "A reconciliation follows the loss, or regret leads to repair. You see what the quarrel cost and begin to mend it. Offer an apology if one is due. Moving on is possible and wise.",
  ],
  'Six of Swords': [
    "You move away from a difficult situation, even if the way is not easy. A journey, perhaps by water, leads toward calmer conditions. Take what you need and go. Better days are ahead.",
    "You are pulled back into the trouble you were leaving, or the move stalls. A delay or a complication keeps you from getting free. Be patient and find another way out. Do not give up on the move.",
  ],
  'Seven of Swords': [
    "A plan involving some secrecy or risk. Watch that it stays sound. A careful strategy may be wise, but cunning has a cost. Keep your integrity while you protect your interests.",
    "The deception is found out, sometimes to your relief. A secret comes to light and clears the air. Be honest about your part and make it right. A clean slate is possible.",
  ],
  'Eight of Swords': [
    "You feel boxed in by the situation, more than the facts strictly require. Fear and doubt are making the walls look higher than they are. Look for the real limits and test the others. There is more room to move than you think.",
    "The bind loosens, often once you see it was partly self-made. Freedom comes as you stop believing in the obstacles. Take one step at a time. You are more capable than you felt.",
  ],
  'Nine of Swords': [
    "Real anxiety about the matter, worse in the imagining than the fact. Sleepless nights and dark thoughts are likely. Share the worry with someone you trust. Facing the facts shrinks the fear.",
    "The worry eases, or the feared outcome does not happen. Relief comes, and the mind calms. Do not let the habit of worry linger. Rest and rebuild your confidence.",
  ],
  'Ten of Swords': [
    "A hard ending, but a complete one. There is nothing worse waiting behind it. Accept that it is over and let yourself recover. A new start is possible from here.",
    "The recovery is slow, or the defeat, while painful, was not final. Things may not be as bad as they seemed. Take your time and rebuild. Hope returns as you do.",
  ],
  'Page of Swords': [
    "A quick, watchful presence or piece of news enters, not always welcome. A messenger, a young observer or a sharp question arrives. Pay attention and stay alert. Information is valuable if it is checked.",
    "The news is held back, or a sharp plan is carried out badly. Someone may be spying or acting without thought. Guard what you say. Do not rely on rumor.",
  ],
  'Knight of Swords': [
    "Fast, forceful action in a conflict. Decisive, and better begun than delayed. A sudden move or a rapid response is called for. Act with courage and keep an eye on the cost.",
    "The action is reckless, or it escalates a conflict that could have stayed small. Rushing in can make matters worse. Take a breath and consider the consequences. A calmer approach may achieve more.",
  ],
  'Queen of Swords': [
    "A clear-eyed, independent presence who says what others avoid saying. Perhaps a widow, a woman of experience or your own honesty. Her counsel is blunt and fair. Listen to it, even when it is hard.",
    "The same clarity turns cold or cruel, and independence into isolation. A sharp tongue wounds, and solitude becomes loneliness. Soften the words and let others in. Truth is better received with kindness.",
  ],
  'King of Swords': [
    "A sharp, strategic presence, especially in legal or intellectual matters. A judge, a lawyer or a clear-thinking adviser lends authority. Seek his analysis and follow reason. Decisions should be fair and well argued.",
    "The same presence turns cruel or dishonest in how authority is used. Be wary of one who uses knowledge as a weapon. Check any legal or formal matter carefully. Insist on fairness.",
  ],

  'Ace of Pentacles': [
    "A real material opportunity opens up. Plan carefully and take it. Money, work or property is promising. A good start in practical affairs lies ahead.",
    "The opportunity is missed, or poorly planned from the start. Money may slip away through carelessness. Review your plans and costs. A better chance may come if you are prepared.",
  ],
  'Two of Pentacles': [
    "You keep more than one thing in balance and manage it well. Money, work and obligations are all in motion. Stay flexible and keep good records. A steady hand gets through.",
    "Something gets dropped, or resources are managed badly. Bills, tasks or promises pile up. Simplify and prioritize. Do not take on more than you can handle.",
  ],
  'Three of Pentacles': [
    "Real skill is applied and it shows. Collaboration strengthens the result. Craft, planning and good teamwork bring a solid outcome. Take pride in the work and credit those who helped.",
    "The work is careless, or the credit and the collaboration both fail. Standards slip, or the team does not pull together. Pay attention to quality and communication. Repair what is weak.",
  ],
  'Four of Pentacles': [
    "You secure what you have, though it may cost some flexibility. Savings, property and stability are protected. Be prudent, and keep a little openness. Security is sensible when it is balanced.",
    "The holding on becomes greed, or a refusal to share what should be shared. Fear of loss may be tightening your grip. Loosen a little and be fair. Generosity can bring security too.",
  ],
  'Five of Pentacles': [
    "Real financial or material difficulty, felt sharply. Poverty, illness or loss of work may be present. Ask for help and accept it. Hard times pass, and support is nearer than it seems.",
    "Help arrives, or the hardship begins to resolve. A turn for the better is under way. Use the relief wisely and rebuild. Remember the help you received.",
  ],
  'Six of Pentacles': [
    "Money or help moves fairly between people, in either direction. A gift, a loan, a wage or a charitable act is fairly made. Be generous and accept help with grace. Balanced exchange builds trust.",
    "The exchange is unfair, or generosity is taken advantage of. Debts may be unpaid or help may come with strings. Check the terms and protect yourself. Give where it is truly deserved.",
  ],
  'Seven of Pentacles': [
    "Something is growing, but slowly. Stay patient and keep tending it. Investments and long-term efforts need time. Check progress and continue steadily.",
    "Impatience leads to pulling out too soon, or the effort was wasted. Review what has been put in and what has been returned. Change course if it is not working. Do not abandon what is nearly ripe.",
  ],
  'Eight of Pentacles': [
    "Careful, steady effort improves your position. Keep at the craft. Skill grows through practice, and a good reputation follows. Work diligently and take pride in the result.",
    "Corners are cut, or a skill goes untended and it shows. Quality drops, or you grow bored with the work. Return to the basics and take care. Practice restores what neglect has weakened.",
  ],
  'Nine of Pentacles': [
    "Independence and comfort, earned through your own steady effort. You enjoy the result of your work. Take pleasure in your home and garden. Self-reliance has its reward.",
    "The independence tips into isolation, or the comfort is disrupted. Money worries or loneliness may intrude. Reach out and share what you have. Security is better with company.",
  ],
  'Ten of Pentacles': [
    "Material security that lasts and can be passed on. Family, property and inheritance are in good order. Think of what you can leave to those who follow. Lasting wealth is built carefully.",
    "Money causes family conflict, or the security proves less stable than it looked. Disputes over property or inheritance may arise. Keep matters clear and in writing. Protect the family bond above the money.",
  ],
  'Page of Pentacles': [
    "A grounded young presence or piece of news about material matters. A student, a messenger or a modest offer arrives. Treat it seriously and start carefully. Small beginnings can grow.",
    "The news is unwelcome, or the task is handled badly. A careless young person or a poor offer may disappoint. Check details and do not commit too fast. Learn what you can and try again.",
  ],
  'Knight of Pentacles': [
    "Slow, dependable progress. It will arrive, even if not quickly. Steady work and reliability see you through. Stay the course and keep your promises.",
    "Progress stalls, or reliability fails when it is needed. A delay or a lapse in effort causes trouble. Find what is holding things up and fix it. Do not let patience turn into inertia.",
  ],
  'Queen of Pentacles': [
    "A capable, grounded presence provides real material and practical support. A generous, sensible woman, or your own practical care, makes the household secure. Value her help and offer your own. Comfort and thrift go hand in hand.",
    "The same presence becomes overly focused on security, at cost to other things. Worry about money or possessions may crowd out warmth. Remember what the security is for. Make room for rest and kindness.",
  ],
  'King of Pentacles': [
    "An accomplished, steady man of business strengthens the matter. Good judgment about money, property and practical affairs is available. Seek his counsel or act in that spirit. Prosperity grows under good management.",
    "The same figure is driven by greed, or judgment proves poor. Beware of one who values money above all. Check accounts and contracts with care. Do not trust a bargain that seems too good.",
  ],
};
