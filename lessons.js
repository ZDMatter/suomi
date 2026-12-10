const firstLessons = [
  {id:"pronouns", title:"Personal pronouns", icon:"👋", tint:"#e2effd", description:"Meet minä, sinä, and friends."},
  {id:"olla", title:"The verb olla", icon:"💬", tint:"#e1f0ff", description:"Say who and where you are."},
  {id:"vowels", title:"Vowel harmony", icon:"🎯", tint:"#dfefff", description:"Pick Finnish endings by sound."},
  {id:"conversation", title:"First conversation", icon:"☕", tint:"#def4e9", description:"Try a few everyday exchanges."}
];

const pronouns = [
  ["minä","I","olen","mä oon"],["sinä","you (one person)","olet","sä oot"],
  ["hän","he or she","on","se on"],["me","we","olemme","me ollaan"],
  ["te","you (several people)","olette","te ootte"],["he","they (people)","ovat","ne on"]
];
const weekdays = [
  ["maanantai","Monday","maanantaina"],["tiistai","Tuesday","tiistaina"],
  ["keskiviikko","Wednesday","keskiviikkona"],["torstai","Thursday","torstaina"],
  ["perjantai","Friday","perjantaina"],["lauantai","Saturday","lauantaina"],
  ["sunnuntai","Sunday","sunnuntaina"],["viikonloppu","weekend","viikonloppuna"]
];
const numbers = ["nolla","yksi","kaksi","kolme","neljä","viisi","kuusi","seitsemän","kahdeksan","yhdeksän","kymmenen"];
const letters = "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Å Ä Ö".split(" ");
const letterNames = "aa bee see dee ee äf gee hoo ii jii koo äl äm än oo pee kuu är äs tee uu vee kaksois-vee äks yy tseta ruotsalainen-oo ää öö".split(" ");

const firstDeck = {
  "Sanasto": [
    ...pronouns.map(([f,e])=>[f,e]),["se","it"],["ne","they (things)"],
    ["opettaja","teacher"],["nimi","name"],["etunimi","first name"],["sukunimi","surname"],
    ["minun","my"],["sinun","your"],["kuka","who"],["mikä","what"],["milloin","when"],
    ["suomen kurssi","Finnish course"],["kurssipäivä","class day"],["paikka","place or seat"],
    ["vapaa","free or available"],["tämä","this"],["tässä","here (when presenting something)"],
    ["täällä","here (in this place)"],["ja","and"],["joo","yes (casual)"],["kyllä","yes"],
    ["ei","no"],["okei","okay"],["hyvä","good"],["kiva","nice"],["kello","clock or ‘at’ with a time"],
    ["toissapäivänä","the day before yesterday"],["eilen","yesterday"],["tänään","today"],
    ["huomenna","tomorrow"],["ylihuomenna","the day after tomorrow"]
  ],
  "Fraasit": [
    ["Hei! / Moi! / Terve!","Hi!"],["Hyvää huomenta!","Good morning!"],
    ["Hyvää päivää!","Good day!"],["Hyvää iltaa!","Good evening!"],
    ["Hyvää yötä! Nuku hyvin!","Good night! Sleep well!"],["Tervetuloa!","Welcome!"],
    ["Mikä sinun nimi on?","What’s your name?"],["Minun nimi on Aino.","My name is Aino."],
    ["Tässä on Leo.","This is Leo."],["Hauska tutustua!","Nice to meet you!"],
    ["Kiitos samoin!","Thanks, you too!"],["Mitä kuuluu?","How are you?"],
    ["Minulle kuuluu hyvää.","I’m doing well."],["Ihan hyvää, kiitos.","Pretty good, thanks."],
    ["Entä sinulle?","And you?"],["Miten se kirjoitetaan?","How is it spelled?"],
    ["Kuinka vanha sinä olet?","How old are you?"],["Onko tämä paikka vapaa?","Is this seat free?"],
    ["Kiitos!","Thanks!"],["Ei kestä!","You’re welcome!"],["Ole hyvä!","Here you go!"],
    ["Anteeksi!","Excuse me! / Sorry!"],["Ei se mitään!","No worries!"],
    ["Hyvää ruokahalua!","Enjoy your meal!"],["Kiitos ruoasta!","Thanks for the meal!"],
    ["Kippis! / Skool!","Cheers!"],["Hei hei! / Näkemiin!","Bye! / Goodbye!"],
    ["Nähdään huomenna!","See you tomorrow!"],["Hauskaa viikonloppua!","Have a nice weekend!"]
  ],
  "Days": weekdays.flatMap(([f,e,on])=>[[f,e],[on,f==="viikonloppu"?"on the weekend":"on "+e]]),
  "Numbers": [...numbers.map((f,i)=>[f,String(i)]),["yksitoista","11"],["neljätoista","14"],
    ["kaksikymmentä","20"],["kaksikymmentäkaksi","22"],["kolmekymmentäviisi","35"],
    ["sata","100"],["tuhat","1,000"],["miljoona","1,000,000"],["miljardi","1,000,000,000"]],
  "Alphabet": letters.map((letter,index)=>[letter,letterNames[index]])
};

const questionsByLesson = {
  pronouns: pronouns.map(([f,e,verb],i)=>{
    const phrases = ["Aino.","kurssilla.","opettaja.","täällä.","Suomessa.","Helsingissä."];
    return [`___ ${verb} ${phrases[i]}`,`Choose the Finnish pronoun for “${e}”.`,f,
      [1,2,3].map(offset=>pronouns[(i+offset)%pronouns.length][0]),`${f} means “${e}” and pairs with ${verb}.`];
  }),
  olla: [
    ["Minä ___ Leo.","I’m Leo.","olen",["olet","on","olemme"],"Minä (I) pairs with olen."],
    ["Kuka sinä ___?","Who are you?","olet",["olen","on","olette"],"Sinä means one person and pairs with olet."],
    ["Tänään ___ perjantai.","Today is Friday.","on",["olen","ovat","olet"],"Tänään on is the pattern for saying what day it is."],
    ["Me ___ kurssilla.","We’re in class.","olemme",["olette","ovat","on"],"Me (we) pairs with olemme."],
    ["Missä te ___?","Where are you? (to a group)","olette",["olemme","ovat","olet"],"Te (you, plural) pairs with olette."],
    ["Aino ja Leo ___ Helsingissä.","Aino and Leo are in Helsinki.","ovat",["on","olemme","olette"],"Aino and Leo are two people. Use ovat, as with he (they)."],
    ["Minun nimi ___ Sara.","My name is Sara.","on",["olen","olet","ovat"],"The subject is nimi (name), so use on."]
  ],
  vowels: [
    ["talo + ___","In the house","-ssa",["-ssä"],"Talo has a and o, so it takes -ssa: talossa."],
    ["kylä + ___","In the village","-ssä",["-ssa"],"Kylä has y and ä, so it takes -ssä: kylässä."],
    ["Pori + ___","In Pori","-ssa",["-ssä"],"The o decides. The i is neutral: Porissa."],
    ["Mikkeli + ___","In Mikkeli","-ssä",["-ssa"],"Mikkeli has only e and i, so use -ssä: Mikkelissä."],
    ["Jyväskylä + ___","In Jyväskylä","-ssä",["-ssa"],"Y and ä take -ssä: Jyväskylässä."],
    ["suklaajäätelö + ___","In the chocolate ice cream","-ssä",["-ssa"],"The final part, jäätelö, decides: suklaajäätelössä."]
  ],
  conversation: [
    ["Hei, mikä sinun nimi on?","Introduce yourself as Sara.","Olen Sara.",["Tässä on Sara.","Nähdään, Sara!","Kiitos, Sara."],"Olen Sara and Minä olen Sara both mean “I’m Sara.”"],
    ["Hauska tutustua!","Reply “Thanks, you too!”","Kiitos samoin!",["Nuku hyvin!","Ei se mitään!","Anteeksi!"],"Kiitos samoin is a natural response to “Nice to meet you!”"],
    ["Mitä kuuluu?","Say “Good, thanks. And you?”","Hyvää, kiitos. Entä sinulle?",["Minun nimi on Leo.","Hyvää yötä!","Nähdään huomenna!"],"Entä sinulle? returns the question to the other person."],
    ["Milloin kurssi on?","Say “The class is on Thursday.”","Kurssi on torstaina.",["Tänään on torstai.","Kurssi on tiistaina.","Kurssi on perjantaina."],"Torstai is Thursday. Torstaina means “on Thursday.”"],
    ["Kiitos!","Reply “You’re welcome!”","Ei kestä!",["Hyvää ruokahalua!","Tervetuloa!","Mitä kuuluu?"],"Ei kestä is a common reply to thanks."],
    ["You want to write a new friend’s name.","Ask “How is it spelled?”","Miten se kirjoitetaan?",["Missä sinä olet?","Kuka hän on?","Kuinka vanha sinä olet?"],"Miten means “how.”"]
  ]
};

const firstQuestions = Object.entries(questionsByLesson).flatMap(([lesson, rows])=>
  rows.map(([prompt, clue, answer, alternatives, why], index)=>({
    id:`${lesson}-${index}`, lesson, prompt, clue, answer, options:[answer,...alternatives], why
  }))
);
