const chapterLibrary = [{
  number:1, title:"Hei ja tervetuloa!", description:"Start your first Finnish conversation, one short practice round at a time.",
  art:["Moi!","Hei!"], lessons:firstLessons, deck:firstDeck, questions:firstQuestions
}];

function addChapter({number,title,description,art,notes,words,phrases,topics}) {
  const parsePairs = rows=>rows.trim().split("\n").map(line=>line.trim().split("|"));
  const icons = ["💬","🎯","✦","☕"];
  const tints = ["#e2effd","#e1f0ff","#dfefff","#def4e9"];
  const lessons = topics.map(([title,description],index)=>({id:`topic-${index+1}`,title,description,icon:icons[index],tint:tints[index]}));
  const questions = topics.flatMap(([, ,rows],index)=>{
    const {id:lesson} = lessons[index];
    return rows.trim().split("\n").map((line,i)=>{
      const [prompt,clue,answer,wrong1,wrong2,why] = line.trim().split("|");
      return {id:`${lesson}-${i}`,lesson,prompt,clue,answer,options:[answer,wrong1,wrong2],why};
    });
  });
  chapterLibrary.push({number,title,description,art,notes,lessons,questions,deck:{Sanasto:parsePairs(words),Fraasit:parsePairs(phrases)}});
}

addChapter({
  number:2,title:"Minkämaalainen sinä olet?",description:"Talk about countries and languages, ask questions, and order ice cream.",art:["Mistä?","Joo!"],
  notes:[
    ["Countries, nationalities, and languages","A country name starts with a capital letter. Nationalities and languages normally use lowercase. Use olen with a nationality, and memorize puhun suomea as a useful language pattern.","Olen suomalainen. Puhun suomea.","I’m Finnish. I speak Finnish."],
    ["Type 1 verbs and consonant gradation","For puhua, remove the final a and add the person ending. Puhun is I speak, puhut is you speak, and puhuu is he or she speaks. Some stems change k, p, or t, as with nukkua → nukun and lukea → luen.","Minä luen, hän lukee.","I read, he or she reads."],
    ["Negative sentences","Use en, et, ei, emme, ette, or eivät with the matching subject. With a type 1 verb such as puhua, use the form puhu after the negative verb.","En puhu venäjää.","I don’t speak Russian."],
    ["Question words and yes/no questions","Mitä asks what. Mistä asks where from. Add -ko or -kö to the verb to ask a yes/no question. In Finnish, stress usually starts on the first syllable, and a question can end with a falling pitch.","Puhutko suomea?","Do you speak Finnish?"],
    ["Short and long consonants","A double consonant lasts longer. Practice the difference in tili (account) and tilli (dill). Listen for the pause or hold in the middle.","Mitä tämä maksaa?","How much does this cost?"]
  ],
  words:`Suomi|Finland
suomalainen|Finnish person
suomi|the Finnish language
Ruotsi|Sweden
ruotsalainen|Swedish person
ruotsi|the Swedish language
Viro|Estonia
virolainen|Estonian person
Englanti|England
englanti|the English language
Venäjä|Russia
venäjä|the Russian language
puhua|to speak
asua|to live
lukea|to read
nukkua|to sleep
ostaa|to buy
jäätelö|ice cream
pallo|scoop or ball
kuus / kuusi|six, spoken / standard Finnish
yheksän / yhdeksän|nine, spoken / standard Finnish`,
  phrases:`Mistä sinä olet kotoisin?|Where are you from?
Olen kotoisin Virosta.|I’m from Estonia.
Minkämaalainen sinä olet?|What nationality are you?
Mitä kieltä puhut?|What language do you speak?
Puhun vähän suomea.|I speak a little Finnish.
En puhu ruotsia.|I don’t speak Swedish.
Mitä tämä maksaa?|How much does this cost?
Yksi pallo vaniljaa, kiitos.|One scoop of vanilla, please.`,
  topics:[
    ["Countries and languages","Say where you are from.",`Olen kotoisin ___.|I’m from Estonia.|Virosta|Viro|virolainen|Virosta means from Estonia.
Olen ___.|I’m Finnish.|suomalainen|Suomi|suomea|Suomalainen is the nationality.
Puhun ___.|I speak Finnish.|suomea|Suomi|suomalainen|Use puhun suomea for the language.
Mistä sinä olet ___?|Where are you from?|kotoisin|kieltä|jäätelöä|Mistä olet kotoisin is the everyday question.`],
    ["Type 1 verbs","Match the verb to its subject.",`Minä ___ suomea.|I speak Finnish.|puhun|puhut|puhuu|Minä takes the ending -n.
Hän ___ Turussa.|She lives in Turku.|asuu|asun|asut|Hän uses asuu with a long final vowel.
Minä ___ kirjaa.|I’m reading a book.|luen|lukee|lukea|Lukea has a weak stem lue- in luen.
Sinä ___ hyvin.|You sleep well.|nukut|nukkuu|nukun|Nukkua loses one k in the weak form nukut.`],
    ["Questions and negatives","Ask and answer simply.",`Minä ___ puhu ruotsia.|I don’t speak Swedish.|en|et|ei|En matches minä.
He ___ asu täällä.|They don’t live here.|eivät|emme|ei|Eivät matches he.
___ suomea?|Do you speak Finnish?|Puhutko|Puhutkö|Puhua|Puhut contains u, so choose -ko.
___ tämä maksaa?|How much does this cost?|Mitä|Mistä|Kuka|Mitä tämä maksaa is an everyday price question.`],
    ["At the ice cream kiosk","Order and recognize spoken numbers.",`Yksi ___ vaniljaa, kiitos.|One scoop of vanilla, please.|pallo|kieli|maa|Pallo means scoop in this context.
Mitä tämä ___?|How much does this cost?|maksaa|asuu|nukkuu|Maksaa means to cost.
Kuus|Pick the standard written number.|kuusi|kaksi|yhdeksän|Kuus is a common spoken form of kuusi.
tilli|Which word means dill and has a long consonant?|tilli|tili|tiili|Tilli has a long ll. Tili means account and tiili means brick.`]
  ]
});

addChapter({
  number:3,title:"Pedro soittaa Mikolle",description:"Talk about the weather and seasons, then practice signing up for a course.",art:["Sataa!","Aurinko!"],
  notes:[
    ["Genitive -n","The genitive often shows who something belongs to. Add -n to the correct word stem. Some stems change, as in tyttö → tytön.","Tämä on Liisan kirja.","This is Liisa’s book."],
    ["Plural -t","The basic plural usually ends in -t. An adjective describing a plural noun can take the same plural ending. Some stems change before the ending.","Kylmät päivät ovat täällä.","The cold days are here."],
    ["Consonant gradation in type 1 verbs","In verbs such as ottaa, the consonants can become weaker with minä and sinä. Compare minä otan with hän ottaa. Learn both forms together.","Minä otan takin.","I’ll take a jacket."],
    ["Two different vowels","Say both vowel sounds in words such as yö and päivä. The ää in sää is one long sound.","On kylmä yö.","It’s a cold night."],
    ["Seasons and course registration","Use talvella for in winter and keväällä for in spring. For a course signup, practice giving your name, phone number, and email address.","Haluaisin ilmoittautua kurssille.","I’d like to register for the course."]
  ],
  words:`sää|weather
aurinko|sun
pilvi|cloud
sade|rain
pakkanen|freezing weather
tuuli|wind
lämmin|warm
kylmä|cold
kevät|spring
kesä|summer
syksy|autumn
talvi|winter
tammikuu|January
helmikuu|February
maaliskuu|March
huhtikuu|April
toukokuu|May
kesäkuu|June
heinäkuu|July
elokuu|August
syyskuu|September
lokakuu|October
marraskuu|November
joulukuu|December
aamu|morning
päivä|day
ilta|evening
yö|night
puhelinnumero|telephone number
sähköpostiosoite|email address`,
  phrases:`Millainen sää on?|What is the weather like?
On kylmä.|It’s cold.
Aurinko paistaa.|The sun is shining.
Sataa vettä.|It’s raining.
Onko sinulla hetki aikaa?|Do you have a moment?
Voitko auttaa?|Can you help?
Haluaisin ilmoittautua kurssille.|I’d like to register for the course.
Mikä sinun puhelinnumerosi on?|What’s your phone number?`,
  topics:[
    ["Weather and seasons","Talk about the day and the weather.",`Aurinko ___.|The sun is shining.|paistaa|sataa|nukkuu|Paistaa is the verb used when the sun shines.
On ___.|It’s cold.|kylmä|kevät|tuuli|Kylmä means cold.
___ on joulukuu.|It’s December now.|Nyt|Yö|Aamu|Nyt means now, and joulukuu means December.
Talvella|When is it cold?|in winter|in summer|in autumn|Talvella means in winter.`],
    ["Genitive and plural","Practice ownership and more than one.",`Tämä on ___ kirja.|This is Liisa’s book.|Liisan|Liisa|Liisat|Liisan is the genitive with -n.
___ takki|the girl’s coat|tytön|tyttö|tytöt|The genitive of tyttö is tytön with one t.
Yksi päivä, kaksi päivää, kaikki ___.|Complete with the basic plural.|päivät|päivä|päivän|Päivä takes -t in the basic plural.
Kylmät ___|cold mornings|aamut|aamu|aamun|Aamu becomes aamut. Kylmät also has plural -t.`],
    ["Verbs and sounds","Listen for vowel changes and consonants.",`Minä ___ takin.|I’ll take a jacket.|otan|ottaa|otat|Ottaa changes tt to t before the minä ending.
Hän ___ takin.|She’ll take a jacket.|ottaa|otan|otamme|Hän takes the strong form ottaa.
___|Which means night?|yö|sää|päivä|Yö means night and has two different vowel sounds.`],
    ["Course registration","Ask for help and give your details.",`Voitko ___?|Can you help?|auttaa|paistaa|ostaa|Auttaa means to help.
Haluaisin ___ kurssille.|I’d like to register for the course.|ilmoittautua|nukkua|soittaa|Ilmoittautua means to sign up.
Mikä sinun ___ on?|What’s your telephone number?|puhelinnumerosi|sähköpostiosoitteesi|takkisi|Puhelinnumero means telephone number.`]
  ]
});

addChapter({
  number:4,title:"Minä",description:"Describe yourself and your family, talk about things you have, and try a clothing shop conversation.",art:["Minä!","Sopii!"],
  notes:[
    ["Partitive after numbers","After a cardinal number above one, the noun usually takes the singular partitive. Learn the noun and its partitive together, such as veli → veljeä.","Minulla on kaksi veljeä.","I have two brothers."],
    ["Minulla on and minulla ei ole","Use minulla on for I have, sinulla on for you have, and hänellä on for he or she has. In a negative, use ei ole and put the thing you lack in the partitive.","Minulla ei ole siskoa.","I don’t have a sister."],
    ["Verbs that take the partitive","Some verbs are commonly followed by a partitive object. Practice rakastaa, odottaa, and katsoa in example sentences.","Odotan bussia.","I’m waiting for the bus."],
    ["Family, looks, and colors","Use on when describing someone or something. Paita on sininen means the shirt is blue. In sininen paita, the color word comes before the noun.","Hänellä on ruskeat silmät.","She has brown eyes."],
    ["At the clothes shop","Ask about a size or whether you can try something on. Use sopii when the item fits or works for you.","Saanko sovittaa tätä?","May I try this on?"]
  ],
  words:`perhe|family
äiti|mother
isä|father
lapsi|child
veli|brother
sisko|sister
puoliso|spouse
silmät|eyes
hiukset|hair
pitkä|tall or long
lyhyt|short
sininen|blue
punainen|red
vihreä|green
keltainen|yellow
musta|black
valkoinen|white
ruskea|brown
vaate|item of clothing
paita|shirt
housut|trousers
koko|size
sovittaa|to try on
sopia|to fit
odottaa|to wait for`,
  phrases:`Millainen hän on?|What is he or she like?
Minulla on yksi sisko.|I have one sister.
Onko sinulla lapsia?|Do you have children?
Minulla ei ole lapsia.|I don’t have children.
Minkä värinen tämä on?|What color is this?
Saanko sovittaa tätä?|May I try this on?
Onko tätä suurempaa kokoa?|Is there a larger size?
Tämä sopii hyvin.|This fits well.`,
  topics:[
    ["Family and appearance","Describe your family and how people look.",`___|Who is your mother?|äiti|isä|veli|Äiti is mother.
Hänellä on ruskeat ___.|She has brown eyes.|silmät|hiukset|lapsi|Silmät means eyes.
Hän on ___.|He is tall.|pitkä|lyhyt|punainen|Pitkä means tall of a person.`],
    ["Having things","Use minulla on and its negative.",`___ on kaksi veljeä.|I have two brothers.|Minulla|Minä|Minun|The Finnish pattern for I have is minulla on.
___ on yksi sisko.|She has one sister.|Hänellä|Hän|Hänen|Hänellä on means he or she has.
Minulla ___ ole autoa.|I don’t have a car.|ei|en|on|The negative possession pattern is minulla ei ole.
Minulla on kaksi ___.|I have two brothers.|veljeä|veli|veljet|Use the singular partitive veljeä after kaksi.`],
    ["Partitive with verbs","Try common verb and object pairs.",`Odotan ___.|I’m waiting for the bus.|bussia|bussi|bussit|Odottaa commonly takes the partitive.
Rakastan ___.|I love music.|musiikkia|musiikki|musiikin|Rakastaa takes a partitive object.
He katsovat ___.|They’re watching a movie.|elokuvaa|elokuva|elokuvat|Katsoa can take the partitive when the action is ongoing.`],
    ["Clothing shop","Use colors and try on clothes.",`Paita on ___.|The shirt is blue.|sininen|vihreä|keltainen|Sininen means blue.
Saanko ___ tätä?|May I try this on?|sovittaa|odottaa|kuunnella|Sovittaa means to try on clothes.
Tämä ___ hyvin.|This fits well.|sopii|odottaa|asuu|Sopii describes a good fit.`]
  ]
});

addChapter({
  number:5,title:"Meidän tavallinen päivä",description:"Describe a daily routine, tell the time, and make plans with a friend.",art:["Aamu!","Sopii!"],
  notes:[
    ["Verb types 1–5","Learn one example of each type. For minä, compare puhua → puhun, syödä → syön, mennä → menen, haluta → haluan, and tarvita → tarvitsen. The dictionary ending tells you how to build the stem.","Minä syön ja sitten menen töihin.","I eat and then go to work."],
    ["Two verbs together","Conjugate the first verb for the subject and use the dictionary form after verbs such as haluta and voida. For example, haluan syödä means I want to eat.","Haluatko tulla mukaan?","Do you want to come along?"],
    ["Verbs and the partitive","Keep learning common pairings. Odottaa bussia means to wait for the bus, and kuunnella musiikkia means to listen to music.","Kuuntelen musiikkia aamulla.","I listen to music in the morning."],
    ["Clock time","A time with kello can tell when something happens. Puoli kahdeksan is 7:30, halfway toward eight.","Herään kello seitsemän.","I wake up at seven."],
    ["Making plans","Sopiiko asks if something works for someone. Reply Sopii if it works, or suggest a different time.","Sopiiko kello kuusi?","Does six o’clock work?"]
  ],
  words:`herätä|to wake up
nukkua|to sleep
pestä|to wash
syödä|to eat
juoda|to drink
mennä|to go
tulla|to come
käydä|to visit or go regularly
tehdä|to do or make
haluta|to want
voida|can or to be able to
tarvita|to need
opiskella|to study
kuunnella|to listen
aamupala|breakfast
lounas|lunch
päivällinen|dinner
aamulla|in the morning
illalla|in the evening
töissä|at work
töihin|to work
puoli|half`,
  phrases:`Mitä teet aamulla?|What do you do in the morning?
Kello on seitsemän.|It’s seven o’clock.
Nähdään kello kahdeksan.|See you at eight.
Nähdään puoli kahdeksalta.|See you at 7:30.
Haluatko tulla mukaan?|Do you want to come along?
Milloin tavataan?|When shall we meet?
Sopiiko kello kuusi?|Does six o’clock work?
Sopii hyvin.|That works well.`,
  topics:[
    ["Daily routine","Get from breakfast to bedtime.",`Minä ___ kello seitsemän.|I wake up at seven.|herään|syön|juon|Herään comes from herätä, to wake up.
Juon kahvia ___.|I drink coffee in the morning.|aamulla|illalla|yöllä|Aamulla means in the morning.
Hän menee ___.|She goes to work.|töihin|töissä|töistä|Töihin indicates movement toward work.`],
    ["Verb types 1–5","Pick the right stem and ending.",`Minä ___ suomea.|I speak Finnish.|puhun|puhua|puhuu|Puhua is type 1 and minä takes -n.
Minä ___ aamupalaa.|I eat breakfast.|syön|syödä|syö|Syödä is type 2. Its stem is syö-.
Minä ___ kotiin.|I’m going home.|menen|mennä|menee|Mennä is type 3 and uses the stem mene-.
Minä ___ kahvia.|I want coffee.|haluan|haluta|haluaa|Haluta is type 4. The minä form is haluan.
Minä ___ apua.|I need help.|tarvitsen|tarvita|tarvitsee|Tarvita is type 5 and uses tarvitse-.`],
    ["Verb pairs and the partitive","What comes after the first verb?",`Haluan ___.|I want to eat.|syödä|syön|syö|Use syödä after haluan.
Voitko ___ tänään?|Can you come today?|tulla|tulet|tulee|Use the dictionary form tulla after voitko.
Kuuntelen ___.|I’m listening to music.|musiikkia|musiikki|musiikin|Kuunnella commonly uses a partitive object.`],
    ["Time and making plans","Read the clock and arrange to meet.",`Puoli kahdeksan|What time is it?|7:30|8:30|8:15|Finnish counts toward the next hour.
___ kello kuusi?|Does six o’clock work?|Sopiiko|Meneekö|Heräätkö|Sopiiko checks whether a time works.
Milloin ___?|When shall we meet?|tavataan|herätään|syödään|Tavataan means ‘let’s meet’ in this context.`]
  ]
});

addChapter({
  number:6,title:"Pedro ja Hanna etsivät asuntoa",description:"Talk about finding an apartment, describe rooms, and call for help after moving.",art:["Koti!","Missä?"],
  notes:[
    ["Place cases","For an inside location, compare talossa (in the house), talosta (out of the house), and taloon (into the house). For an outside surface or certain places, compare pöydällä, pöydältä, and pöydälle.","Kirja on pöydällä.","The book is on the table."],
    ["Huoneessa on","Place the location first to say that something is there. Huoneessa on pöytä means there is a table in the room.","Keittiössä on jääkaappi.","There’s a fridge in the kitchen."],
    ["Tämä, tuo, and se","Tämä usually points to something near you, tuo points farther away, and se often refers back to something already mentioned.","Tämä asunto on valoisa.","This apartment is bright."],
    ["Commands to one person","In a basic positive singular command, use the appropriate present stem, as in avaa, tule, or odota. Learn them in short phrases.","Avaa ikkuna, ole hyvä.","Please open the window."],
    ["Calling building maintenance","Give your address and describe the problem simply. Ei toimi means it doesn’t work.","Hei, jääkaappi ei toimi.","Hi, the fridge isn’t working."]
  ],
  words:`asunto|apartment or dwelling
koti|home
vuokra|rent
keittiö|kitchen
olohuone|living room
makuuhuone|bedroom
kylpyhuone|bathroom
parveke|balcony
ovi|door
ikkuna|window
jääkaappi|fridge
sohva|sofa
pöytä|table
valoisa|bright
pimeä|dark
tilava|spacious
rauhallinen|quiet
pieni|small
avain|key
huoltoyhtiö|building maintenance company`,
  phrases:`Etsimme asuntoa.|We’re looking for an apartment.
Paljonko vuokra on?|How much is the rent?
Missä avain on?|Where’s the key?
Avain on pöydällä.|The key is on the table.
Keittiössä on iso ikkuna.|There’s a big window in the kitchen.
Avaa ovi.|Open the door.
Vesi ei tule hanasta.|Water isn’t coming from the tap.
Voitteko tulla katsomaan?|Could you come and take a look?`,
  topics:[
    ["Home and furniture","Learn rooms, furniture, and adjectives.",`Tämä asunto on ___.|This apartment is bright.|valoisa|pimeä|kylmä|Valoisa means bright.
___ on sänky.|There’s a bed in the bedroom.|Makuuhuoneessa|Keittiössä|Parvekkeella|Makuuhuone means bedroom.
Paljonko ___ on?|How much is the rent?|vuokra|ikkuna|avain|Vuokra means rent.`],
    ["Place cases","Say in, from, or into a place.",`Olen ___.|I’m in the house.|talossa|talosta|taloon|Talossa is a location inside the house.
Tulen ___.|I’m coming out of the house.|talosta|talossa|taloon|Talosta describes movement from inside.
Menen ___.|I’m going into the house.|taloon|talossa|talosta|Taloon describes movement into the house.
Laita kirja ___.|Put the book onto the table.|pöydälle|pöydällä|pöydältä|Pöydälle means onto the table.`],
    ["Descriptions and pointing","Say what is in the room and which thing.",`Huoneessa ___ sohva.|There’s a sofa in the room.|on|ovat|olen|The pattern is location + on + thing.
___ asunto tässä on pieni.|This apartment here is small.|Tämä|Tuo|Ne|Tämä points to something near.
___ talo tuolla on vanha.|That house over there is old.|Tuo|Tämä|Nämä|Tuo points farther away.`],
    ["Commands and maintenance","Give an instruction and describe a problem.",`___ ovi, ole hyvä.|Open the door, please.|Avaa|Avata|Avaat|Avaa is the command to one person.
___ hetki.|Wait a moment.|Odota|Odotan|Odottaa|Odota is the command form.
Jääkaappi ei ___.|The fridge doesn’t work.|toimi|toimii|toimia|After ei, use toimi.`]
  ]
});

addChapter({
  number:7,title:"Kylässä",description:"Visit someone, get around town, and talk about where you were or went.",art:["Täällä!","Hei!"],
  notes:[
    ["Noun stems ending in e, nen, and i","Learn the stem with the word. Huone gives huoneessa, nainen gives naisella, and hotelli gives hotellissa. Some older i-words change to e, as in järvi → järvellä.","Tapaan ystävän hotellissa.","I’m meeting a friend at the hotel."],
    ["Consonant gradation in nouns","Consonants can change as endings are added. Compare kauppa and kaupassa, or katu and kadulla. Practice the whole word with its ending.","Käyn kaupassa.","I’m going to the store."],
    ["Pointing to places and things","Compare tämä → tässä → tästä, tuo → tuossa → tuosta, and se → siinä → siitä. For broader locations use täällä (here), tuolla (over there), and siellä (there).","Tuolla on rautatieasema.","The train station is over there."],
    ["Opinions with on hauskaa","Use on + an adjective such as hauskaa + a dictionary-form verb to describe an activity.","On hauskaa matkustaa junalla.","It’s fun to travel by train."],
    ["Common past tense forms","Practice olin (I was), tulin (I came), menin (I went), and minulla oli (I had). In the third person, compare oli, tuli, and meni.","Eilen menin museoon.","Yesterday I went to the museum."]
  ],
  words:`kaupunki|city
katu|street
keskusta|city center
kauppa|shop
ravintola|restaurant
museo|museum
rautatieasema|railway station
asema|station
hotelli|hotel
huone|room
huonevaraus|room reservation
avainkortti|key card
juna|train
bussi|bus
raitiovaunu|tram
metro|subway
polkupyörä|bicycle
matkustaa|to travel
täällä|here
tuolla|over there
siellä|there`,
  phrases:`Miten pääsen keskustaan?|How do I get to the city center?
Menen junalla.|I’m going by train.
Olimme museossa.|We were at the museum.
On hauskaa olla täällä.|It’s fun to be here.
Minulla on huonevaraus.|I have a room reservation.
Varaus on nimellä Lehto.|The reservation is under the name Lehto.
Onko aamupala mukana?|Is breakfast included?
Mihin aikaan aamupala on?|What time is breakfast?`,
  topics:[
    ["City and transport","Find places and choose how to get there.",`Menen ___.|I’m going by train.|junalla|junassa|junasta|Junalla means by train.
Tuolla on ___.|The train station is over there.|rautatieasema|polkupyörä|hotellihuone|Rautatieasema is a train station.
Miten pääsen ___?|How do I get to the city center?|keskustaan|keskustassa|keskustasta|Keskustaan describes movement toward the city center.`],
    ["Noun stems","Use e, nen, and i words with endings.",`Olen ___.|I’m in the room.|huoneessa|huonessa|huonesta|Use huonee- before -ssa.
Tuolla ___ on laukku.|That woman over there has a bag.|naisella|nainenlla|naisenlla|Nainen uses naise- before -lla.
Olemme ___.|We’re at the hotel.|hotellissa|hotellista|hotelleessa|Hotelli keeps i before -ssa.
Käyn ___.|I’m going to the shop.|kaupassa|kauppassa|kaupaan|Kauppa changes pp to p in kaupassa.`],
    ["Here, there, and the past","Point to places and talk about yesterday.",`___ on asema.|The station is over there.|Tuolla|Tässä|Tänne|Tuolla points to a place farther away.
Minä ___ eilen museoon.|I went to the museum yesterday.|menin|menen|meni|Menin is the minä past form.
Minulla ___ avain.|I had a key.|oli|on|olen|Minulla oli means I had something.
On hauskaa ___ junalla.|It’s fun to travel by train.|matkustaa|matkustan|matkusti|Use the dictionary form after on hauskaa.`],
    ["Hotel check-in","Give a name and ask about breakfast.",`Minulla on ___.|I have a room reservation.|huonevaraus|rautatieasema|museo|Huonevaraus means room reservation.
Varaus on ___ Lehto.|The reservation is under the name Lehto.|nimellä|nimeltä|nimeen|Nimellä means under the name in this context.
Onko ___ mukana?|Is breakfast included?|aamupala|avainkortti|ilta|Aamupala means breakfast.`]
  ]
});

addChapter({
  number:8,title:"Onnea uuteen kotiin!",description:"Talk about food and celebrations, say dates, and help someone find their way.",art:["Onnea!","Kippis!"],
  notes:[
    ["Partitive for substances","Use the partitive when talking about an unspecified amount of a substance such as coffee, water, or milk. Practice kahvia, vettä, and maitoa as whole forms.","Haluaisin vettä, kiitos.","I’d like some water, please."],
    ["Ordinal numbers","Ordinals give order. Start with ensimmäinen, toinen, kolmas, and neljäs. The written form has a dot after the number, as in 3.","Kurssi alkaa kolmas päivä.","The course starts on the third."],
    ["Dates","Finnish dates put the day before the month. For example, 6.12. is the sixth of December. When answering milloin, the day can be expressed with an ending such as -na.","Juhlat ovat kuudentena joulukuuta.","The celebration is on the sixth of December."],
    ["Postpositions","A postposition follows the word it describes. Often the preceding word takes the genitive. Compare talon edessä (in front of the house) and talon takana (behind the house).","Pysäkki on koulun vieressä.","The stop is next to the school."],
    ["Celebrations and directions","Use Onnea! to congratulate someone. Give directions with short commands such as mene suoraan and käänny oikealle.","Mene suoraan ja käänny vasemmalle.","Go straight and turn left."]
  ],
  words:`ruoka|food
juoma|drink
vesi|water
maito|milk
kahvi|coffee
tee|tea
mehu|juice
leipä|bread
juusto|cheese
riisi|rice
salaatti|salad
kakku|cake
makea|sweet
suolainen|salty or savory
juhlat|party or celebration
syntymäpäivä|birthday
tuparit|housewarming party, informal
lahja|gift
ensimmäinen|first
toinen|second
kolmas|third
neljäs|fourth
edessä|in front of
takana|behind
vieressä|next to
oikealle|to the right
vasemmalle|to the left`,
  phrases:`Onnea uuteen kotiin!|Congratulations on your new home!
Hyvää syntymäpäivää!|Happy birthday!
Mitä haluaisit juoda?|What would you like to drink?
Ottaisin teetä, kiitos.|I’ll have some tea, please.
Haluatko lisää kakkua?|Would you like more cake?
Minä en löydä perille.|I can’t find my way there.
Mene suoraan.|Go straight.
Käänny oikealle.|Turn right.`,
  topics:[
    ["Food and drink","Ask for some food or drink.",`Haluaisin ___, kiitos.|I’d like some coffee, please.|kahvia|kahvi|kahvin|Use the partitive kahvia for some coffee.
Lasissa on ___.|There is water in the glass.|vettä|vesi|veden|Vettä is the partitive of vesi.
Otatko lisää ___?|Would you like more cake?|kakkua|kakku|kakun|Kakkua means some cake.
Juusto on ___.|The cheese is salty.|suolainen|makea|keltainen|Suolainen means salty or savory.`],
    ["Dates and ordinal numbers","Read dates and order events.",`3.|Choose the Finnish ordinal for third.|kolmas|kolme|neljäs|Kolmas means third. Kolme means three.
2.|Choose the Finnish ordinal for second.|toinen|kaksi|ensimmäinen|Toinen means second.
6.12.|Which date is this?|December 6|June 12|December 12|Finnish dates put the day first.
Juhlat ovat kuudentena ___.|The party is on the sixth of December.|joulukuuta|joulukuu|joulukuussa|Use the partitive month after the date.`],
    ["Postpositions","Describe where something is.",`Auto on talon ___.|The car is behind the house.|takana|edessä|vieressä|Takana means behind.
Pysäkki on ___ vieressä.|The stop is next to the school.|koulun|koulu|koulussa|Vieressä comes after the genitive koulun.
Odotan oven ___.|I’ll wait in front of the door.|edessä|takana|päällä|Edessä means in front of.`],
    ["Celebrations and directions","Congratulate someone and help them find you.",`Onnea uuteen ___!|Congratulations on your new home!|kotiin|koti|kotona|Uuteen kotiin is the phrase for a new home here.
Mene ___.|Go straight.|suoraan|oikealle|vasemmalle|Suoraan means straight ahead.
Käänny ___.|Turn left.|vasemmalle|oikealle|suoraan|Vasemmalle is toward the left.`]
  ]
});

addChapter({
  number:9,title:"Ensimmäinen työpäivä",description:"Meet coworkers, talk about work, and order lunch with confidence.",art:["Töihin!","Kiitos!"],
  notes:[
    ["The object of a verb","The object answers what or whom the action affects. A completed action can take a total object, as with kirjeen in kirjoitan kirjeen. Use the partitive for a negative sentence, an ongoing action, or an unspecified amount.","Kirjoitan kirjettä.","I’m writing a letter."],
    ["Word types us, ys, os, ös, es","Some words in this group have a t in the stem, as in vastaus → vastauksen. Others have a different pattern, as in rakkaus → rakkauden. Learn the base word and its genitive together.","Luen vastauksen.","I’ll read the answer."],
    ["Kenelle and keneltä","Kenelle means to whom, and keneltä means from whom. Learn the pair minulle / minulta alongside them.","Sain viestin Annalta.","I got a message from Anna."],
    ["Consonant gradation in verb types 3 and 4","With these verbs, the conjugated stem may have a stronger consonant than the dictionary form. Compare ajatella → ajattelen and tavata → tapaan.","Tapaan uuden työkaverin.","I’ll meet a new coworker."],
    ["Personal pronoun forms","Learn forms by meaning. Minä can become minun (my), minua (me, partitive), minut (me, total object), or minulle (to me). Compare hän, hänen, häntä, hänet, and hänelle.","Opettaja auttaa minua.","The teacher helps me."]
  ],
  words:`työ|work
työpaikka|workplace
työpäivä|workday
työkaveri|coworker
esihenkilö|supervisor
työntekijä|employee
ammatti|occupation
lääkäri|doctor
sairaanhoitaja|nurse
opettaja|teacher
myyjä|salesperson
kokki|cook
rakentaja|builder
toimisto|office
kokous|meeting
vastaus|answer or reply
kysymys|question
viesti|message
lounas|lunch
ruokalista|menu
annos|portion or dish
lasku|bill
tilata|to order
tavata|to meet
ajatella|to think`,
  phrases:`Mikä sinun ammattisi on?|What’s your occupation?
Olen myyjä.|I’m a salesperson.
Missä olet töissä?|Where do you work?
Kenelle lähetän viestin?|Who should I send the message to?
Keneltä sait viestin?|Who sent you the message?
Mennäänkö lounaalle?|Shall we go to lunch?
Ottaisin päivän keiton.|I’ll have the soup of the day.
Saisinko laskun, kiitos?|Could I have the bill, please?`,
  topics:[
    ["Work and occupations","Describe what you do at work.",`Olen ___.|I’m a nurse.|sairaanhoitaja|lääkäri|opettaja|Sairaanhoitaja means nurse.
___ on kello kaksi.|The meeting is at two.|Kokous|Ammatti|Työkaveri|Kokous means meeting.
Mikä sinun ___ on?|What’s your occupation?|ammattisi|työpäiväsi|viestisi|Ammatti means occupation.`],
    ["Objects and noun stems","Choose an object form that fits the action.",`Luen ___ loppuun.|I’ll read the answer to the end.|vastauksen|vastausta|vastaus|A total object fits the completed action. Vastaus has the stem vastaukse-.
En lue ___.|I won’t read the answer.|vastausta|vastauksen|vastaus|The negative takes the partitive.
Kirjoitan ___.|I’m in the middle of writing a letter.|kirjettä|kirjeen|kirje|The partitive can describe an action in progress.
Lähetän ___.|I’ll send the question.|kysymyksen|kysymys|kysymysen|The stem of kysymys is kysymykse-.`],
    ["People and verb forms","Say to whom, from whom, and whom you meet.",`___ lähetän viestin?|Who should I send the message to?|Kenelle|Keneltä|Kuka|The -lle ending indicates a recipient.
Sain viestin ___.|I got a message from Anna.|Annalta|Annalle|Annalla|Annalta means from Anna.
Opettaja auttaa ___.|The teacher helps me.|minua|minulle|minun|Auttaa takes a partitive object, here minua.
Minä ___ työkaverin.|I’ll meet a coworker.|tapaan|tavaan|tapaa|Tavata strengthens v to p in tapaan.
Minä ___ asiaa.|I’m thinking about it.|ajattelen|ajatelen|ajattelee|Ajatella strengthens t to tt in ajattelen.`],
    ["At lunch","Invite someone, order, and ask for the bill.",`Mennäänkö ___?|Shall we go to lunch?|lounaalle|lounaalla|lounaalta|Lounaalle means to lunch.
Ottaisin päivän ___.|I’ll have the soup of the day.|keiton|leivän|laskun|Keitto means soup. Here the total object is keiton.
Saisinko ___, kiitos?|Could I have the bill, please?|laskun|kokouksen|viestin|Lasku means the bill. Laskun is the form in this request.`]
  ]
});
