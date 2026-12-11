// Fixed answers checked against the printed answer key. A slash between spaces
// separates accepted variants. A comma joins multiple blanks in one item.
function addExerciseAnswers(group,number,values,labels) {
  const item = exerciseCatalog[group].find(exercise=>exercise.number===number);
  item.auto = values.split("|").map((entry,index)=>[
    labels?.[index] || String(index+1), entry.trim().split(" / ")
  ]);
}

const letterItems = count=>Array.from({length:count},(_,index)=>String.fromCharCode(97+index));
const partItems = (part,count)=>Array.from({length:count},(_,index)=>`${part}${index+1}`);

// Kappale 1, printed answer-key page 329.
addExerciseAnswers(1,5,"b / kyy|a / ala|a / tukki|b / hylly|a / soisi|b / täkki|b / syö|a / tai|a / huppu|a / tuo|b / sääri|b / tylli|a / passi|b / rätti");
addExerciseAnswers(1,6,"Vaasassa|Jyväskylässä|Kotkassa|Kouvolassa|Mäntsälässä|Porissa|Iissä|Mikkelissä|kahvia|maitoa|jäätelöä|kakkua|sokeria|keksiä|pullaa|mehua|pöytälamppua|ruokapöytää|rullaverhoa|vaatekaappia|kirjahyllyä|parisänkyä|työtuolia|päiväpeittoa",
  [...partItems("A",8),...partItems("B",8),...partItems("C",8)]);
addExerciseAnswers(1,7,"Hyvää yötä! Nuku hyvin / Hyvää yötä, nuku hyvin|Hyvää huomenta / Huomenta|Anteeksi! Ei se mitään / Anteeksi, ei se mitään|Ole hyvä! Kiitos / Ole hyvä, kiitos|Hauska tutustua! Kiitos samoin / Hauska tutustua, kiitos samoin|Kiitos ruoasta|Tervetuloa");
addExerciseAnswers(1,8,"c|g|e|f|d|a|b");
addExerciseAnswers(1,10,"Hei, kuka sinä olet / Hei! Kuka sinä olet|Minä olen Linda / Olen Linda|Hauska tutustua|Kiitos samoin|Nähdään huomenna");
addExerciseAnswers(1,12,"+14 / 14|0|+4 / 4|+5 / 5|+3 / 3|+3 / 3|+1 / 1|+16 / 16|+18 / 18|+11 / 11",
  ["Helsinki","Inari","Joensuu","Kajaani","Lappeenranta","Oulu","Rovaniemi","Tampere","Turku","Vaasa"]);
addExerciseAnswers(1,13,"19|20|14|12|2|18|9|10|0|7",letterItems(10));
addExerciseAnswers(1,15,"9|17|51|24|978|050 187 3502 / 0501873502",letterItems(6));
addExerciseAnswers(1,17,"tiistai|keskiviikko|sunnuntai|lauantai|lauantai|maanantai|perjantai|torstai|perjantaina|torstaina|maanantaina ja tiistaina|keskiviikkona ja perjantaina|maanantaina, keskiviikkona ja torstaina",
  [...partItems("A",4),...partItems("B",4),...partItems("C",5)]);
addExerciseAnswers(1,18,"Te|Hän|me|sinä|minä|He");
addExerciseAnswers(1,19,"olet|olen|olemme|olette|on|ovat");
addExerciseAnswers(1,20,"sinä, olen|olette|on|He|hän|te, olemme|ovat");

// Kappale 2, printed answer-key pages 329–330.
addExerciseAnswers(2,3,"tukki|lumme|loki|oppi|satua|veli|parran|vana|hangen|pysy");
addExerciseAnswers(2,4,"jäätelöstä|puurosta|päärynästä|omenasta|pullasta|sämpylästä|teestä|kahvista|viinistä|juustosta|kysyvät|etsivät|löytävät|sanovat|tutustuvat|maksavat|säästävät|puhuvat|tietävät|istuvat",
  [...partItems("A",10),...partItems("B",10)]);
addExerciseAnswers(2,5,"Turkissa|viikolla|Lapissa|kaapin|tytön|planeetalla|ruoasta|selässä|kylvyssä|avulla|maidossa|pöydältä|kaupungissa|auringon|Islannista|rannalle|Itävallassa|kullan|yläkerrassa|virran");
addExerciseAnswers(2,6,"penkillä|tauolla|kortista|kerralla|kengässä|Amerikan|lampussa|sillalla|Irlannista|kaapista|paidasta|taskussa|arvalla|mullassa|alakerrassa|linnun|halvan|märälle|postissa|loton");
addExerciseAnswers(2,18,"asumme|olemme|istun|katson|on|rakastaa|matkustamme|asuvat|puhuvat|tutustumme|istumme|ostaa|laulavat|nauran");
addExerciseAnswers(2,20,"ei|emme|en|et|eivät|ette");
addExerciseAnswers(2,21,"en asu|et puhu|ette istu|eivät osta|ei katso|en naura|emme säästä");
addExerciseAnswers(2,22,"Ei, minä en puhu italiaa / Ei, en puhu italiaa|Ei, minä en asu Helsingissä / Ei, en asu Helsingissä|Ei, me emme katso televisiota / Ei, emme katso televisiota|Ei, bussilippu ei maksa paljon / Ei maksa paljon|Ei, minä en ole suomalainen / Ei, en ole suomalainen|Ei, he eivät aja autoa / Eivät aja autoa|Ei, me emme matkusta Portugaliin / Ei, emme matkusta Portugaliin");
addExerciseAnswers(2,23,"Mikä|Mikä|Mitä|Mitä|Mikä|Mitä");
addExerciseAnswers(2,24,"Kuka|Missä|Kuinka|Mistä|Miksi|Minkämaalainen|Mitä|Milloin");
addExerciseAnswers(2,26,"Oletteko te kurssilla / Oletteko kurssilla|Oletko sinä espanjalainen / Oletko espanjalainen|Asutteko te Suomessa / Asutteko Suomessa|Puhuuko hän japania|Etsivätkö he bussipysäkkiä / Etsivätkö bussipysäkkiä|Ettekö te säästä rahaa / Ettekö säästä rahaa");
addExerciseAnswers(2,27,"Asun|Puhumme|Maksaa|Katsovat|En|Emme|Eivät|Ei");

// Kappale 3, printed answer-key pages 330–331.
addExerciseAnswers(3,2,"täysmaidosta|kakusta|greipistä|päärynäjogurtista|makkarasta|pullasta|ketsupista|riisistä|lihapadasta|pastasta|keksistä|paahtoleivästä|piimästä|kermavaahdosta|tomaatista|vaniljajäätelöstä");
addExerciseAnswers(3,4,"soittaa|asuu|puoli|sataa|pimeää|kuuluu|samalla|kertaa|muutamme|kuulostaa|täytyy|terveisiä");
addExerciseAnswers(3,5,"asua Brasiliassa|soittaa Mikolle|olla töissä|puhua suomea|etsiä töitä|muuttaa syyskuussa|sataa kaatamalla",partItems("A",7));
addExerciseAnswers(3,7,"kohta|niin|melkein|vasta|kin / -kin|En vielä|vielä|kyllä");
addExerciseAnswers(3,8,"b|b|a|a|b|a|b|a");
addExerciseAnswers(3,13,"Lappeenranta|Oulu|Tampere|Rovaniemi|Turku");
addExerciseAnswers(3,16,"opiskelijan|minun|Jaakon|meidän|poliisin|kivan opettajan|vanhan isoäidin|hyvän ystävän|kadun|maan|Islannin|New Yorkin|pitkän kurssin|ison kaupungin|helpon tekstin",
  [...partItems("Kenen ",8),...partItems("Minkä ",7)]);
addExerciseAnswers(3,17,"hänen|Olgan, Pedron|suomen|Heidän|Kurssin, opettajan|Päivin|sinun|kenen|Kolmen opiskelijan");
addExerciseAnswers(3,19,"kurssit|asunnot|ystävät|kodit|pitkät puhelut|vapaat paikat|mukavat opettajat|valoisat illat");
addExerciseAnswers(3,20,"opiskelijat|kurssi|pizzat|ystävät|bussi|työpaikka|Paula|värit");
addExerciseAnswers(3,25,"lähdemme|en nuku|lennämme|luen|saavumme|odottavat|sanovat|Puhutteko|ajamme|katsomme|ottaa|istun|ostan|ostaa|yövymme|asuvat|emme löydä|soittaa|kertoo");

// Kappale 4, printed answer-key page 332.
addExerciseAnswers(4,5,"sininen|keltainen|valkoinen|punainen|oranssi|vihreä");
addExerciseAnswers(4,8,"2 katua|2 kurssia|10 puuta|12 venettä|40 miestä|200 opiskelijaa|28 astetta|1 museo|9 kirjettä|3 puistoa|4 yötä|8 avainta",letterItems(12));
addExerciseAnswers(4,9,"10 vaikeaa kysymystä|paljon kuumaa kahvia|30 valoisaa yötä|monta isoa perhettä|1 pitkä teksti / yksi pitkä teksti|pari vanhaa televisiota|3 pimeää huonetta|neljä kaunista kaupunkia / 4 kaunista kaupunkia|2 mustaa puhelinta");
addExerciseAnswers(4,11,"sinua|häntä|teitä|meitä|sinua|minua|heitä");
addExerciseAnswers(4,13,"Opettajalla on kynä|Äidillä on lapsi|Antilla ei ole polkupyörää|Pekalla on kaksi tietokonetta|Otolla ei ole televisiota|Jutalla on koira|Hänellä ei ole bussilippua|Carmenilla on silmälasit");
addExerciseAnswers(4,15,"Minulla on koira|Minä olen suomalainen|Minulla on auto|Minä olen opiskelija|Minä olen naimisissa|Minulla on lapsi|Minulla on nälkä|Minä olen iloinen|Minulla on kiire");
addExerciseAnswers(4,18,"Olgan ja Pedron kanssa|Hannan kanssa|Alexin kanssa|maidon kanssa|opettajan kanssa|pizzan kanssa|Veijon ja Julian kanssa");
addExerciseAnswers(4,21,"musiikkia|kitara|työpaikkaa|kiire|kitaraa|häntä|portugalia|heitä|meitä|hyvää ravintolaa|nälkä");
addExerciseAnswers(4,23,"sateenvarjo|huivi|shortsit|lenkkarit|saappaat|vyö|t-paita|takki|sukat|farkut|hame|villapusero|kengät");

// Kappale 5, printed answer-key page 333.
addExerciseAnswers(5,3,"soittaa|pestä|soida|keskustella|lukea|pelata|tilata|valita|avata");
addExerciseAnswers(5,5,"käydä suihkussa|lukea lehteä|syödä aamupalaa|juoda kahvia|kävellä päiväkotiin|mennä nukkumaan|sanoa hyvää yötä / sanoa ”hyvää yötä”|olla töissä apteekissa|lähteä töihin|tehdä ruokaa|pelata jalkapalloa|pestä hampaat|katsoa televisiota|ajaa bussilla|herätä kuudelta|olla väsynyt",
  [...partItems("A",8),...partItems("B",8)]);
addExerciseAnswers(5,6,"g / vaimo|h / lehteä|b / kahvia|a / uimahallissa|j / televisiota|i / väsynyt|d / päiväkodissa|c / perhe|e / puen päälle|f / kokki");
addExerciseAnswers(5,7,"8.00 / 8:00 / 8 / kello on kahdeksan|9.10 / 9:10 / kello on kymmenen yli yhdeksän|4.30 / 4:30 / kello on puoli viisi|2.45 / 2:45 / kello on viisitoista vaille kolme|12.10 / 12:10 / kello on kymmenen yli kaksitoista",letterItems(5));
addExerciseAnswers(5,9,"viideltä iltapäivällä|seitsemältä aamulla|yhdeltätoista aamupäivällä|kolmelta yöllä|kahdeksalta illalla|kolmelta iltapäivällä");
addExerciseAnswers(5,11,"7.25 / 7:25|12.45 / 12:45|18.30 / 18:30|9.00 / 9:00|7.30 / 7:30|5.14 / 5:14",
  ["Bussi lähtee","Marja syö lounasta","Työpäivä loppuu","Kurssi alkaa","Mies herää","Aurinko nousee"]);
addExerciseAnswers(5,14,"sanoa (1) / sanoa 1|juoda (2) / juoda 2|haluta (4) / haluta 4|pestä (3) / pestä 3|puhua (1) / puhua 1|häiritä (5) / häiritä 5|avata (4) / avata 4|istua (1) / istua 1|imuroida (2) / imuroida 2|valita (5) / valita 5|kävellä (3) / kävellä 3|myydä (2) / myydä 2");
addExerciseAnswers(5,19,"C|B|D|A");
addExerciseAnswers(5,18,"soi|tarvitsen|nukkuu|on|käyn|tulen|juo|alkaa|soitan|herää|puhumme|lähden|kävelen|pyöräilemme|tulemme|siivoamme|syömme|katsomme|valitsee|loppuu|menemme");
addExerciseAnswers(5,23,"asuu|nousee / herää|soi|menee|syö|ei juo|kävelee|opiskelee|ei ole|ajaa|opiskelee|katsoo|urheilee|tanssii|pelaa|uivat|menevät|eivät herää / eivät nouse");
addExerciseAnswers(5,24,"2|3|1|4",letterItems(4));
addExerciseAnswers(5,25,"tulen|en avaa|menen|haluan|ei halua|ottaa|keskustelemme|palaamme|luen|alan|kysyy|Tuletko|kävelemme|syömme|juomme|emme juo|voimme|soi|vastaan|häiritsee|en kirjoita|loppuu|sanon|lähden");
addExerciseAnswers(5,26,"teette|teen|teet|tekevät|tekee|teemme|eivät tee|ei tee|näemme|näkee|Näettekö|näkevät|Näetkö|näen|en näe|emme näe",
  [...partItems("A",8),...partItems("B",8)]);
addExerciseAnswers(5,27,"nähdä|teen|teet|en tee|näen|emme näe|teemme|teen|teette|Nähdään|Nähdään");

// Kappale 6, printed answer-key page 334.
addExerciseAnswers(6,3,"e|c|f|g|a|d|b");
addExerciseAnswers(6,6,"ylös|auki|sisään|alas|kiinni|ulos");
addExerciseAnswers(6,7,"Niin|No|vaan|missä päin|ihan|vain|Niin|silti");
addExerciseAnswers(6,8,"tuoli|matto|kirjahylly|nojatuoli|ruokapöytä|jääkaappi|pesukone|televisio|tietokone|verhot|kahvinkeitin|kylpyamme");
addExerciseAnswers(6,9,"c|g|h|m|a|b|l|d|e|f|i|j|k");
addExerciseAnswers(6,10,"oikein|väärin|väärin|oikein|väärin|väärin");
addExerciseAnswers(6,13,"keittiö|työhuone|olohuone|eteinen|kylpyhuone");
addExerciseAnswers(6,15,"bussissa|uunissa|kaapissa|hyllyllä|yöpöydällä|kadulla|jääkaapissa|jääkaapilla|seinässä|seinällä|uimahallissa|uimahallilla",
  [...partItems("A",6),...partItems("B",6)]);
addExerciseAnswers(6,21,"ravintolaan, ravintolassa, ravintolasta|suihkuun, suihkussa, suihkusta|kadulle, kadulla, kadulta|torille, torilla, torilta|Helsinkiin, Helsingissä, Helsingistä|kassalle, kassalla, kassalta");
addExerciseAnswers(6,23,"moderniin uimahalliin|viihtyisälle terassille|kuumaan saunaan|isolle lentoasemalle|matalalla pöydällä|valoisassa keittiössä|isossa kaupungissa|kapealla kadulla|hyvästä ravintolasta|isolta torilta|Göteborgista|kivalta kurssilta");
addExerciseAnswers(6,24,"Puistokadulla|suihkuun|asemalle|kurssilta|keittiössä|kouluun|koulusta|bussipysäkille|ravintolassa|kaupasta|Merikadulla|pihalta|sohvalla");
addExerciseAnswers(6,28,"pankkiin|ravintolaan|puuhun|Espooseen|kaupunkiin|Madridiin|studioon|päiväkotiin|tuohon museoon|harmaaseen taloon");
addExerciseAnswers(6,29,"kirjastoon|kuuhun|Lontooseen|Lappiin|teehen|baariin|Italiaan");
addExerciseAnswers(6,31,"Helsinkiin|harmaassa kerrostalossa|pihaan|pihalta|ruskeasta|kaappiin|isoon|pöydälle|harmaaseen|valoisaan|lattialla|katossa|pihalle|autotalliin");
addExerciseAnswers(6,34,"sängystä|suihkussa|keittiöön|pöydällä|keittiössä|keskustaan|kuumassa bussissa|Hämeentiellä|bussista|torilla|toimistoon|kotiin|kotona|kurssille|apteekissa");
addExerciseAnswers(6,35,"tuo, se|tämä, se|nämä, ne|nuo, ne");

// Kappale 7, printed answer-key pages 335–336.
addExerciseAnswers(7,1,"b / veri|a / lähden|a / kiellän|b / hylly|a / ukkonen|b / tyhmä|b / syöt|a / luoda|b / työnnä|a / joutava|b / kuollut|b / tuoko kuu|a / ranta|a / karkea|b / lähti|a / veivät|b / tietä|b / sienillä");
addExerciseAnswers(7,5,"täällä|tuolla|tuolla|tuolla|tänne|tuonne|tuolta|täältä tuonne|tuolta tänne|täältä tuonne");
addExerciseAnswers(7,7,"No varmasti|Kiva nähdä pitkästä aikaa|Kiitos mielelläni|Tulkaa pöytään|Niin onkin|Hyvä idea");
addExerciseAnswers(7,8,"b|g|c|h|f|d|e|a");
addExerciseAnswers(7,9,"museo|uimaranta|koulu|rautatieasema|stadion|yliopisto|linja-autoasema|linna|satama|leikkipuisto|kahvila");
addExerciseAnswers(7,12,"raitiovaunulla|veneellä|lentokoneella|pyörällä|bussilla|taksilla|laivalla");
addExerciseAnswers(7,13,"c|b|b|a|a|c|b, c / b ja c");
addExerciseAnswers(7,16,"veneellä|tietokoneessa|perheellä|ruotsalaisessa|punaisella|naista|turistit|tuolia|kaupungissa|pienessä|saarelle|nuorta|talvea|Suomessa|lehdestä|vuodessa|vedessä|kuukautta");
addExerciseAnswers(7,17,"Tampere|tämä kassi|tuore pulla|ensimmäinen kerta|Tammerkoski|herkullinen munkki|Särkänniemi|tamperelainen ystävä|pieni saari|uusi vene|järvi|vuosi");
addExerciseAnswers(7,19,"Tampereelle|lehteä|vuotta|keltaisessa|huonetta|olohuoneessa|herkullista|suuressa|koskea|uudessa|hotellissa|pienen|veneellä|järvellä");
addExerciseAnswers(7,24,"Turkuun|Turkua|Turussa|Turun|kauppaan|kaupan|kauppaa|kaupassa|halpaa|halvan|halpaan|halvassa|kaupunkiin|kaupungissa|kaupunkia|kaupungin");
addExerciseAnswers(7,25,"kaupungissa|aurinkoisella|tällä|suuressa|uudessa|eteisessä|yöpöytää|kaapissa|kylpyhuoneeseen|kylvyssä|kukkakaupassa|punaista|sohvapöydälle|olohuoneessa|lattialla|terassille|rantakadulle|pientä|nuoret|vaatekauppaan|tuossa toisessa|terassiravintolassa|auringossa|vedessä|kirjeessä|veneellä|saarelle|saunassa|kotiin");
addExerciseAnswers(7,26,"menin|oli|tulin|oli|menimme|oli, hänellä oli|menimme|tulivat|heillä oli|sanoimme",partItems("A",10));
addExerciseAnswers(7,29,"matkustamme|laivalla|yövymme|ravintolassa|tehdä|museossa|vaatekauppaan|kävelemme|tutustumme|teatterissa / oopperassa|teatterissa / oopperassa|hienoon");

// Kappale 8, printed answer-key page 337.
addExerciseAnswers(8,3,"pihvi|lohi|sokeri|päärynä|karkki|kinkku|suola|omena");
addExerciseAnswers(8,4,"keitto|porkkana|maito|keksi|kana|makkara|omena|riisi|mansikka|öljy|muna|sipuli|paprika|mehu|hillo|suola|sämpylä|leipä|nälkä",
  [...partItems("",18),"Siniset kirjaimet"]);
addExerciseAnswers(8,5,"omenat|lihapullat|ruisleipä|vesimeloni|lauantaimakkara");
addExerciseAnswers(8,6,"toivottavasti|aina|juuri|liian|jo|sillä aikaa|kai");
addExerciseAnswers(8,7,"tässä|tässä|täällä|tässä|täällä, tässä|täällä|täällä, tässä");
addExerciseAnswers(8,8,"Ahaa|Niin minustakin|Niin on|Tehdään vaan|Tulkaa syömään|Sama juttu");
addExerciseAnswers(8,9,"vettä|kinkkupizzaa|viiniä, olutta|riisiä, kanakastiketta|maitoa, juustoa, voita, salaattia");
addExerciseAnswers(8,11,"pizzaa|pizza|salaattia|salaatti|pullo|kivennäisvettä|maitoa");
addExerciseAnswers(8,12,"lounasta|vapaa pöytä|kanakeittoa|keitto|caesarsalaattia|salaatti|vettä|vesikannu|kahvia, teetä|tee|suklaakakkua|kakku");
addExerciseAnswers(8,13,"hapanta|kuumaa|keltainen|makeaa|kylmää|kallista|ihanaa|punaista|punainen|valkoista");
addExerciseAnswers(8,14,"suolaista|kylmää|makeaa, hyvää|mausteista|vanha|makeaa|kallista, halpaa|tulista|valmista|pahaa|ruma|kypsää|tuoretta");
addExerciseAnswers(8,16,"teetä|puuroa|hyvää|terveellistä|energiaa|kylmää mehua|pullaa|pulla|suomalaisesta puurosta|leipää|hilloa|suomalainen kahvi|aikaa|kahvia|jogurttia|banaanijogurtista|aamupala|ruokaa");
addExerciseAnswers(8,17,"kevyttä alkuruokaa|keittoa|sienikeitosta|paahtoleivän|tuoretta lohta|herkullista|kalaa|sitruunakastiketta|hyvä resepti|jälkiruoka|vadelmakakun|kahvia|sherryä");
addExerciseAnswers(8,25,"3|1|4|6|2|5",letterItems(6));
addExerciseAnswers(8,26,"Minusta|Opettajasta|Alexista|Heistä|meistä|teistä|Hänestä");

// Kappale 9, printed answer-key pages 338–339.
addExerciseAnswers(9,3,"jääkaappi|hylly|tavaratalo|tulostin|vaimo|mies|imuroida|sopimus");
addExerciseAnswers(9,5,"myyjä|siivooja|kiinteistövälittäjä|vahtimestari|toimittaja|kokki|insinööri");
addExerciseAnswers(9,6,"yrittäjä|tarjoilija|kirjailija|postinjakaja|valokuvaaja",["Niko","Tero","Aila","Ismail","Joonas"]);
addExerciseAnswers(9,8,"vanhan ystävän|minut|sinut|Eerikan|hänet|Eerikan|naapurin|heidät|kitaran|pienen tuliaisen");
addExerciseAnswers(9,9,"autoa|sähköpostia|tekstiviestin|hänet|Alexia|kotitehtävän|vaikeaa harjoitusta|tauon|häntä|tietokonetta");
addExerciseAnswers(9,11,"Tiinaa|Tiinaa|Tiinan|Tiinan|Tiinaa|Tiinan|Tiinaa|Tiinaa|Tiinan");
addExerciseAnswers(9,12,"äidinkieltä|kirjat|paperit|pyörän|Peterin|hänet|makaronilaatikkoa|kotitehtävät|televisiota|koiraa|kassin|pyörää|hänet|pojat|jalkapalloa|pelin");
addExerciseAnswers(9,13,"kameran|hyvää ruokaa|kakkua|heidät|lahjat|oven|joulupukkia|herätyskellon|kalaa|televisiota|ystävät|häntä, postikortin",partItems("A",12));
addExerciseAnswers(9,14,"Alexille|Petriltä|äidille|mummolle|pomolta|sinulle|tarjoilijalta");
addExerciseAnswers(9,16,"Pedro esittelee Hannan meille|Joonas lähettää kirjeen isoäidille|Herra Mäki sanoo Huomenta naapurille / Herra Mäki sanoo ”Huomenta!” naapurille|Lapset saavat lahjat joulupukilta|Minä annan pankkikortin myyjälle|Wang Liu kysyy Mitä kuuluu opettajalta / Wang Liu kysyy ”Mitä kuuluu?” opettajalta|Mies lainaa shampoota vaimolta");
addExerciseAnswers(9,17,"suunnitella 3 / suunnitella (3)|jutella 3 / jutella (3)|pakata 4 / pakata (4)|tavata 4 / tavata (4)|esitellä 3 / esitellä (3)|kuunnella 3 / kuunnella (3)|maata 4 / maata (4)|levätä 4 / levätä (4)|luvata 4 / luvata (4)");
addExerciseAnswers(9,18,"lupaan|makaat|kuuntelee|pakkaatte|tapaavat|suutelen|harjoittelet|tykkää|lepäämme|neuvottelette|suunnittelevat|ajattelen",partItems("A",12));
addExerciseAnswers(9,20,"suunnittelen|piirrän|otan|tapaan|esittelen|kuuntelen|pelkään|ei ymmärrä|neuvottelemme|löydämme|rakentaa");
addExerciseAnswers(9,22,"kokouksessa|yrityksen|kuljetuksen|rakennuksessa|kerroksessa|kauppakeskuksessa|annoksen|vihannekset, juurekset|yllätyksen");

// Lisäharjoitukset, printed answer-key pages 339–340.
addExerciseAnswers("extra",3,"etsimme|tanssivat, eivät laula|ei osta, säästä|ei puhu|soitamme|kysyy, sanon|luen, nukun|Oletteko|Sataako|maksaa|naurat|lähdette|en seiso, istun");
addExerciseAnswers("extra",9,"kävelee|en asu|haluamme|Syötkö|olen, on|menemme|ei tarvitse|puhuvat, nauravat|juovat, en juo|Tarvitsetteko|uivat|katsovat|häiritsen|ei soi|ei osaa|emme puhu");
addExerciseAnswers("extra",11,"sohvalla|mukavassa kaupungissa|terassilla|rannalle|kirjassa|kerrostaloon|Kanadasta|lattialta");
addExerciseAnswers("extra",12,"Itä-Suomeen|matkalla|Porvoosta|kaupassa|Lappeenrantaan|Lappeenrannassa|asunnossa|hotelliin|Lappeenrannasta|Olavinlinnassa|viihtyisässä kahvilassa|Savonlinnassa|autossa|uimarannalle|kioskille|rannalta|Savonlinnasta|Kuopiossa|vanhassa omakotitalossa|korkeassa tornissa|keskustassa|torille|keittiössä|Porvooseen|kotona|Suomessa|maahan");
addExerciseAnswers("extra",14,"pienessä|suuressa suomalaisessa|talvella|vedessä|kieltä|valkoisella|Suuressa olohuoneessa|uuden|pitkää kappaletta|lauseessa, pientä|järvet|kirjettä|postiin|vuotta|nuorta ihmistä|ranskalaista naista|onnea|kuukautta");
addExerciseAnswers("extra",15,"suklaata|pullaa|hyvää|kahvia|kahvista|teetä|appelsiinimehua|mehu|cokista|limusta|jäätelöä|vaniljajäätelöä|vaniljasta|minttujäätelöä|ihanaa|saunamakkaraa|saunaolutta|kylmää|olutta|siideristä|limua|greippilimu");
addExerciseAnswers("extra",17,"pieneen maahan, pienessä maassa, pienestä maasta|aurinkoiselle rannalle, aurinkoisella rannalla, aurinkoiselta rannalta|uuteen kauppakeskukseen, uudessa kauppakeskuksessa, uudesta kauppakeskuksesta|pitkälle ostoskadulle, pitkällä ostoskadulla, pitkältä ostoskadulta|suureen olohuoneeseen, suuressa olohuoneessa, suuresta olohuoneesta|tuuliselle merelle, tuulisella merellä, tuuliselta mereltä");
