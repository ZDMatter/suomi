function translateReading(chapterNumber,pages,...sections) {
  const reading = readings[chapterNumber].find(entry=>entry.pages===pages);
  sections.forEach((section,index)=>{
    section.trim().split("\n").forEach((translation,i)=>{
      reading.sections[index].paragraphs[i].english = translation.trim();
    });
  });
}

translateReading(1,"11",
`Excuse me, is there a Finnish class here?
Yes, there is. This is Finnish 1.
Good. Is this seat free?
It is.
Great. Hi, I’m Alex. Who are you?
I’m Olga. Nice to meet you!
Thanks, you too!`,
`Hi, Olga! How are you?
Hi, Pedro! I’m doing well, thanks. And you?
Pretty good, thanks.
Alex, this is Pedro.
Hi, Pedro. My name is Alex. Nice to meet you!
Nice to meet you!`,
`Hi, and welcome to the Finnish course! This is Finnish 1, and I’m the teacher. My name is Päivi Koskela.
Excuse me, how do you spell that?
My first name is spelled P - Ä - I - V - I, and my surname is K - O - S - K - E - L - A.
Okay, thanks.
Class is on Monday, Wednesday, and Thursday. It runs from 6 to 8 p.m.`);

translateReading(2,"29",
`Class ends at 8 p.m. The other students go home, but Alex, Olga, and Pedro go to the kiosk. Alex and Pedro buy ice cream. The ice cream costs €3. Olga doesn’t buy any because she’s saving money. Then they sit in the park, talk, and laugh.`,
`Pedro, what nationality are you?
I’m Brazilian. And you?
I’m Russian. And Alex, where are you from?
I’m from Johannesburg, South Africa.
Oh, what language do you speak?
My first language is English, but I also speak a little Spanish. Pedro, is Spanish your first language?
No, I don’t speak Spanish. In Brazil we speak Portuguese.
Oh, right!`,
`Then Alex drives home. Pedro and Olga go to the bus stop.
Where do you live?
I live in Puistola. It’s in northern Helsinki. I take the number 75 bus home.
I live in Espoo. I go home first by bus and then by metro.
Hey, here comes my bus! Bye, see you tomorrow!
See you, bye!`);

translateReading(2,"31",
`I’m Pedro. I’m Brazilian. I’m from São Paulo, Brazil. I speak Portuguese.
My name is Olga. I’m Russian. I’m from St. Petersburg, Russia. I speak Russian. I don’t speak English.
I’m Alex. I’m South African. I’m from Johannesburg, South Africa. My first language is English. I also speak a little Spanish.`);

translateReading(2,"33",
`Hi.
Hi. How much is the ice cream?
One scoop is €3, and two scoops are €5.
Okay. I’ll have two scoops of chocolate, then.
Okay. And for you?
I’ll have two scoops as well, vanilla and strawberry.
All right. Anything else?
No, thanks.
Here you go. €10 altogether. Is that on one bill?
Yes. I’ll pay for these. By card, please.
Thanks. Do you need a receipt?
No, thanks.
All right.
Thanks, bye!
Thanks, bye!`);

translateReading(3,"57",
`Mikko is a good friend of Pedro’s. Mikko is Finnish, but he now lives in São Paulo, Brazil. Today Pedro makes a video call to Mikko.
Hi, Mikko! Are you at work already?
Hi! Not yet. It’s only 7:30 here.
Oh, right. So, how are you?
Pretty good, but the weather is bad right now. It’s pouring again today, and it’s windy.
Really? Here the sun is shining, and it’s really warm, 25 degrees. It’s so light at night that it’s hard to sleep.
Ha ha, Finland’s bright summer nights! Enjoy them now. It’ll be dark in November.
Yeah, so I’ve heard!`,
`What else is new? Have you found a job yet?
Not yet. I’m looking for work, but it isn’t easy. I’m taking a Finnish class now.
That’s great! What’s the class like?
It’s really good! The teacher is nice, and my friends Olga and Alex are in the same class. We have class on Mondays, Wednesdays, and Thursdays.
Three times a week! Wow! Soon you’ll speak Finnish as well as I do!
Ha ha. I’m sure I will.`,
`Are you still living in Hanna’s student apartment in Espoo?
Yes, but we’re moving in September. Our new home is in Helsinki.
Sounds good! But hey, I have to leave for work now. Say hi to Hanna!
Thanks, I will! Bye!
Bye!`);

translateReading(3,"63",
`Pedro wants to sign up for a Finnish course. He goes to the adult education center’s office.
Hi!
Hi! I’d like to sign up for a level-two Finnish course.
Right. The next Finnish 2 course starts tomorrow.
As soon as tomorrow? No, that doesn’t work for me.
Well, there’s another course in September.
Yes, that sounds good. Are there still places on the course?
One moment, I’ll check. Yes, there are still a couple of places available.
Okay, great.
Could you tell me your name?
Pedro Ribeiro.
Sorry, could you say that again?
My first name is Pedro and my surname is Ribeiro.
Okay, thanks. Could I have your personal details as well? Here’s the form.
Okay, thanks.`,
`Excuse me, could you help me? What does “postal town” mean?
It’s the town or city where you live.
Okay, Espoo then. Good. This is done now. Thanks for your help!
Thank you. You’re registered now. The bill will come by email next week.
Okay, thanks. Bye.`);

translateReading(4,"87–88",
`I’m Olga. I’m married to Veijo. Veijo is Finnish. I love him. We have one child. She’s a cute four-year-old girl named Julia.
We live in Helsinki, but Veijo works in Espoo. He’s a bus driver.
I don’t have a job in Finland yet, but I’m looking for one. I’m a student now. I’m in the same Finnish class as Pedro and Alex.`,
`My name is Alex, and I’m 31 years old. I’m tall and slim, and I like sports. I’m calm and maybe also a little shy. I’m divorced, and I’m single now.
I don’t have family in Finland, but I have a large extended family in South Africa. I have two younger sisters, an older brother, four aunts, three uncles, and 18 cousins.
I’m a Helsinki resident now. I have a nice apartment in eastern Helsinki. It has two rooms and a kitchen. I like my apartment because it’s bright and cozy. The building has four floors.`,
`My name is Pedro. I’m a talkative and cheerful Brazilian. I have black curly hair and dark eyes. I’m 178 cm tall.
My girlfriend Hanna is Finnish. She’s a student and also works in a shop. We don’t have a car. We ride our bikes a lot.
I also have a Finnish friend, Mikko, but he doesn’t live in Finland now. He works in Brazil.`);

translateReading(4,"92",
`Pedro goes to a clothing shop. He’s looking for a denim jacket.
Hi, can I help?
Thanks, I’m just looking.
Pedro wants to browse on his own at first. Later he talks to the sales assistant.
Excuse me, do you have this in a large?
One moment, I’ll check. Yes, we do. Here you go.
Okay, thanks. Do you have it in black too?
Unfortunately, we don’t.
Okay. Um, where’s the fitting room?
It’s at the back over there.`,
`I’ll take this jacket.
Okay. Do you have our loyalty card? It gives you a 10 percent discount today.
Really? Yes, I do. Here you go.
Thanks. Do you need a plastic bag?
No, thanks. I have my own bag.
That’ll be €60.10, then.
Thanks.
Would you like a receipt?
Yes, please.
Here you go. Have a nice weekend!
Thanks, bye!
Bye.`);

translateReading(5,"115–116",
`I’m Lauri Mäkelä. I’m a Finnish man and a father. I have a wife and two children.
I wake up at six when the alarm goes off. I shower first and then get dressed.
After that, I make breakfast in the kitchen and read the newspaper. When Tuula and the children wake up, we have breakfast together. The children usually eat cereal, and I eat bread. Tuula doesn’t eat anything in the morning. She just drinks coffee.`,
`I leave for work at 7:15. I work in a lunch restaurant. I’m a cook. At work I make food with three coworkers.
In the morning, Tuula walks Emma to daycare. Then she takes the bus to work. She works at a pharmacy.
Kalle cycles to school. Today school ends at two. After school Kalle plays football with a friend.`,
`We often do something together in the evenings. Today Kalle and I go to the indoor pool. We swim for two hours.
Emma and Tuula don’t come to the pool. They go to a shoe shop because Emma needs summer shoes. She picks pink sandals.
At home Tuula cooks. After the meal, the children want to watch TV.
I’m tired already, but the children aren’t. Tuula and the children read a book. At nine, the children brush their teeth. Then we say “good night,” and the children go to bed.`);

translateReading(5,"121",
`Morning, Kalle. Did you sleep well?
Mm-hmm…
Do you want some cereal?
Yes.
Mum is going shopping with Emma this evening. Will you come swimming with me?
Oh, today? What time?
Well, does half past four work? I’ll come straight from work.
Um, I can’t make it by half past four. I’m going to play football with Jussi after school. And I have to eat, too.
Well, does five work?
Yeah, that works! Where shall we meet?
Let’s meet at the pool.
Okay.`);

translateReading(6,"147",
`FOR RENT
45 m². Two rooms, a kitchen, and a balcony. Puistotie 20, Helsinki. Rent €870/month, plus a €14 water charge per person per month.
A bright two-room apartment in good condition in an apartment building in Lehtelä. Quiet location on Puistotie in a pleasant neighborhood. Third floor, no elevator. The apartment has a small balcony. There’s room for a dining table in the large kitchen. The sauna and laundry room are in the basement. Parking is in the front yard. Available September 1. Deposit of two months’ rent. Please get in touch by email.`,
`Hanna, look, this looks good!
Is it a two-room apartment?
Yes. Forty-five square meters.
What area is it in?
Um, wait, I’ll look… It’s in Lehtelä, on Puistotie. Isn’t that quite a nice area?
Yes, it is! There’s a train from Lehtelä to the city center. How much is the rent?
€870 plus water charges.
Wow, that’s really expensive!
It is, but shall we go and see it anyway?
Sure. When’s the viewing?
I don’t know. There’s only an email address here.
Okay, then we’ll have to write and ask.`);

translateReading(6,"148",
`It’s afternoon. The Mäkeläs are sitting in the kitchen eating lunch. Kalle looks out the window. A big van drives into the yard. A man takes lots of brown boxes out of the van and puts them onto the street. A woman carries the boxes from the street into the building. Emma and Kalle go outside. They want to see what’s happening in the yard.
Hi, who are you?
Hi, I’m Pedro. I’m moving into apartment number five today.
I’m Kalle, and this is Emma. We live in number six. You’re our new neighbor.
Nice to meet you!`,
`Do you need help?
Yes, thanks.
What can I do?
You could take this lamp to the table in the living room.
And me?
Well, take that little box and carry it to the kitchen. I’ll carry these chairs. I’ll go to the basement first and come up afterward.
Okay. We’ll go upstairs now. Is the door open?
No, but my girlfriend Hanna is home.`);

translateReading(6,"153",
`Jokinen Building Maintenance.
Good morning. This is Pedro Ribeiro. I’m a new resident at Puistotie 4.
Hello.
Um… I’d like to book a sauna slot.
All right. What’s your apartment number?
C 32.
Okay, yes, Lahtinen and Ribeiro?
Yes.
One moment… The sauna in your building still has openings on Tuesday at 5 p.m. and Friday at 9 p.m. All the other slots are booked.
I see… Well, I think we’ll take Friday. Is it a one-hour slot?
Yes, from 9 to 10 p.m. It’s €12 a month.
Okay. How do I pay for it?
The bill will come in the mail. And your slot starts this week.
Great, thanks so much!
Thank you, goodbye.`);

translateReading(7,"185",
`At the weekend, Pedro and Hanna go to Tampere. First they visit Hanna’s Aunt Kyllikki.
Hi! It’s good to see you after so long!
You too!
There’s a little gift for you in this bag. Here you are!
Oh, thank you so much! Would you like coffee? I have some fresh sweet buns, too.
Yes, please. We’d love some.
Come to the table! How was the trip? Did you come by car or by train?
By train. We had a nice trip, though the train was almost half an hour late.`,
`So what are you planning to do here?
Hanna wants to show me all the important places because this is my first time here.
Yes, we’ll definitely visit the Tammerkoski rapids and the Vapriikki Museum Centre. We’ll have lunch in the market hall, then visit the Pyynikki observation tower.
Good idea. The views from there are wonderful, and its café has delicious doughnuts.
It does! And if we have the energy, we might also visit the Moomin Museum or Särkänniemi amusement park.
And I want to try black sausage. My friend Alex said it’s a Tampere specialty.
Yes, it is. We usually eat it with lingonberry jam. By the way, where are you staying?`,
`We have a room at Hotel Pirkka. They had a good weekend deal.
Oh, that’s a nice place!
Yes, and tomorrow we’ll see my Tampere friends Paula and Ilkka. They have a cottage on a little island on Lake Näsijärvi. We’ll go there in their new boat.
It’s really nice to go to the cottage. I like taking a sauna and swimming in the lake.
Yes, and even though we meet only a couple of times a year, we always have a really good time together.
I’m sure you do!`);

translateReading(7,"190",
`Hanna and Pedro arrive at Hotel Pirkka. Hanna goes to the hotel reception.
Hi! We have a reservation under the name Lahtinen.
Yes, one moment. I’ll check on the computer. Here it is, a room for two for one night.
Yes, that’s right.
Could you fill in your personal details here?
Yes, of course.
Will you pay now or tomorrow?
I can pay now.
Great, that’s €100 altogether, including breakfast.
All right.
Your room is on the fourth floor, number 418. Here are your key cards. Breakfast is from seven to ten. You need to check out by noon.
Is there a sauna here too?
Yes. The sauna area is on level P1.
Okay, thanks a lot.
Thank you, and have a nice day!`);

translateReading(8,"221–222",
`Today is Saturday, September 3. Hanna and Pedro are having a housewarming party at their new home this evening.
Pedro, could you go to the shop? I’ll vacuum and wash the floors in the meantime.
Okay. I’ll write a shopping list first. Shall we make pasta salad and meatballs?
Yes, let’s. And could you bake that wonderful lemon cake your mum makes? It’s so good!
Of course I can.
Great! Buy some nice bread too.
Yes. And something to drink, of course.`,
`The guests arrive at 7 p.m. Janita and Pedro look around the apartment.
You have a lovely home!
Thanks! We really like it too.
It’s so spacious and bright. How many square meters is the apartment?
Forty-five.
Oh, I see. It’s nice that the kitchen is big enough for a dining table.
Yes, it’s really good, because the kitchen is also our workspace. I always do my homework at this table.
Same at our place. The laptops and study papers are always on the dining table.`,
`Olga, Alex, and Pedro stand by the dining table and talk.
This salad is really good!
I think so too!
Pedro, what’s in this?
Well, there’s pasta, corn, olives, garlic, chicken, and chili oil.
Ah, that’s why it tastes a bit spicy.
Yes. I hope it isn’t too spicy?
No, no, it’s just right.
It is. And that lemon cake looks delicious.
I hope it tastes good too! Hey Hanna, is the coffee ready?
Yes, it is. Come and have some coffee and cake!`);

translateReading(8,"230",
`Alex takes the bus to the housewarming party. He can’t find Pedro and Hanna’s building, so he calls Pedro.
Hi, Pedro. I have a problem. I can’t find my way there.
Oh, okay. Where are you now? Are you still on the bus?
No. I’m standing at the bus stop. There’s a kiosk right here and a pizza place across the road.
I see. You’re very close.
Great! Which way should I go from here?
Can you see the X-market?
Yes, I can.
Walk that way and turn right at the first intersection onto Puistotie. Go straight for about 100 more meters. Ours is the big gray building on the left.
Got it, thanks. See you soon!`);

translateReading(9,"255–256",
`Today is Alex’s first day at work at Mix-Elektro Ltd. In the morning he’s so nervous that he can’t eat breakfast.
At nine, Alex’s boss Jari is waiting for him at the company’s main entrance. First, Jari gives Alex his work access card. Then they take the elevator to Mix-Elektro’s office on the second floor.`,
`All right, Alex. First I’ll show you your workstation. It’s here.
Okay.
You can put your coat and other things in that locker. You don’t need a key, because it has a combination lock.
Great!
I’ll show you around first, and a little later you’ll meet the other people on our team.
Nice. How many people are on our team?
Seven in all. Everyone except Veli-Matti Rantanen is here today. Our weekly meeting starts at ten. You’ll meet them all there.
Great.
I’ll also tell you about the team’s new project at the meeting.
Got it.`,
`All right, let’s carry on with the tour. Over there is our IT department. Jarno and Viivi sit there. You can always ask them for advice if you have a problem with your computer.
Can I get my username and password from them too?
Yes, you can. The kitchen is here on the right, and there are a couple of meeting rooms at the end of the hall.
Okay.
You can get coffee or tea from this machine whenever you like. And if you bring your own lunch, you can put it in the fridge here.
Does everyone usually bring their own lunch?
No, we often eat at the lunch place downstairs.
Good to know.
Oh, it’s almost ten already! Let’s go straight to the meeting room.
Okay, I’ll just grab my laptop quickly!`);

translateReading(9,"261",
`At 12:30 Alex and Jari go to a small lunch restaurant.
Hi!
Hi! What’s on the lunch menu today?
We have three dishes: chicken risotto, pumpkin soup, and smoked salmon salad. They’re all €10.50.
Okay, I think I’ll have the pumpkin soup.
And I’ll have the chicken risotto, please.
Will you be eating here, or is this to go?
We’ll eat here.
Are you paying together or separately?
Separately, please.
Okay. Here’s your order number. The food will come to your table shortly. You can help yourselves to salad over there.
Does lunch include coffee?
Yes, it does.
Thanks.`);
