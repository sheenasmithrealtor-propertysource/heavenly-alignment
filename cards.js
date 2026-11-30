/* Heavenly Alignment — card data + renderer (shared by website and print export).
   Scripture: King James Version (public domain in the US). */
(function(){
const Z = [
 {id:'aries',name:'Aries',g:'♈',dates:'Mar 21 – Apr 19',from:[3,21],hue:'#5a1612',
  ref:'Joshua 1:9',kjv:'Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.',
  traits:['Courage','Leadership','Bold Faith'],line:'Lead with courage, not pride.',
  tasks:['Step out in courage and lead with faith.','Guard your mind and speak life, not fear.','Use your strength to serve others.'],
  word:'God did not create you to shrink back. Your future requires courage, obedience, and faith.',
  s:[[12,62,1.4],[48,44,2.2],[70,40,2],[84,47,1.2]],l:[[0,1],[1,2],[2,3]]},
 {id:'taurus',name:'Taurus',g:'♉',dates:'Apr 20 – May 20',from:[4,20],hue:'#1f3a1c',
  ref:'Psalm 23:1–2',kjv:'The LORD is my shepherd; I shall not want. He maketh me to lie down in green pastures: he leadeth me beside the still waters.',
  traits:['Stability','Loyalty','Stewardship'],line:'Be steady, rooted, and faithful.',
  tasks:['Build a strong spiritual foundation.','Stay faithful in small responsibilities.','Create peace wherever you go.'],
  word:'Remain rooted. God is preparing stability and overflow for your future.',
  s:[[45,58,2.6],[38,50,1.4],[52,50,1.4],[45,43,1.2],[16,24,1.6],[68,14,1.8],[78,70,1.2],[88,78,1]],l:[[0,1],[1,3],[3,2],[2,0],[1,4],[2,5],[0,6],[6,7]]},
 {id:'gemini',name:'Gemini',g:'♊',dates:'May 21 – Jun 20',from:[5,21],hue:'#2e2150',
  ref:'Colossians 4:6',kjv:'Let your speech be alway with grace, seasoned with salt, that ye may know how ye ought to answer every man.',
  traits:['Communication','Wisdom','Curiosity'],line:'Speak life. Listen well. Love deeply.',
  tasks:['Speak words that heal and encourage.','Seek wisdom before making decisions.','Use your voice to inspire others.'],
  word:'Your words shape atmospheres. Speak life over your future.',
  s:[[30,14,2.2],[52,10,2.4],[28,40,1.4],[54,38,1.4],[24,66,1.4],[58,64,1.4],[18,88,1.2],[66,86,1.2],[41,39,1]],l:[[0,2],[2,4],[4,6],[1,3],[3,5],[5,7],[2,8],[8,3]]},
 {id:'cancer',name:'Cancer',g:'♋',dates:'Jun 21 – Jul 22',from:[6,21],hue:'#12304a',
  ref:'1 Peter 5:7',kjv:'Casting all your care upon him; for he careth for you.',
  traits:['Sensitivity','Faith','Protection'],line:'Your sensitivity is strength.',
  tasks:['Release fear and trust God daily.','Create a home filled with peace and love.','Protect your emotional and spiritual peace.'],
  word:'Your sensitivity is not weakness. God will use your heart to heal others.',
  s:[[50,50,1.6],[50,26,1.4],[28,80,1.6],[74,80,1.4],[50,8,1.2]],l:[[0,1],[1,4],[0,2],[0,3]]},
 {id:'leo',name:'Leo',g:'♌',dates:'Jul 23 – Aug 22',from:[7,23],hue:'#5a3510',
  ref:'Matthew 5:16',kjv:'Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.',
  traits:['Confidence','Leadership','Generosity'],line:'Shine bright. Inspire others.',
  tasks:['Walk boldly in your God-given purpose.','Encourage and uplift others.','Lead with humility and integrity.'],
  word:'You were born to shine for God’s glory, not your own.',
  s:[[70,62,2.4],[64,44,1.4],[68,28,1.6],[80,18,1.2],[88,30,1.1],[52,52,1.4],[30,52,1.6],[14,62,2],[34,66,1.2]],l:[[0,1],[1,2],[2,3],[3,4],[1,5],[5,6],[6,7],[7,8],[8,0]]},
 {id:'virgo',name:'Virgo',g:'♍',dates:'Aug 23 – Sep 22',from:[8,23],hue:'#1c3a2a',
  ref:'Colossians 3:23',kjv:'And whatsoever ye do, do it heartily, as to the Lord, and not unto men.',
  traits:['Discipline','Service','Excellence'],line:'Excellence is your act of worship.',
  tasks:['Serve with excellence and integrity.','Stay organized and focused on purpose.','Invest in personal and spiritual growth.'],
  word:'Excellence is worship. Your discipline today builds your future tomorrow.',
  s:[[60,74,2.4],[50,54,1.4],[40,40,1.6],[28,26,1.2],[62,34,1.4],[78,22,1.2],[18,58,1.2],[44,86,1.2]],l:[[0,1],[1,2],[2,3],[2,4],[4,5],[1,6],[0,7]]},
 {id:'libra',name:'Libra',g:'♎',dates:'Sep 23 – Oct 22',from:[9,23],hue:'#33204a',
  ref:'Hebrews 6:10',kjv:'For God is not unrighteous to forget your work and labour of love, which ye have shewed toward his name, in that ye have ministered to the saints, and do minister.',
  traits:['Balance','Justice','Love'],line:'Pursue peace. Love with fairness.',
  tasks:['Pursue peace and fairness in relationships.','Love others as Christ loves you.','Make wise and prayerful decisions.'],
  word:'God honors balance, peace, and a heart that walks in love.',
  s:[[50,16,2],[28,48,1.8],[74,44,1.8],[22,80,1.2],[68,80,1.2]],l:[[0,1],[0,2],[1,2],[1,3],[2,4]]},
 {id:'scorpio',name:'Scorpio',g:'♏',dates:'Oct 23 – Nov 21',from:[10,23],hue:'#2c1840',
  ref:'Psalm 139:23–24',kjv:'Search me, O God, and know my heart: try me, and know my thoughts: and see if there be any wicked way in me, and lead me in the way everlasting.',
  traits:['Discernment','Truth','Transformation'],line:'You are being refined for a purpose.',
  tasks:['Allow God to refine your character.','Walk in forgiveness and truth.','Protect your peace and spiritual focus.'],
  word:'Transformation begins when surrender replaces control.',
  s:[[20,18,1.4],[24,32,1.6],[16,46,1.2],[36,42,2.4],[46,52,1.4],[52,64,1.4],[58,78,1.4],[72,86,1.4],[86,78,1.6],[82,64,1.2]],l:[[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]]},
 {id:'sagittarius',name:'Sagittarius',g:'♐',dates:'Nov 22 – Dec 21',from:[11,22],hue:'#5a2a12',
  ref:'Philippians 4:13',kjv:'I can do all things through Christ which strengtheneth me.',
  traits:['Adventure','Faith','Purpose'],line:'Aim high. Trust God’s greater plan.',
  tasks:['Keep your eyes on God’s direction.','Step out in faith even when uncertain.','Share hope and encouragement freely.'],
  word:'God is leading you into greater purpose. Trust the journey.',
  s:[[30,60,1.8],[38,44,1.6],[52,40,1.6],[60,54,2],[50,66,1.6],[72,40,1.2],[46,26,1.2],[18,48,1.2],[80,66,1.2]],l:[[0,1],[1,2],[2,3],[3,4],[4,0],[1,3],[2,6],[6,5],[5,3],[0,7],[3,8]]},
 {id:'capricorn',name:'Capricorn',g:'♑',dates:'Dec 22 – Jan 19',from:[12,22],hue:'#3a2a14',
  ref:'Proverbs 16:3',kjv:'Commit thy works unto the LORD, and thy thoughts shall be established.',
  traits:['Discipline','Wisdom','Destiny'],line:'Discipline today. Destiny tomorrow.',
  tasks:['Build long-term goals with faith.','Practice patience and consistency.','Leave a meaningful legacy.'],
  word:'Your consistency will unlock the future God designed for you.',
  s:[[18,22,1.8],[26,34,1.4],[40,68,1.4],[56,76,1.6],[80,60,2],[86,46,1.4],[60,46,1.2]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,1]]},
 {id:'aquarius',name:'Aquarius',g:'♒',dates:'Jan 20 – Feb 18',from:[1,20],hue:'#103a44',
  ref:'Romans 12:2',kjv:'And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God.',
  traits:['Vision','Innovation','Humanity'],line:'Be different. Make a difference.',
  tasks:['Think creatively and spiritually.','Use your gifts to bless others.','Stay true to God’s vision for your life.'],
  word:'You were created to think beyond limits and walk in divine vision.',
  s:[[28,18,1.8],[46,30,2],[62,22,1.4],[74,34,1.2],[44,50,1.4],[32,66,1.2],[54,70,1.2],[68,84,1.2],[22,86,1.2]],l:[[0,1],[1,2],[2,3],[1,4],[4,5],[5,8],[4,6],[6,7]]},
 {id:'pisces',name:'Pisces',g:'♓',dates:'Feb 19 – Mar 20',from:[2,19],hue:'#122a4e',
  ref:'Psalm 37:23',kjv:'The steps of a good man are ordered by the LORD: and he delighteth in his way.',
  traits:['Compassion','Faith','Intuition'],line:'Dream with faith. Flow with God.',
  tasks:['Walk in compassion and wisdom.','Trust God’s direction for your future.','Pray consistently and faithfully.'],
  word:'God is ordering your steps even when you cannot see the full path.',
  s:[[12,18,1.4],[20,34,1.2],[30,52,1.2],[42,82,1.8],[60,72,1.2],[76,62,1.2],[84,52,1.4],[92,62,1.2],[86,72,1.2]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,5]]}
];

const P = [
 ['Your future is secure in God’s hands.','Jeremiah 29:11','For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.',['Pray about your long-term vision.','Stop doubting what God already promised.','Take one intentional step toward your purpose this week.']],
 ['Faith moves before proof appears.','Hebrews 11:1','Now faith is the substance of things hoped for, the evidence of things not seen.',['Move even when the outcome is unclear.','Replace fear with expectation.','Trust God beyond visible evidence.']],
 ['Walk by faith, not fear.','2 Corinthians 5:7','For we walk by faith, not by sight.',['Refuse to let fear delay your future.','Make decisions rooted in faith and wisdom.','Continue forward even in uncertainty.']],
 ['God is preparing you for greater.','Isaiah 43:19','Behold, I will do a new thing; now it shall spring forth; shall ye not know it?',['Release old limitations.','Prepare mentally and spiritually for expansion.','Stay open to new opportunities.']],
 ['What God promised will come to pass.','Numbers 23:19','God is not a man, that he should lie; neither the son of man, that he should repent.',['Stay patient during waiting seasons.','Keep speaking life over your future.','Trust God’s promises over temporary circumstances.']],
 ['Your purpose is bigger than your present situation.','Romans 8:28','And we know that all things work together for good to them that love God, to them who are the called according to his purpose.',['Stop defining yourself by current struggles.','Focus on growth instead of setbacks.','Continue building despite obstacles.']],
 ['Trust God’s timing over your emotions.','Ecclesiastes 3:11','He hath made every thing beautiful in his time.',['Practice patience daily.','Avoid rushing decisions from emotion.','Allow God’s timing to mature your purpose.']],
 ['Every season has divine purpose.','Ecclesiastes 3:1','To every thing there is a season, and a time to every purpose under the heaven.',['Learn from your current season.','Stop resisting necessary growth periods.','Prepare for what’s next.']],
 ['Speak life over your future daily.','Proverbs 18:21','Death and life are in the power of the tongue.',['Replace negative speech with faith-filled words.','Declare God’s promises daily.','Protect your environment and mindset.']],
 ['The Lord will establish your path.','Proverbs 3:5–6','Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.',['Seek God before major decisions.','Let obedience guide your direction.','Stay consistent in prayer.']],
 ['You are becoming who God created you to be.','Ephesians 2:10','For we are his workmanship, created in Christ Jesus unto good works.',['Embrace growth and transformation.','Stop comparing your journey to others.','Develop your gifts intentionally.']],
 ['Peace is part of your inheritance.','John 14:27','Peace I leave with you, my peace I give unto you.',['Protect your mental and spiritual peace.','Walk away from unnecessary chaos.','Create healthy boundaries.']],
 ['Your obedience today creates tomorrow’s breakthrough.','Deuteronomy 28:1','If thou shalt hearken diligently unto the voice of the LORD thy God… the LORD thy God will set thee on high.',['Be disciplined in small things.','Follow through on what God instructed.','Trust obedience over instant gratification.']],
 ['Grace will carry you where strength cannot.','2 Corinthians 12:9','My grace is sufficient for thee: for my strength is made perfect in weakness.',['Stop trying to do everything alone.','Lean into God during difficult seasons.','Accept grace for the process.']],
 ['Do not fear the unknown. God already stands there.','Deuteronomy 31:8','And the LORD, he it is that doth go before thee; he will be with thee, he will not fail thee, neither forsake thee: fear not.',['Move forward courageously.','Release anxiety about the future.','Trust God’s protection and guidance.']],
 ['You were chosen with intention.','1 Peter 2:9','But ye are a chosen generation, a royal priesthood, an holy nation, a peculiar people.',['Walk confidently in your identity.','Stop minimizing your gifts.','Pursue your calling boldly.']],
 ['God’s plans are still greater than your fears.','Isaiah 55:8','For my thoughts are not your thoughts, neither are your ways my ways, saith the LORD.',['Think beyond current limitations.','Trust God’s wisdom over fear.','Keep believing for bigger.']],
 ['Keep your focus on eternity, not temporary setbacks.','Colossians 3:2','Set your affection on things above, not on things on the earth.',['Avoid distractions that derail purpose.','Stay spiritually grounded.','Focus on long-term growth.']],
 ['Renew your mind and transform your future.','Romans 12:2','Be ye transformed by the renewing of your mind.',['Develop healthy thought patterns.','Remove limiting beliefs.','Feed your spirit with truth daily.']],
 ['Heaven has already assigned purpose to your life.','Psalm 138:8','The LORD will perfect that which concerneth me.',['Stop questioning your value.','Walk intentionally each day.','Align your habits with your purpose.']],
 ['You are not behind. God is still writing your story.','Philippians 1:6','He which hath begun a good work in you will perform it until the day of Jesus Christ.',['Stop comparing timelines.','Celebrate progress, not perfection.','Continue trusting the process.']],
 ['The waiting season is preparation season.','Psalm 27:14','Wait on the LORD: be of good courage, and he shall strengthen thine heart.',['Use waiting periods wisely.','Build spiritually while preparing naturally.','Remain faithful in hidden seasons.']],
 ['God’s favor can open doors no person can close.','Revelation 3:8','Behold, I have set before thee an open door, and no man can shut it.',['Prepare for divine opportunities.','Walk through open doors confidently.','Trust God’s provision and favor.']],
 ['Your calling requires faith and endurance.','Galatians 6:9','And let us not be weary in well doing: for in due season we shall reap, if we faint not.',['Stay committed despite delays.','Continue building consistently.','Refuse to quit during difficult seasons.']],
 ['Walk confidently in divine purpose.','Psalm 119:105','Thy word is a lamp unto my feet, and a light unto my path.',['Seek daily guidance through Scripture.','Move with wisdom and confidence.','Allow God to direct your next steps.']],
 ['Victory begins in the mind and spirit.','1 John 4:4','Greater is he that is in you, than he that is in the world.',['Strengthen your mindset daily.','Replace doubt with truth.','Stay spiritually disciplined.']],
 ['The Lord is leading you beside still waters.','Psalm 23:2','He leadeth me beside the still waters.',['Slow down and seek clarity.','Prioritize rest and restoration.','Allow peace to guide your decisions.']],
 ['Your next chapter will reflect God’s faithfulness.','Lamentations 3:22–23','His compassions fail not. They are new every morning: great is thy faithfulness.',['Release past disappointments.','Expect new beginnings.','Keep moving forward with hope.']],
 ['God will use every lesson for your growth.','James 1:3–4','The trying of your faith worketh patience. But let patience have her perfect work.',['Learn from difficult seasons.','Allow challenges to strengthen character.','Keep growing through adversity.']],
 ['Alignment with God changes everything.','Matthew 6:33','But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.',['Put God first in every area.','Align your habits with your values.','Build a future centered on purpose and faith.']]
].map((p,i)=>({id:'p'+(i+1),n:i+1,title:p[0],ref:p[1],kjv:p[2],tasks:p[3]}));

/* Songs of Solomon — Intentional Love & Alignment (Sheena Smith's 25 cards; KJV text) */
const S = [
 ['Draw Me Closer','1:4','Draw me, we will run after thee.','God’s love will never leave you empty or abandoned.','Pursue God before pursuing attention.','Build relationships that pull you closer to purpose, not distraction.','lily'],
 ['I Am Worthy of Love','4:7','Thou art all fair, my love; there is no spot in thee.','You do not need to prove your worth to receive genuine love.','Speak kindly to yourself daily.','Refuse relationships that damage your confidence or peace.','lily'],
 ['Love With Patience','2:7','I charge you, O ye daughters of Jerusalem, by the roes, and by the hinds of the field, that ye stir not up, nor awake my love, till he please.','Delayed love is not denied love.','Stop forcing connections that lack consistency.','Trust divine timing over loneliness.','sprig'],
 ['Guard Your Heart Wisely','3:5','That ye stir not up, nor awake my love, till he please.','Protecting your heart is wisdom, not weakness.','Avoid entertaining unhealthy emotional attachments.','Build relationships rooted in trust and clarity.','seal'],
 ['Chosen & Desired','2:16','My beloved is mine, and I am his: he feedeth among the lilies.','Healthy love will choose you clearly and intentionally.','Stop settling for confusion and inconsistency.','Receive love that is secure, mutual, and honest.','seal'],
 ['Heal Before Building','8:4','I charge you, O daughters of Jerusalem, that ye stir not up, nor awake my love, until he please.','Healing yourself is preparation for future love.','Address trauma instead of hiding it.','Enter future relationships emotionally healthy and whole.','sprig'],
 ['Love Yourself Gently','1:5','I am black, but comely, O ye daughters of Jerusalem.','Your imperfections do not remove your beauty or value.','Release harsh self-judgment.','Become secure in who God created you to be.','lily'],
 ['Stop Entertaining Chaos','5:2','I sleep, but my heart waketh.','Discernment protects your peace.','Walk away from emotionally draining situations.','Create a future free from cycles of confusion and pain.','seal'],
 ['Intentional Communication','4:3','Thy lips are like a thread of scarlet, and thy speech is comely.','Loving words can heal wounded hearts.','Communicate with honesty and kindness.','Build emotionally safe conversations in future relationships.','lily'],
 ['Build a Healthy Future','7:10','I am my beloved’s, and his desire is toward me.','God designed love to feel safe, mutual, and peaceful.','Make healthy choices daily.','Build a stable and intentional future partnership.','sprig'],
 ['Self-Discipline Creates Peace','2:15','Take us the foxes, the little foxes, that spoil the vines: for our vines have tender grapes.','Small unhealthy habits can destroy future blessings.','Remove distractions and temptations.','Create discipline that protects your future family and peace.','grapes'],
 ['Love Is Strong, Powerful & Potent','8:6','Set me as a seal upon thine heart, as a seal upon thine arm: for love is strong as death.','Healthy love should strengthen your spirit, not weaken your peace.','Lean into love and grow in love. Stop accepting emotionally unsafe behavior. Love is as strong as death — it is not death, it is life! If you’re on a great path, stay on it.','Create relationships built on loyalty, healing, security, and intentional commitment. Grow the ones you do have.','seal','True love carries power, healing, and transformative strength. The potency of love has the ability to restore broken places, renew the heart, bring peace to chaos, and create lasting connection rooted in God. Healthy love should strengthen your spirit, not weaken your peace.'],
 ['Be Emotionally Healthy','5:16','Yea, he is altogether lovely. This is my beloved, and this is my friend.','Healthy love grows through emotional maturity.','Respond calmly instead of reacting emotionally.','Become a peaceful and emotionally available partner.','seal'],
 ['Prepare for the Love You Pray For','1:15','Behold, thou art fair, my love; behold, thou art fair; thou hast doves’ eyes.','Preparation matters more than appearances.','Heal, grow, and strengthen your character.','Become the type of person you desire to meet.','sprig'],
 ['Trust God’s Timing','2:12','The flowers appear on the earth; the time of the singing of birds is come.','Every season has purpose.','Stop rushing relationships out of fear.','Allow love to arrive naturally and peacefully.','sprig'],
 ['Speak Life Over Yourself','4:1','Behold, thou art fair, my love; behold, thou art fair.','Your words shape your confidence and future.','Replace negative self-talk with truth.','Build a mindset rooted in confidence and faith.','lily'],
 ['Protect Your Peace','3:1','By night on my bed I sought him whom my soul loveth: I sought him, but I found him not.','Peace is more valuable than temporary attention.','Distance yourself from emotionally unstable environments.','Build a peaceful home and future.','lily'],
 ['Heal From Rejection','6:3','I am my beloved’s, and my beloved is mine: he feedeth among the lilies.','Rejection does not define your worth.','Release the need for validation from unavailable people.','Receive love that is intentional and reciprocal.','sprig'],
 ['Serve Others with Love','1:6','They made me the keeper of the vineyards.','Serving others develops humility and compassion.','Support those in need, including the homeless and hurting.','Build a future marked by generosity and kindness.','grapes'],
 ['Love Should Bring Peace','8:10','Then was I in his eyes as one that found favour.','Healthy love feels peaceful, not exhausting.','Stop normalizing emotional instability.','Create relationships rooted in calmness and trust.','seal'],
 ['Stay Faithful to Growth','2:13','The fig tree putteth forth her green figs, and the vines with the tender grape give a good smell.','Growth takes time and consistency.','Commit to healing and self-improvement daily.','Step into relationships prepared and emotionally mature.','grapes'],
 ['Build Emotional Intimacy Slowly','4:9','Thou hast ravished my heart, my sister, my spouse.','Emotional connection should be built carefully and intentionally.','Learn someone’s character before giving full access.','Create deep and meaningful connection built on trust.','seal'],
 ['Walk Away from Toxicity','2:17','Until the day break, and the shadows flee away, turn, my beloved.','Walking away can be an act of self-respect.','Stop entertaining unhealthy cycles.','Protect your future from repeated heartbreak.','sprig'],
 ['Let Love Be Pure','4:12','A garden inclosed is my sister, my spouse; a spring shut up, a fountain sealed.','Purity protects emotional and spiritual peace.','Set healthy physical and emotional boundaries.','Build intimacy rooted in honor and commitment.','lily'],
 ['Choose Intentional Love Daily','8:7','Many waters cannot quench love, neither can the floods drown it.','Genuine love remains steady through difficulty.','Love with wisdom, honesty, and consistency.','Create a future built on intentional, lasting love.','seal']
].map((c,i)=>({id:'s'+(i+1),n:i+1,deck:'s',title:c[0],ref:'Song of Solomon '+c[1],kjv:c[2],line:c[3],now:c[4],next:c[5],motif:c[6],long:c[7]||c[3]}));
const SOL_INTRO = [
 'There was a moment when God placed something deeply on my heart while I was looking at a reading, and I immediately felt the need for discernment. In today’s world, we must be extremely careful about who and what we allow to speak into us, over us, and around us. Words carry power. Energy is real. Atmospheres matter. Influence matters.',
 'As someone who loves God, serves God, and believes in seeking Him first in all things, I wanted to create something that felt spiritually safe, faith-centered, healing, and intentional — for people who are spiritually aware and emotionally intelligent, yet rooted completely in God’s purpose and truth.',
 'These cards were created to be a faith-based alternative for those drawn toward reflection, healing, intentional love, emotional growth, or seeking guidance for their future — but who ultimately desire to keep God at the center of it all.',
 'This deck is not about fear. It is not about confusion. It is not about replacing God’s voice. It is about strengthening your spirit, encouraging intentional love, healing from past wounds, building emotional discipline, protecting your peace, seeking wisdom through Scripture, and aligning your relationships and future with God’s purpose.',
 'God still speaks. God still heals. God still restores. God still orders our steps.',
 'May this deck strengthen your faith, renew your mind, protect your heart, and remind you that healthy love — beginning with God’s love — is one of the most powerful forces we can experience.'
];
const MOTIF = {
 lily:`<g fill="none" stroke="#e8c39a" stroke-width=".9" stroke-linecap="round"><path d="M50 92V52"/><path d="M50 52c-4-14-2-26 0-34c2 8 4 20 0 34z"/><path d="M50 54c-10-6-20-16-22-28c10 4 18 14 22 28z"/><path d="M50 54c10-6 20-16 22-28c-10 4-18 14-22 28z"/><path d="M50 78c-8-2-14-8-16-16c8 2 14 8 16 16z"/><path d="M50 72c8-2 14-8 16-16c-8 2-14 8-16 16z"/><path d="M47 40l-3-10M53 40l3-10M50 38v-12" stroke-width=".5"/></g>`,
 grapes:`<g fill="none" stroke="#e8c39a" stroke-width=".8"><path d="M50 14c0 6 2 10 6 12M56 18c8-6 18-4 22 2c-8 2-16 2-22-2z" stroke-linecap="round"/>${[[42,32],[54,32],[66,32],[36,44],[48,44],[60,44],[72,44],[42,56],[54,56],[66,56],[48,68],[60,68],[54,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.6"/>`).join('')}</g>`,
 seal:`<g fill="none" stroke="#e8c39a" stroke-width=".9"><circle cx="50" cy="52" r="34"/><circle cx="50" cy="52" r="29" stroke-dasharray="1 1.6" stroke-width=".5"/><path d="M50 70c-14-9-20-17-20-25a10 10 0 0 1 20-4a10 10 0 0 1 20 4c0 8-6 16-20 25z" fill="#e8c39a" fill-opacity=".14"/></g>`,
 sprig:`<g fill="none" stroke="#e8c39a" stroke-width=".85" stroke-linecap="round"><path d="M30 92C40 70 52 48 72 14"/>${[[38,76,-1],[46,62,1],[52,50,-1],[60,36,1],[66,26,-1]].map(([x,y,s])=>`<path d="M${x} ${y}c${s*-12} -2 ${s*-18} -10 ${s*-18} -18c${s*10} 0 ${s*16} 8 ${s*18} 18z"/>`).join('')}<circle cx="72" cy="14" r="3" fill="#e8c39a"/></g>`
};

const PH = ['#14224a','#1d1a44','#102f3c','#2a1a3e','#1a2a48','#0f2a3a'];
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const G = t => t + '︎';

function rng(seed){let x=seed;return()=>((x=(x*16807)%2147483647)/2147483647);}
function starfield(seed,n,w,h){const r=rng(seed);let o='';for(let i=0;i<n;i++){const s=(r()*0.5+0.15).toFixed(2);o+=`<circle cx="${(r()*w).toFixed(1)}" cy="${(r()*h).toFixed(1)}" r="${s}" fill="#fff" opacity="${(r()*0.6+0.25).toFixed(2)}"/>`;}return o;}
function sparkle(x,y,r){return `<path d="M${x} ${y-r}L${x+r*.22} ${y-r*.22}L${x+r} ${y}L${x+r*.22} ${y+r*.22}L${x} ${y+r}L${x-r*.22} ${y+r*.22}L${x-r} ${y}L${x-r*.22} ${y-r*.22}Z" fill="#f3dc9a"/>`;}

function constellation(z){
  const S=z.s.map(([x,y])=>[x*0.8+10,y*0.8+10]);
  const lines=z.l.map(([a,b])=>`<line x1="${S[a][0]}" y1="${S[a][1]}" x2="${S[b][0]}" y2="${S[b][1]}"/>`).join('');
  const stars=z.s.map(([,,r],i)=>`<circle cx="${S[i][0]}" cy="${S[i][1]}" r="${r*2.2}" fill="url(#glow)"/>${sparkle(S[i][0],S[i][1],r*1.25)}`).join('');
  return `<svg class="art" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="glow"><stop offset="0" stop-color="#fff6d8" stop-opacity=".9"/><stop offset="1" stop-color="#f3dc9a" stop-opacity="0"/></radialGradient></defs>
  <circle cx="50" cy="50" r="47" fill="none" stroke="#d8b56a" stroke-width=".35" opacity=".7"/><circle cx="50" cy="50" r="44.5" fill="none" stroke="#d8b56a" stroke-width=".2" stroke-dasharray=".6 1.4" opacity=".7"/>
  ${starfield(z.id.length*977,38,100,100)}<g stroke="#e9cf8a" stroke-width=".45" opacity=".85">${lines}</g>${stars}</svg>`;
}
function scripFS(t){const n=t.length;return n>150?4.0:n>120?4.3:n>85?4.7:n>55?5.1:5.6;}

function face(c){
  if(c.deck==='s'){
    return `<div class="card sol"><div class="frame">
      <div class="corner tl"></div><div class="corner tr"></div><div class="corner bl"></div><div class="corner br"></div>
      <div class="kick">Songs of Solomon</div>
      <div class="nm">${esc(c.title)}</div>
      <div class="artwrap"><svg class="art" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="46" fill="url(#rg${c.n})"/><defs><radialGradient id="rg${c.n}"><stop offset="0" stop-color="#e8a3a0" stop-opacity=".28"/><stop offset="1" stop-color="#e8a3a0" stop-opacity="0"/></radialGradient></defs>${MOTIF[c.motif]}</svg></div>
      <p class="kjv" style="font-size:${Math.min(4.9,scripFS(c.kjv))}cqw">${esc(c.kjv)}</p>
      <div class="ref">${esc(c.ref)}</div>
      <div class="rule"><span></span>\u2766<span></span></div>
      <div class="line">${esc(c.line)}</div><div class="num">${c.n}</div></div></div>`;
  }
  if(c.s){ // zodiac
    return `<div class="card z" style="--hue:${c.hue}"><div class="frame">
      <div class="corner tl"></div><div class="corner tr"></div><div class="corner bl"></div><div class="corner br"></div>
      <div class="head"><div class="nm">${esc(c.name)}</div><div class="gl">${G(c.g)}</div></div>
      <div class="artwrap">${constellation(c)}</div>
      <p class="kjv" style="font-size:${scripFS(c.kjv)}cqw">${esc(c.kjv)}</p>
      <div class="ref">${esc(c.ref)}</div>
      <div class="traits">${c.traits.map(esc).join(' <span>✦</span> ')}</div>
      <div class="line">${esc(c.line)}</div></div></div>`;
  }
  const hue=PH[c.n%PH.length];
  return `<div class="card p" style="--hue:${hue}"><div class="frame">
    <div class="corner tl"></div><div class="corner tr"></div><div class="corner bl"></div><div class="corner br"></div>
    <div class="kick">Celestial Proverbs</div>
    <svg class="moon" viewBox="0 0 100 40" aria-hidden="true">${starfield(c.n*131,22,100,40)}<path d="M50 6a14 14 0 1 0 10 24a11 11 0 1 1 -10 -24z" fill="#e9cf8a"/>${sparkle(22,14,3)}${sparkle(80,24,2.4)}</svg>
    <div class="aff">${esc(c.title)}</div>
    <div class="rule"><span></span>✦<span></span></div>
    <p class="kjv" style="font-size:${Math.min(4.8,scripFS(c.kjv))}cqw">${esc(c.kjv)}</p>
    <div class="ref">${esc(c.ref)}</div>
    <div class="num">${c.n}</div></div></div>`;
}
function back(){
  const ring=Z.map((z,i)=>{const a=(i/12)*Math.PI*2-Math.PI/2;return `<text x="${(50+33*Math.cos(a)).toFixed(2)}" y="${(50+33*Math.sin(a)).toFixed(2)}">${G(z.g)}</text>`;}).join('');
  return `<div class="card back"><div class="frame">
   <svg class="bk" viewBox="0 0 100 172" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${starfield(7,90,100,172)}
   <g transform="translate(0,36)"><circle cx="50" cy="50" r="42" fill="none" stroke="#d8b56a" stroke-width=".5"/><circle cx="50" cy="50" r="39.5" fill="none" stroke="#d8b56a" stroke-width=".2"/>
   <circle cx="50" cy="50" r="25" fill="none" stroke="#d8b56a" stroke-width=".3" stroke-dasharray=".8 1.2"/>
   <g class="zg" fill="#d8b56a" font-size="5.2" text-anchor="middle" dominant-baseline="central">${ring}</g>
   <path d="M47.6 32h4.8v12.6H62v4.8h-9.6V70h-4.8V49.4H38v-4.8h9.6z" fill="#e8c977"/>${sparkle(50,26,2.5)}</g>
   <text x="50" y="20" class="bt" text-anchor="middle">HEAVENLY</text><text x="50" y="27" class="bt" text-anchor="middle">ALIGNMENT</text>
   <text x="50" y="152" class="bs" text-anchor="middle">STARS &amp; SCRIPTURES</text></svg>
   </div></div>`;
}
function backS(){
  return `<div class="card back sol"><div class="frame">
   <svg class="bk" viewBox="0 0 100 172" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${starfield(11,40,100,172)}
   <g transform="translate(0,34)"><circle cx="50" cy="52" r="42" fill="none" stroke="#e8c39a" stroke-width=".5"/><circle cx="50" cy="52" r="39.5" fill="none" stroke="#e8c39a" stroke-width=".2"/>${MOTIF.lily}</g>
   <text x="50" y="20" class="bt" text-anchor="middle">SONGS OF</text><text x="50" y="27" class="bt" text-anchor="middle">SOLOMON</text>
   <text x="50" y="152" class="bs" text-anchor="middle">INTENTIONAL LOVE &amp; ALIGNMENT</text></svg>
   </div></div>`;
}
function signFor(m,d){
  const order=[...Z].sort((a,b)=>(a.from[0]*100+a.from[1])-(b.from[0]*100+b.from[1]));
  const v=m*100+d;let pick=order[order.length-1];for(const z of order){if(v>=z.from[0]*100+z.from[1])pick=z;}return pick;}
window.HA={Z,P,S,SOL_INTRO,face,back,backS,signFor,esc};
})();
