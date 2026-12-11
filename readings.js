// Chapter readings transcribed from the supplied second-edition PDF.
// Section labels, English explanations, and reading checks are study aids.
const readings = {};

function addReading(chapterNumber,title,pages,sections) {
  (readings[chapterNumber] ??= []).push({
    title,pages,
    sections:sections.map(([heading,body,hints,question,answer],index)=>({
      id:`reading-${pages.split("–")[0]}-${index+1}`,
      heading,
      paragraphs:body.trim().split("\n").map(line=>{
        const [first,second] = line.trim().split("|");
        return second ? {speaker:first,text:second} : {text:first};
      }),
      hints:hints.trim().split("\n").map(line=>line.trim().split("|")),
      question,answer
    }))
  });
}

addReading(1,"Hei ja tervetuloa!","11",[
  ["Kurssin alussa",`Alex|Anteeksi, onko täällä suomen kurssi?
Olga|Joo, on. Tämä on Suomi 1.
Alex|Hyvä. Onko tämä paikka vapaa?
Olga|On.
Alex|Kiva. Hei, minä olen Alex. Kuka sinä olet?
Olga|Minä olen Olga. Hauska tutustua!
Alex|Kiitos samoin!`,`onko täällä|is there here? The question ending -ko turns on into a yes/no question.
paikka vapaa|a free seat
kuka sinä olet?|who are you? Olet goes with sinä.
kiitos samoin|thanks, you too`,"Onko paikka vapaa?","On. The seat is free."],
  ["Tutustutaan Pedroon",`Pedro|Moi Olga! Mitä kuuluu?
Olga|Terve Pedro! Kiitos, minulle kuuluu hyvää. Entä sinulle?
Pedro|Ihan hyvää, kiitos.
Olga|Alex, tässä on Pedro.
Alex|Hei Pedro. Minun nimi on Alex. Hauska tutustua!
Pedro|Hauska tutustua!`,`mitä kuuluu?|how are you?
entä sinulle?|and you?
tässä on Pedro|this is Pedro. Tässä is natural when introducing someone.
hauska tutustua|nice to meet you`,"Mitä Pedrolle kuuluu?","Ihan hyvää. Pedro is doing well."],
  ["Opettaja ja kurssipäivät",`Opettaja|Hei ja tervetuloa suomen kurssille! Tämä kurssi on Suomi 1 ja minä olen opettaja. Minun nimi on Päivi Koskela.
Alex|Anteeksi, miten se kirjoitetaan?
Opettaja|Minun etunimi kirjoitetaan P - Ä - I - V - I ja sukunimi K - O - S - K - E - L - A.
Alex|Okei, kiitos.
Opettaja|Kurssipäivät ovat maanantai, keskiviikko ja torstai. Kurssi on kello 18–20.`,`tervetuloa kurssille|welcome to the course
miten se kirjoitetaan?|how is it spelled?
etunimi / sukunimi|first name / surname
kurssipäivät ovat|the class days are. A plural subject takes ovat.`,"Mitkä ovat kurssipäivät?","Maanantai, keskiviikko ja torstai. Monday, Wednesday, and Thursday."]
]);

addReading(2,"Minkämaalainen sinä olet?","29",[
  ["Kurssin jälkeen",`Kurssi loppuu kello 20. Muut opiskelijat menevät kotiin, mutta Alex, Olga ja Pedro menevät kioskille. Alex ja Pedro ostavat jäätelöä. Jäätelö maksaa 3 euroa. Olga ei osta jäätelöä, koska hän säästää rahaa. Sitten he istuvat puistossa ja puhuvat ja nauravat.`,`loppuu|ends
menevät kioskille|go to the kiosk. -lle expresses movement to a place here.
ei osta|doesn’t buy. After ei, use osta.
koska|because`,"Kuka ei osta jäätelöä?","Olga ei osta jäätelöä. She is saving money."],
  ["Maat ja kielet",`Olga|Pedro, minkämaalainen sinä olet?
Pedro|Minä olen brasilialainen. Entä sinä?
Olga|Minä olen venäläinen. Entä Alex, mistä sinä olet kotoisin?
Alex|Minä olen kotoisin Johannesburgista, Etelä-Afrikasta.
Olga|Ai jaa, mitä kieltä sinä puhut?
Alex|Minun äidinkieli on englanti, mutta puhun myös vähän espanjaa. Pedro, onko sinun äidinkieli espanja?
Pedro|Ei, minä en puhu espanjaa. Brasiliassa me puhumme portugalia.
Alex|Ai niin, totta!`,`minkämaalainen|what nationality
mistä olet kotoisin?|where are you from? The answer can use -sta or -stä.
äidinkieli|first language
en puhu|I don’t speak`,"Mitä kieltä Pedro puhuu?","Hän puhuu portugalia. He speaks Portuguese."],
  ["Matka kotiin",`Sitten Alex ajaa autolla kotiin. Pedro ja Olga menevät bussipysäkille.
Pedro|Missä sinä asut?
Olga|Asun Puistolassa. Se on Pohjois-Helsingissä. Menen kotiin bussilla 75.
Pedro|Minä en asu Helsingissä vaan Espoossa. Menen kotiin ensin bussilla ja sitten metrolla.
Olga|Hei, nyt minun bussi tulee! Moi moi, nähdään huomenna!
Pedro|Nähdään, moikka!`,`bussipysäkille|to the bus stop
en asu … vaan|I live in a different place than the first place named.
ensin … sitten|first … then
bussilla / metrolla|by bus / by metro`,"Missä Pedro asuu?","Espoossa. Pedro lives in Espoo."]
]);

addReading(3,"Pedro soittaa Mikolle","57",[
  ["Videopuhelu ja sää",`Mikko on Pedron hyvä ystävä. Mikko on suomalainen, mutta hän asuu nyt São Paolossa, Brasiliassa. Tänään Pedro soittaa Mikolle videopuhelun.
Pedro|Moi Mikko! Oletko jo töissä?
Mikko|No moi! En vielä. Kello on täällä vasta puoli kahdeksan.
Pedro|Ai niin, totta. No, mitä kuuluu?
Mikko|Ihan hyvää, mutta sää on nyt huono. Tänäänkin sataa kaatamalla ja on tuulista.
Pedro|Aijaa! Täällä aurinko paistaa ja on tosi lämmin, +25 astetta. Yöllä on niin valoisaa, että on vaikea nukkua.
Mikko|Heh heh, Suomen valoisat kesäyöt! Nauti nyt, marraskuussa on sitten pimeää.
Pedro|No joo, niin kuulemma!`,`Pedron hyvä ystävä|Pedro’s good friend. -n shows whose friend.
puoli kahdeksan|7:30, halfway to eight
sataa kaatamalla|it’s pouring rain
yöllä|at night`,"Missä sataa kaatamalla?","Mikon luona Brasiliassa. It’s pouring where Mikko is in Brazil."],
  ["Työ ja suomen kurssi",`Mikko|Mitä muuta kuuluu? Onko sinulla jo työpaikka?
Pedro|Ei vielä. Minä etsin töitä, mutta se ei ole helppoa. Olen nyt suomen kurssilla.
Mikko|Hieno juttu! Millainen kurssi on?
Pedro|Se on tosi hyvä! Opettaja on mukava ja minun ystävät Olga ja Alex ovat samalla kurssilla. Kurssi on maanantaisin, keskiviikkoisin ja torstaisin.
Mikko|Kolme kertaa viikossa! Ohhoh! Kohta sinä puhut suomea yhtä hyvin kuin minä!
Pedro|Heh heh. Niin varmaan.`,`ei vielä|not yet
etsin töitä|I’m looking for work
maanantaisin|on Mondays, as a recurring schedule
yhtä hyvin kuin|as well as`,"Kuinka monta kertaa viikossa kurssi on?","Kolme kertaa viikossa. Three times a week."],
  ["Uusi koti",`Mikko|Asutteko te vielä Hannan opiskelija-asunnossa Espoossa?
Pedro|Joo, mutta me muutamme syyskuussa. Meidän uusi koti on Helsingissä.
Mikko|Kuulostaa hyvältä! Mutta hei, nyt minun täytyy lähteä töihin. Terveisiä Hannalle!
Pedro|Kiitos, minä kerron! Moikka!
Mikko|Moi moi!`,`muutamme|we’re moving
syyskuussa|in September
minun täytyy lähteä|I have to leave
terveisiä Hannalle|say hello to Hanna. -lle points to the recipient.`,"Milloin Pedro ja Hanna muuttavat?","Syyskuussa. They’re moving in September."]
]);

addReading(4,"Minä","87–88",[
  ["Olga",`Minä olen Olga. Minä olen naimisissa Veijon kanssa. Veijo on suomalainen. Minä rakastan häntä. Meillä on yksi lapsi. Hän on söpö 4-vuotias tyttö ja hänen nimi on Julia.
Me asumme Helsingissä, mutta Veijo on töissä Espoossa. Hän on bussikuski.
Minulla ei ole töitä Suomessa vielä, mutta minä etsin työpaikkaa. Nyt olen opiskelija. Olen samalla suomen kurssilla Pedron ja Alexin kanssa.`,`naimisissa Veijon kanssa|married to Veijo. Kanssa follows the genitive Veijon.
rakastan häntä|I love him. Rakastaa takes the partitive.
meillä on|we have
minulla ei ole töitä|I don’t have a job`,"Mikä on Olgan lapsen nimi?","Julia."],
  ["Alex",`Minun nimi on Alex ja olen 31 vuotta vanha. Olen pitkä ja hoikka ja pidän urheilusta. Olen rauhallinen ja ehkä myös vähän ujo. Minä olen eronnut ja nyt olen sinkku.
Minulla ei ole perhettä Suomessa, mutta Etelä-Afrikassa minulla on iso suku: kaksi pikkusiskoa, isoveli, neljä tätiä, kolme setää ja 18 serkkua.
Olen nyt helsinkiläinen. Minulla on kiva asunto Itä-Helsingissä. Asunnossa on kaksi huonetta ja keittiö. Minä pidän minun asunnosta, koska se on valoisa ja viihtyisä. Talossa on neljä kerrosta.`,`pidän urheilusta|I like sports. Pitää has -sta or -stä in this meaning.
iso suku|a big extended family
kaksi pikkusiskoa|two younger sisters. Use the singular partitive after kaksi.
valoisa ja viihtyisä|bright and cozy`,"Montako huonetta Alexin asunnossa on keittiön lisäksi?","Kaksi. There are two rooms plus a kitchen."],
  ["Pedro",`Minun nimi on Pedro. Olen puhelias ja iloinen brasilialainen. Minulla on musta kihara tukka ja tummat silmät. Olen 178 cm pitkä.
Minun tyttöystävä Hanna on suomalainen. Hän on opiskelija, mutta hän on myös töissä kaupassa. Meillä ei ole autoa. Ajamme paljon pyörällä.
Minulla on myös suomalainen ystävä Mikko, mutta hän ei asu nyt Suomessa. Hän on töissä Brasiliassa.`,`puhelias ja iloinen|talkative and cheerful
kihara tukka|curly hair
meillä ei ole autoa|we don’t have a car
pyörällä|by bicycle`,"Miten Pedro ja Hanna liikkuvat usein?","Pyörällä. They often ride bicycles."]
]);

addReading(5,"Meidän tavallinen päivä","115–116",[
  ["Aamu kotona",`Minä olen Lauri Mäkelä. Olen suomalainen mies ja isä. Minulla on vaimo ja kaksi lasta.
Minä herään kello 6, kun herätyskello soi. Käyn ensin suihkussa ja puen sitten päälle.
Sen jälkeen teen keittiössä aamupalaa ja luen lehteä. Kun Tuula ja lapset heräävät, syömme yhdessä aamupalaa. Lapset syövät yleensä muroja ja minä syön leipää. Tuula ei syö aamulla mitään. Hän juo vain kahvia.`,`herätyskello soi|the alarm clock rings
käyn suihkussa|I take a shower
puen päälle|I get dressed
sen jälkeen|after that
ei syö mitään|doesn’t eat anything`,"Mitä Tuula juo aamulla?","Vain kahvia. She only drinks coffee."],
  ["Töihin, päiväkotiin ja kouluun",`Lähden töihin kello 7.15. Olen töissä lounasravintolassa. Olen kokki. Töissä teen ruokaa kolmen työkaverin kanssa.
Aamulla Tuula kävelee Emman kanssa päiväkotiin. Sitten hän ajaa bussilla töihin. Hän on töissä apteekissa.
Kalle menee kouluun pyörällä. Tänään koulu loppuu kahdelta. Koulun jälkeen Kalle pelaa kaverin kanssa jalkapalloa.`,`töihin / töissä|to work / at work
kolmen työkaverin kanssa|with three coworkers
päiväkotiin|to daycare
kahdelta|at two o’clock
koulun jälkeen|after school`,"Missä Lauri on töissä?","Lounasravintolassa. He works at a lunch restaurant."],
  ["Iltapäivä ja ilta",`Iltaisin teemme usein jotain yhdessä. Tänään minä ja Kalle menemme uimahalliin. Uimme kaksi tuntia.
Emma ja Tuula eivät tule uimahalliin. He menevät kenkäkauppaan, koska Emma tarvitsee kesäkengät. Hän valitsee pinkit sandaalit.
Kotona Tuula tekee ruokaa. Ruoan jälkeen lapset haluavat katsoa televisiota.
Minä olen jo väsynyt, mutta lapset eivät ole. Tuula ja lapset lukevat kirjaa. Yhdeksältä lapset pesevät hampaat. Sitten sanomme ”hyvää yötä” ja lapset menevät nukkumaan.`,`iltaisin|in the evenings, as a habit
uimahalliin|to the indoor swimming pool
tarvitsee|needs, from tarvita
haluavat katsoa|want to watch. Katsoa stays in the dictionary form.
pesevät hampaat|brush their teeth`,"Mitä Emma ostaa kenkäkaupasta?","Pinkit sandaalit. She chooses pink sandals."]
]);

addReading(6,"Pedro ja Hanna etsivät asuntoa","147",[
  ["Asuntoilmoitus",`VUOKRALLE ANNETAAN
45 m². 2 h + k + p. Puistotie 20, Helsinki. Vuokra 870 e/kk + vesimaksu 14 e/hlö/kk.
Hyväkuntoinen valoisa kaksio kerrostalossa Lehtelässä. Rauhallinen sijainti Puistotiellä viihtyisällä alueella. 3. kerros, ei hissiä. Asunnossa on pieni parveke. Isossa keittiössä on tilaa ruokapöydälle. Sauna ja pesutupa ovat kellarissa. Parkkipaikat etupihalla. Vapaa 1.9. Vuokratakuu 2 kk vuokra. Yhteydenotot sähköpostitse.`,`vuokralle annetaan|for rent
2 h + k + p|two rooms, a kitchen, and a balcony
e/hlö/kk|euros per person per month
ei hissiä|no elevator
vuokratakuu|rental deposit`,"Milloin asunto on vapaa?","1.9. It’s available on September 1."],
  ["Mennäänkö katsomaan?",`Pedro|Hanna, katso, tämä näyttää hyvältä!
Hanna|Onko se kaksio?
Pedro|Joo, on. 45 neliötä.
Hanna|Missä päin se on?
Pedro|Öö, odota, minä katson… Tämä on Lehtelässä, Puistotiellä. Eikö se ole ihan kiva alue?
Hanna|Joo, on! Lehtelästä menee juna keskustaan. Paljonko sen vuokra on?
Pedro|870 euroa plus vesimaksut.
Hanna|Ohhoh, hirveän kallis!
Pedro|Niin on, mutta mennäänkö silti katsomaan?
Hanna|Mennään vaan. Milloin siellä on näyttö?
Pedro|En minä tiedä. Tässä on vain sähköpostiosoite.
Hanna|Okei, no täytyy sitten kirjoittaa ja kysyä.`,`näyttää hyvältä|looks good
kaksio|a two-room apartment
missä päin?|in what area?
silti|still, despite that
näyttö|a viewing`,"Paljonko vuokra on ilman vesimaksuja?","870 euroa kuukaudessa. €870 per month."]
]);

addReading(6,"Muutto","148",[
  ["Uusi naapuri",`On iltapäivä. Mäkelät istuvat keittiössä ja syövät lounasta. Kalle katsoo ulos ikkunasta. Pihalle ajaa iso pakettiauto. Mies nostaa autosta monta ruskeaa laatikkoa kadulle. Nainen kantaa laatikot kadulta sisään taloon. Emma ja Kalle menevät ulos. He haluavat nähdä, mitä pihalla tapahtuu.
Kalle|Hei, kuka sinä olet?
Pedro|Hei, minä olen Pedro. Muutan tänään asuntoon numero 5.
Kalle|Minä olen Kalle ja tässä on Emma. Me asumme numerossa 6. Sinä olet meidän uusi naapuri.
Pedro|Hauska tavata!`,`pakettiauto|a van
autosta|out of the vehicle
kadulle / kadulta|onto the street / from the street
muutan asuntoon|I’m moving into the apartment`,"Mihin asuntoon Pedro muuttaa?","Asuntoon numero 5. Apartment number 5."],
  ["Kannetaan tavaroita",`Emma|Tarvitsetko apua?
Pedro|Joo, kiitos.
Emma|Mitä minä voin tehdä?
Pedro|Vie vaikka tämä lamppu pöydälle olohuoneeseen.
Kalle|Entä minä?
Pedro|No, ota tuo pieni laatikko ja vie se keittiöön. Minä kannan nämä tuolit. Käyn ensin kellarissa ja tulen sitten.
Emma|Okei. Me menemme jo ylös. Onko ovi auki?
Pedro|Ei, mutta minun tyttöystävä Hanna on kotona.`,`tarvitsetko apua?|do you need help?
vie / ota|take something somewhere / take it. These are commands to one person.
pöydälle olohuoneeseen|onto the table in the living room
ovi auki|the door is open`,"Minne Kalle vie laatikon?","Keittiöön. Into the kitchen."]
]);

addReading(7,"Kylässä","185",[
  ["Tampereelle",`Viikonloppuna Pedro ja Hanna lähtevät Tampereelle. Ensin he käyvät kylässä Hannan Kyllikki-tädillä.
Kyllikki|Hei, kiva nähdä pitkästä aikaa!
Hanna|Niin sinuakin!
Pedro|Tässä kassissa on sinulle pieni tuliainen. Ole hyvä!
Kyllikki|Oi, kiitos paljon! Otatteko kahvia? Minulla on tuoretta pullaakin.
Pedro|Joo, kiitos mielellämme.
Kyllikki|Tulkaa pöytään! Miten matka meni? Tulitteko autolla vai junalla?
Hanna|Junalla. Meillä oli mukava matka, vaikka juna oli melkein puoli tuntia myöhässä.`,`käyvät kylässä|pay a visit
pitkästä aikaa|after a long time
tuliainen|a small gift you bring when visiting
miten matka meni?|how did the trip go? Meni is the past form of menee.
myöhässä|late`,"Miten he matkustivat Tampereelle?","Junalla. By train."],
  ["Suunnitelmia kaupungissa",`Kyllikki|No mitä te aiotte tehdä täällä?
Pedro|Hanna haluaa näyttää minulle kaikki tärkeät paikat, koska olen täällä ensimmäistä kertaa.
Hanna|Joo, käymme ainakin Tammerkoskella ja museokeskus Vapriikissa. Syömme lounasta kauppahallissa ja sen jälkeen käymme Pyynikin näkötornissa.
Kyllikki|Hyvä idea. Sieltä on upeat näköalat ja sen kahvilassa on herkulliset munkit.
Hanna|Niin onkin! Ja jos jaksamme, käymme ehkä myös Muumimuseossa tai Särkänniemen huvipuistossa.
Pedro|Ja minä haluan maistaa mustaamakkaraa. Minun kaveri Alex sanoi, että se on tamperelainen erikoisuus.
Kyllikki|Joo, niin onkin. Me syömme sitä yleensä puolukkahillon kanssa. Missä muuten yövytte täällä?`,`aiotte tehdä|you plan to do
ensimmäistä kertaa|for the first time
upeat näköalat|magnificent views
puolukkahillon kanssa|with lingonberry jam`,"Mitä Pedro haluaa maistaa?","Mustaa makkaraa. Tampere-style black sausage."],
  ["Hotelli ja mökki",`Hanna|Meillä on huone hotelli Pirkassa. Siellä oli hyvä viikonlopputarjous.
Kyllikki|Aijaa, sehän on kiva!
Hanna|Joo, ja huomenna näemme minun tamperelaiset ystävät Paulan ja Ilkan. Heillä on mökki pienessä saaressa Näsijärvellä. Menemme sinne heidän uudella veneellä.
Pedro|On tosi kivaa lähteä mökille. Minä tykkään saunoa ja uida järvessä.
Hanna|Niin ja vaikka tapaamme vain pari kertaa vuodessa, meillä on aina tosi hauskaa yhdessä.
Kyllikki|No varmasti!`,`viikonlopputarjous|weekend deal
mökki pienessä saaressa|a cottage on a small island
sinne|there, with movement toward a place
uudella veneellä|by their new boat
pari kertaa vuodessa|a couple of times a year`,"Miten he menevät mökille?","Paulan ja Ilkan uudella veneellä. On Paula and Ilkka’s new boat."]
]);

addReading(8,"Onnea uuteen kotiin!","221–222",[
  ["Ennen juhlia",`Tänään on lauantai 3. syyskuuta. Illalla on Hannan ja Pedron tupaantuliaiset heidän uudessa kodissa.
Hanna|Pedro, voitko sinä käydä kaupassa? Minä imuroin ja pesen lattiat sillä aikaa.
Pedro|Okei. Kirjoitan ensin ostoslistan. Tehdäänkö pastasalaattia ja lihapullia?
Hanna|Joo, tehdään vaan. Ja voitko sinä leipoa sitä teidän äidin ihanaa sitruunakakkua? Se on niin hyvää!
Pedro|Voin tietysti.
Hanna|Hyvä! Osta myös jotain hyvää leipää.
Pedro|Joo. Ja juotavaa tietysti.`,`tupaantuliaiset|a housewarming party
sillä aikaa|in the meantime
tehdäänkö?|shall we make?
sitruunakakkua|some lemon cake
juotavaa|something to drink`,"Mitä Hanna tekee, kun Pedro käy kaupassa?","Hän imuroi ja pesee lattiat. She vacuums and washes the floors."],
  ["Vieraat saapuvat",`Vieraat saapuvat kello 19. Janita ja Pedro katselevat asuntoa.
Janita|Teillä on ihana koti!
Pedro|Kiitos! Meistäkin tämä on tosi kiva.
Janita|Täällä on tosi avaraa ja valoisaa. Kuinka monta neliötä tässä asunnossa on?
Pedro|45.
Janita|Ahaa. Kiva, että keittiö on niin iso, että siellä on tilaa ruokapöydälle.
Pedro|Joo, se on tosi hyvä, koska keittiö on myös meidän työhuone. Tässä pöydän ääressä minä teen aina kotitehtävät.
Janita|Sama juttu meilläkin. Läppärit ja opiskelupaperit ovat aina ruokapöydällä.`,`teillä on|you have, speaking to more than one person
avaraa ja valoisaa|spacious and bright
neliötä|square meters, in an apartment listing or conversation
pöydän ääressä|at the table
läppärit|laptops, in informal Finnish`,"Mihin Pedro käyttää keittiön pöytää?","Hän tekee siinä kotitehtävät. He does his homework there."],
  ["Ruokapöydän vieressä",`Olga, Alex ja Pedro seisovat ruokapöydän vieressä ja keskustelevat.
Olga|Tämä salaatti on tosi hyvää!
Alex|Niin minustakin!
Olga|Pedro, mitä kaikkea tässä on?
Pedro|No siinä on pastaa, maissia, oliiveja, valkosipulia, kanaa ja chiliöljyä.
Alex|Ahaa, siksi se maistuu vähän tuliselta.
Pedro|Joo, ei kai se ole liian tulista?
Alex|Ei ei, se on juuri sopivaa.
Olga|Niin on. Ja tuo sitruunakakku näyttää herkulliselta.
Pedro|Toivottavasti se myös maistuu hyvältä! Hei Hanna, onko kahvi jo valmista?
Hanna|Joo, on. Tulkaa ottamaan kahvia ja kakkua!`,`ruokapöydän vieressä|next to the dining table. Vieressä follows the genitive.
niin minustakin|I think so too
maistuu tuliselta|tastes spicy
kahvia ja kakkua|some coffee and cake. Both quantities take the partitive.`,"Miksi salaatti maistuu tuliselta?","Siinä on chiliöljyä. It contains chili oil."]
]);

addReading(9,"Ensimmäinen työpäivä","255–256",[
  ["Aamu uudessa työpaikassa",`Tänään on Alexin ensimmäinen työpäivä Mix-Elektro Oy:ssä. Aamulla hän on niin hermostunut, että hän ei voi syödä aamupalaa.
Yhdeksältä Alexin pomo Jari odottaa Alexia yrityksen pääovella. Ensin Alex saa Jarilta työpaikan kulkukortin. Sitten he menevät hissillä toiseen kerrokseen Mix-Elektron toimistoon.`,`hermostunut|nervous
odottaa Alexia|waits for Alex. Odottaa takes the partitive.
saa Jarilta|gets from Jari
kulkukortti|access card
toiseen kerrokseen|to the second floor`,"Keneltä Alex saa kulkukortin?","Jarilta. From Jari."],
  ["Työpiste ja tiimi",`Jari|No niin Alex, näytän sinulle ensin sinun työpisteen. Se on tässä.
Alex|Okei.
Jari|Voit laittaa sinun takin ja muut tavarat tuohon kaappiin. Et tarvitse avainta, siinä on koodilukko.
Alex|Hyvä juttu!
Jari|Esittelen sinulle ensin tilat ja vähän myöhemmin tapaat meidän tiimin muut työntekijät.
Alex|Joo, kiva. Kuinka monta henkilöä meidän tiimiin kuuluu?
Jari|Yhteensä seitsemän. Kaikki muut paitsi Rantasen Veli-Matti ovat tänään täällä. Meidän viikkopalaveri alkaa kymmeneltä. Tapaat heidät kaikki siellä.
Alex|Hienoa.
Jari|Minä kerron kokouksessa myös tiimin uudesta projektista.
Alex|Selvä.`,`näytän sinulle|I’ll show you. Sinulle means to you.
työpiste|workstation
tuohon kaappiin|into that locker there
et tarvitse avainta|you don’t need a key. A negative object takes the partitive.
kymmeneltä|at ten o’clock`,"Kuinka monta henkilöä tiimiin kuuluu?","Yhteensä seitsemän. Seven people in all."],
  ["Kierros toimistossa",`Jari|No niin, jatketaan kierrosta. Tuolla on meidän it-osasto. Siellä istuvat Jarno ja Viivi. Voit aina kysyä heiltä neuvoa, jos sinulla on jokin ongelma tietokoneen kanssa.
Alex|Saanko heiltä myös käyttäjätunnuksen ja salasanan?
Jari|Joo, saat. Tässä oikealla on keittiö, ja tuolla käytävän päässä on pari neuvotteluhuonetta.
Alex|Okei.
Jari|Tästä kahviautomaatista voit hakea kahvia tai teetä aina kun haluat. Ja jos sinulla on omat eväät, voit laittaa ne tänne jääkaappiin.
Alex|Onko kaikilla yleensä eväät mukana?
Jari|Ei, aika usein syömme alakerran lounaspaikassa.
Alex|Hyvä tietää.
Jari|Oho, kello on jo melkein kymmenen! Mennään suoraan neukkariin.
Alex|Ok, haen vain nopeasti läppärin!`,`heiltä|from them
käyttäjätunnus ja salasana|username and password
käytävän päässä|at the end of the hallway
omat eväät|your own packed food
neukkari|meeting room, informal for neuvotteluhuone`,"Missä he usein syövät lounasta?","Alakerran lounaspaikassa. At the lunch place downstairs."]
]);

addReading(2,"Pedro, Olga ja Alex","31",[
  ["Kolme esittelyä",`Minä olen Pedro. Olen brasilialainen. Olen kotoisin São Paolosta Brasiliasta. Puhun portugalia.
Minun nimi on Olga. Olen venäläinen. Olen kotoisin Pietarista Venäjältä. Puhun venäjää. En puhu englantia.
Minä olen Alex. Olen eteläafrikkalainen. Olen kotoisin Johannesburgista, Etelä-Afrikasta. Minun äidinkieli on englanti. Puhun myös vähän espanjaa.`,`kotoisin Pietarista|from St. Petersburg
eteläafrikkalainen|South African
venäjää / englantia|Russian / English, in the form used after puhua
myös vähän|also a little`,"Mikä on Alexin äidinkieli?","Englanti. English."]
]);

addReading(2,"Jätskikiskalla","33",[
  ["Puhutaan! · Jäätelön ostaminen",`Myyjä|Hei.
Pedro|Hei. Mitä jätski maksaa?
Myyjä|Yks pallo maksaa 3 euroo ja kaks palloo 5 euroo.
Pedro|Okei. No mä otan sit kaks palloo suklaata.
Myyjä|Okei. Entä sulle?
Alex|Mäkin otan kaks palloo: vaniljaa ja mansikkaa.
Myyjä|Selvä. Tuleeks muuta?
Pedro|Ei kiitos.
Myyjä|Tässä. 10 euroa yhteensä. Tuleeks nää samasta?
Alex|Joo tulee. Mä maksan nää. Kortilla, kiitos.
Myyjä|Kiitos. Tarviitko kuittia?
Alex|Ei kiitti.
Myyjä|Selvä.
Alex|Kiitti, moi!
Myyjä|Kiitos, moi moi!`,`jätski / kiska|spoken forms of jäätelö and kioski
yks / kaks|spoken yksi and kaksi
tuleeks muuta?|anything else? Written Finnish uses tuleeko.
tuleeks nää samasta?|are these on the same bill?
kortilla|by card`,"Paljonko jäätelöt maksavat yhteensä?","10 euroa. €10 in total."]
]);

addReading(3,"Pedro ilmoittautuu kurssille","63",[
  ["Puhutaan! · Kurssipaikka",`Pedro haluaa ilmoittautua suomen kurssille. Hän menee aikuisopiston toimistoon.
Kurssisihteeri|Hei!
Pedro|Hei! Mä haluaisin ilmoittautua suomen kurssille, tasolle kaks.
Kurssisihteeri|Joo-o. Seuraava Suomi 2 -kurssi alkaa jo huomenna.
Pedro|Ai huomenna jo! Ei, se ei käy.
Kurssisihteeri|No sitten on toinen kurssi syyskuussa.
Pedro|Joo, se kuulostaa hyvältä. Onks kurssilla vielä tilaa?
Kurssisihteeri|Hetkinen, mä tarkistan. Joo, siellä on vielä pari paikkaa vapaana.
Pedro|Okei, kiva.
Kurssisihteeri|Sanotko vielä, mikä sun nimi on.
Pedro|Pedro Ribeiro.
Kurssisihteeri|Anteeks, sanotko uudelleen!
Pedro|Etunimi on Pedro ja sukunimi Ribeiro.
Kurssisihteeri|Okei, kiitos. Saanko vielä sun henkilötiedot. Tässä on lomake.
Pedro|Okei, kiitos.`,`ilmoittautua kurssille|to sign up for a course
se ei käy|that doesn’t work for me
onks kurssilla vielä tilaa?|is there still room on the course?
henkilötiedot|personal details
lomake|form`,"Mille kurssille Pedro haluaa?","Syyskuun Suomi 2 -kurssille. The September Finnish 2 course."],
  ["Lomakkeen täyttäminen",`Pedro|Anteeksi, voitko auttaa vähän? Mitä tarkoittaa postitoimipaikka?
Kurssisihteeri|Se on kaupunki, jossa sinä asut.
Pedro|Okei, Espoo siis. Hyvä. Tää on nyt valmis. Kiitos avusta!
Kurssisihteeri|Kiitos. Ilmoittautuminen on nyt tehty. Lasku tulee sähköpostitse ensi viikolla.
Pedro|Okei, kiitti hei.`,`mitä tarkoittaa?|what does it mean?
postitoimipaikka|the town or city used in a postal address
tää|spoken tämä
sähköpostitse|by email`,"Milloin lasku tulee?","Ensi viikolla. Next week."]
]);

addReading(4,"Vaatekaupassa","92",[
  ["Puhutaan! · Takin etsiminen",`Pedro menee vaatekauppaan. Hän etsii farkkutakkia.
Myyjä|Hei, voinko auttaa?
Pedro|Kiitos, mä vaan katselen.
Pedro haluaa ensin katsella rauhassa. Myöhemmin hän puhuu myyjän kanssa.
Pedro|Anteeksi, onks tästä ällää?
Myyjä|Hetki, mä tarkistan… Joo, on. Tässä, ole hyvä.
Pedro|Okei, kiitti. Entä onks tätä myös mustana?
Myyjä|Ei valitettavasti.
Pedro|Okei. Tota, missä sovituskoppi on?
Myyjä|Se on tuolla takana.`,`farkkutakki|denim jacket
mä vaan katselen|I’m just looking
onks tästä ällää?|is this available in size L?
mustana|in black
sovituskoppi|fitting room`,"Mitä kokoa Pedro kysyy?","Kokoa L. Size L."],
  ["Maksaminen",`Pedro|Mä ottaisin tän takin.
Myyjä|Okei. Onks sulla meiän klubikortti? Sillä saa tänään 10 prosenttia alennusta.
Pedro|Aijaa? Joo, on mulla. Tässä.
Myyjä|Kiitos. Tarvitsetko muovipussia?
Pedro|Ei kiitos, mulla on oma kassi.
Myyjä|Se on sit 60,10 €.
Pedro|Kiitos.
Myyjä|Kuittia?
Pedro|Joo kiitos.
Myyjä|Näin ole hyvä. Hyvää viikonloppua!
Pedro|Kiitos, hei!
Myyjä|Hei hei.`,`mä ottaisin tän takin|I’ll take this jacket
onks sulla?|do you have? Standard Finnish onko sinulla?
alennusta|a discount
kuittia?|would you like a receipt?`,"Tarvitseeko Pedro muovipussia?","Ei. Hänellä on oma kassi. He has his own bag."]
]);

addReading(5,"Aamupalapöydässä","121",[
  ["Puhutaan! · Uimahalliin",`Lauri|Huomenta Kalle, nukuiks sä hyvin?
Kalle|Mhmm…
Lauri|Otaks sä muroja?
Kalle|Joo.
Lauri|Äiti menee Emman kanssa illalla ostoksille. Tuuks sä mun kanssa uimaan?
Kalle|Ai tänään? Monelta?
Lauri|No, käyks vaikka puol viideltä? Mä tuun suoraan töistä.
Kalle|Öö tota, en mä ehdi puol viideks. Mä meen Jussin kanssa koulun jälkeen pelaamaan futista. Ja sit mun täytyy syödäkin.
Lauri|No sopiiks viideltä?
Kalle|Joo, sopii! Missä me nähään?
Lauri|Nähään suoraan uimahallilla.
Kalle|Okei.`,`nukuiks sä?|did you sleep? Standard Finnish nukuitko?
monelta?|at what time?
puol viideltä|at 4:30
en mä ehdi|I can’t make it in time
nähään|see you, from nähdään`,"Monelta ja missä Lauri ja Kalle tapaavat?","Viideltä uimahallilla. At five at the swimming pool."]
]);

addReading(6,"Pedro soittaa huoltoyhtiöön","153",[
  ["Puhutaan! · Saunavuoron varaaminen",`Huoltomies|Huoltoyhtiö Jokinen.
Pedro|Huomenta. Täällä on Pedro Ribeiro. Mä oon uusi asukas Puistotie 4:ssä.
Huoltomies|Hei.
Pedro|Tota… Mä haluaisin varata saunavuoron.
Huoltomies|Selvä. Mikä teiän asunnon numero on?
Pedro|C 32.
Huoltomies|Okei, joo, Lahtinen ja Ribeiro?
Pedro|Joo.
Huoltomies|Hetkinen… Joo, teiän talon saunassa on vapaata vielä tiistaina kello 17 ja perjantaina kello 21. Kaikki muut vuorot on varattu.
Pedro|Ahaa… No, mä luulen, että me otetaan perjantai. Onks se tunnin vuoro?
Huoltomies|Joo, kello 21–22. Se on sit 12 euroa kuussa.
Pedro|Okei. Miten se maksetaan?
Huoltomies|Lasku tulee postissa. Ja vuoro alkaa jo tällä viikolla.
Pedro|Hienoa, kiitos paljon!
Huoltomies|Kiitos ja hei.`,`huoltoyhtiö|building maintenance company
varata saunavuoron|book a sauna slot
teiän|spoken teidän, your plural
vapaata / varattu|available / booked
kuussa|per month here
miten se maksetaan?|how do I pay for it?`,"Minkä saunavuoron Pedro varaa?","Perjantaina kello 21–22. Friday from 9 to 10 p.m."]
]);

addReading(7,"Hotellissa","190",[
  ["Puhutaan! · Hotellin vastaanotossa",`Hanna ja Pedro saapuvat hotelli Pirkkaan. Hanna menee hotellin vastaanottoon.
Hanna|Hei! Meillä on varaus nimellä Lahtinen.
Hotellivirkailija|Joo, hetkinen. Mä tarkistan koneelta. Tässä se on: kahden hengen huone yhdeksi yöksi.
Hanna|Joo, just niin.
Hotellivirkailija|Voisitteko kirjoittaa tähän henkilötiedot.
Hanna|Joo, tietysti.
Hotellivirkailija|Maksatteko nyt vai huomenna?
Hanna|Mä voin maksaa nyt.
Hotellivirkailija|Hyvä, se on siis yhteensä 100 euroa ja aamiainen kuuluu hintaan.
Hanna|Selvä.
Hotellivirkailija|Huone on 4. kerroksessa, numero 418. Tässä ovat avainkortit, olkaa hyvä. Aamiainen on kello 7–10. Ja huone täytyy luovuttaa kello 12.
Hanna|Onks täällä myös sauna?
Hotellivirkailija|Kyllä on. Saunaosasto on P1-kerroksessa.
Hanna|Okei, kiitti paljon.
Hotellivirkailija|Kiitos ja hauskaa päivää!`,`varaus nimellä|reservation under the name
kahden hengen huone|a room for two people
yhdeksi yöksi|for one night
kuuluu hintaan|is included in the price
huone täytyy luovuttaa|you have to check out of the room`,"Mihin aikaan aamiainen on?","Kello 7–10. From seven to ten."]
]);

addReading(8,"Alex ei löydä perille","230",[
  ["Puhutaan! · Tien kysyminen",`Alex tulee tupaantuliaisiin bussilla. Hän ei löydä Pedron ja Hannan taloa ja siksi hän soittaa Pedrolle.
Alex|Terve Pedro. Mulla on ongelma. Mä en löydä perille.
Pedro|Aa, okei. Missä sä oot nyt? Ooks sä vielä bussissa?
Alex|En. Mä seison bussipysäkillä. Tässä vieressä on kioski ja tien toisella puolella on pizzeria.
Pedro|Ahaa. Sä oot ihan lähellä.
Alex|No hyvä! Mihin suuntaan mä lähen tästä?
Pedro|Näeks sä X-marketin?
Alex|Joo, näen.
Pedro|No kävele sinne päin ja käänny ekasta risteyksestä oikeelle Puistotielle. Jatka sit vielä noin 100 metriä eteenpäin, ja meiän talo on se iso harmaa talo vasemmalla puolella.
Alex|Selvä, kiitti. Nähään kohta!`,`en löydä perille|I can’t find my way there
ooks sä?|are you? Standard Finnish oletko?
tien toisella puolella|on the other side of the road
ekasta risteyksestä|at the first intersection
oikeelle / vasemmalla|to the right / on the left`,"Kääntyykö Alex ensimmäisestä risteyksestä oikealle vai vasemmalle?","Oikealle. He turns right, and the building is later on the left."]
]);

addReading(9,"Lounaalla","261",[
  ["Puhutaan! · Lounaan tilaaminen",`Puoli yhdeltä Alex ja Jari menevät lounaalle pieneen lounasravintolaan.
Tarjoilija|Hei!
Jari|Hei! Mitäs teillä on tänään lounaslistalla?
Tarjoilija|Meillä on kolme eri annosta: kanarisotto, kurpitsakeitto ja savulohisalaatti. Kaikki on 10,50 €.
Jari|Okei, mä luulen, että mä otan kurpitsakeittoa.
Alex|Ja mulle kanarisottoa, kiitos.
Tarjoilija|Syöttekö täällä vai tuleeks nää mukaan?
Jari|Me syödään täällä.
Tarjoilija|Tuleeks nää samasta vai erikseen?
Alex|Erikseen, kiitos.
Tarjoilija|Okei. Tässä on teidän tilausnumero. Ruoka tulee pöytään kohta. Tuolta voitte ottaa salaattia.
Alex|Kuuluuks kahvi lounaan hintaan?
Tarjoilija|Joo, kuuluu.
Alex|Kiitos.`,`puoli yhdeltä|at 12:30
annos|a dish or portion
mulle|for me, spoken minulle
mukaan|to go
samasta vai erikseen?|together or separately, when paying
kuuluuks hintaan?|is it included in the price?`,"Mitä Alex tilaa?","Kanarisottoa. He orders chicken risotto."]
]);
