// Kasa course content. Edit this file to change lessons; index.html holds the app itself.
//
// In every list of options the FIRST one is the right answer. The app mixes the order.
// Each level is a path: its lessons, then its story, then a test made from the lessons.
// Keep level, lesson and story ids the same once published: progress is saved under them.

const tip = (title, text, examples) => ({ kind: "tip", title, text, examples });
const choice = (prompt, options, why) => ({ kind: "choice", prompt, options, why });
const listen = (say, prompt, options) => ({ kind: "listen", say, prompt, options });
const gap = (sentence, options, why) => ({ kind: "gap", sentence, options, why }); // ___ marks the space
const build = (hint, target) => ({ kind: "build", hint, target });
const read = (target) => ({ kind: "speak", target });
const reply = (them, options, why) => ({ kind: "reply", them, options, why });
const answer = (prompt, target) => ({ kind: "answer", prompt, target });

const STAGES = [
  {
    id: "u1", story: "story-neighbour", num: "Level 1", title: "Good conversations",
    desc: "Meet people, talk about yourself and keep a chat going.",
    phrases: ["Nice to meet you.", "How was your day?", "Sorry, could you say that again?", "Could you speak a little slower, please?", "What does that word mean?", "It was lovely talking to you."],
    lessons: [
      { id: "u1-l1", title: "Meeting someone new", steps: [
        tip("Say who you are", "Three short sentences are enough: your name, where you are from, and what you do.", ["Hello, my name is Efua.", "I'm from Kumasi.", "I sell clothes."]),
        reply("Hello, I'm Grace. Nice to meet you.", ["Nice to meet you too. I'm Efua.", "I'm fine, thank you.", "See you tomorrow."], "When someone says “Nice to meet you”, say “Nice to meet you too”."),
        gap("Where ___ you from?", ["are", "do", "is"], "Use “are” with “you”: Where are you from?"),
        choice("Someone asks: “What do you do?” What do they want to know?", ["Your job", "How you feel", "What you are doing this minute"], "“What do you do?” is a question about your work."),
        build("Ask about someone's home", "Where do you live?"),
        read("I'm from Kumasi, but I live in Accra now."),
        answer("Someone asks: “Tell me about yourself.” Say your name, where you are from and what you do.", "My name is Efua. I'm from Kumasi and I sell clothes.")
      ] },
      { id: "u1-l2", title: "Talking about every day", steps: [
        tip("He, she and it need an s", "For things people do every day, add s after he, she or a person's name.", ["I work in a shop.", "She works in a shop.", "My son goes to school."]),
        gap("My sister ___ in a hospital.", ["works", "work", "working"], "My sister = she, so add s: works."),
        gap("I ___ up at five every morning.", ["get", "gets", "getting"], "With “I” there is no s: I get up."),
        choice("Which sentence is right?", ["He doesn't like fish.", "He don't like fish.", "He doesn't likes fish."], "Use “doesn't” with he. The next word has no s: doesn't like."),
        build("Say what your brother does", "My brother drives a taxi."),
        listen("I usually finish work at six, but on Fridays I finish at four.", "When does she finish on Fridays?", ["At four", "At six", "At five"]),
        read("She cooks dinner and he washes the dishes."),
        answer("What do you do every morning? Say two things.", "I get up at five and I make breakfast for my family.")
      ] },
      { id: "u1-l3", title: "Asking good questions", steps: [
        tip("Do or does?", "Start with do for I, you, we and they. Start with does for he, she and it.", ["Do you like it here?", "Does she speak English?", "Where do they live?"]),
        gap("___ your husband work in town?", ["Does", "Do", "Is"], "Your husband = he, so use “Does”."),
        gap("What time ___ you start work?", ["do", "does", "are"], "Use “do” with “you”."),
        build("Ask about children", "How many children do you have?"),
        reply("I have two daughters and a son.", ["That's lovely. How old are they?", "Yes, I do.", "He is a teacher."], "Asking one more question keeps the chat going."),
        listen("Do you live near here, or did you come by bus?", "What does the person want to know?", ["If you live close by", "If you like buses", "If you are leaving"]),
        read("How long have you lived here?"),
        answer("You meet a new neighbour. Ask one question about their family.", "Do you have any children?")
      ] },
      { id: "u1-l4", title: "When you don't understand", steps: [
        tip("It is fine to ask", "People like it when you ask. These sentences help in any place.", ["Sorry, could you say that again?", "Could you speak a little slower, please?", "What does that word mean?"]),
        choice("Someone speaks too fast. What is the best thing to say?", ["Could you speak a little slower, please?", "You are too fast.", "Stop talking."], "“Could you … please?” is a polite way to ask."),
        gap("Sorry, I ___ hear you.", ["didn't", "don't was", "not"], "Use “didn't” for something that just happened."),
        reply("The meeting is on the thirteenth.", ["Sorry, did you say thirteen or thirty?", "Yes, it is a meeting.", "I don't like it."], "Thirteen and thirty sound alike, so check."),
        listen("Take the second door on the left, not the first one.", "Which door is it?", ["The second on the left", "The first on the left", "The second on the right"]),
        build("Ask about a word", "What does this word mean?"),
        read("Sorry, could you say that again, please?"),
        answer("Someone gives you an address, but you did not hear it well. What do you say?", "Sorry, I didn't hear the address. Could you say it again, please?")
      ] }
    ]
  },
  {
    id: "u2", story: "story-market", num: "Level 2", title: "Selling and shopping",
    desc: "Prices, customers, bargaining, change and returns.",
    phrases: ["How can I help you?", "How much is this?", "That's too much for me. Can you reduce it?", "The best price I can give you is forty cedis.", "Here is your change.", "Can I have a receipt, please?"],
    lessons: [
      { id: "u2-l1", title: "Helping a customer", steps: [
        tip("Welcome your customer", "Greet first. Then offer help. Then give time to look.", ["Good morning. How can I help you?", "Please take your time.", "Let me know if you need anything."]),
        reply("I'm just looking, thank you.", ["That's fine. Take your time.", "You must buy something.", "How are you called?"], "A relaxed answer keeps the customer in your shop."),
        gap("We have this dress ___ blue and green.", ["in", "at", "on"], "Use “in” for colours: in blue."),
        choice("A customer asks for a size you do not have. What do you say?", ["Sorry, we don't have that size. Would you like to see another one?", "No.", "You are too big for it."], "Say sorry, then offer something else."),
        build("Offer to help", "Would you like to try it on?"),
        listen("Do you have these shoes in a size thirty-nine?", "What size does the customer want?", ["39", "49", "35"]),
        read("Let me know if you need anything."),
        answer("A customer walks in. Greet them and offer to help.", "Good afternoon. Welcome. How can I help you?")
      ] },
      { id: "u2-l2", title: "Prices and bargaining", steps: [
        tip("How much is, how much are", "Use is for one thing. Use are for more than one.", ["How much is this bag?", "How much are these shoes?", "They are sixty cedis."]),
        gap("How much ___ the tomatoes?", ["are", "is", "do"], "Tomatoes are more than one, so use “are”."),
        reply("That's too expensive for me.", ["I can give it to you for fifty.", "Yes, I am expensive.", "It is a bag."], "Offer a lower price if you can."),
        choice("Which one is a polite way to ask for a lower price?", ["Could you reduce it a little, please?", "Make it cheap now.", "Your price is bad."], "“Could you … a little, please?” sounds friendly."),
        gap("This one is ___ than that one.", ["cheaper", "cheap", "more cheap"], "To compare two things, add er: cheaper."),
        listen("One is fifteen cedis, but if you buy two, I'll give you both for twenty-five.", "How much are two?", ["25 cedis", "30 cedis", "15 cedis"]),
        build("Give your last price", "The best price I can give you is forty cedis."),
        answer("A customer says your price is too high. Offer a better price for two.", "If you buy two, I'll give you a better price.")
      ] },
      { id: "u2-l3", title: "Money and change", steps: [
        tip("When you take money", "Say the numbers aloud. It stops mistakes.", ["That's thirty-five cedis altogether.", "Out of fifty? Here is fifteen change.", "Do you have anything smaller?"]),
        choice("“Do you have anything smaller?” What does the seller want?", ["A note or coin of lower value", "A smaller bag", "A smaller dress"], "The seller does not have change for a big note."),
        listen("That's sixty-five altogether. Are you paying cash or by mobile money?", "How much must she pay?", ["65", "56", "75"]),
        reply("I gave you a hundred, but this is change for fifty.", ["I'm sorry. Let me check.", "That's not my problem.", "Thank you, goodbye."], "Stay calm, say sorry and check."),
        gap("You ___ me too much change.", ["gave", "give", "giving"], "It already happened, so use “gave”."),
        build("Ask how someone wants to pay", "Are you paying cash or by mobile money?"),
        read("Here is your change. Thank you very much."),
        answer("The payment has not come to your phone yet. Tell the customer politely.", "I'm sorry, the payment hasn't come through yet. Could you check your phone, please?")
      ] },
      { id: "u2-l4", title: "When something is wrong", steps: [
        tip("Explain the problem", "Say what you bought, when, and what is wrong.", ["I bought this yesterday.", "It doesn't work.", "Could I change it, please?"]),
        gap("I ___ this phone last week.", ["bought", "buy", "buyed"], "The past of buy is bought."),
        choice("Which sentence is right?", ["The zip is broken.", "The zip is break.", "The zip has broke it."], "Use “is broken” to describe the zip now."),
        reply("Do you have the receipt?", ["Yes, here it is.", "Yes, I am.", "It was raining."], "“Here it is” is what we say when we give something."),
        listen("We can't give your money back, but you can choose something else at the same price.", "What can the customer do?", ["Choose another thing", "Get the money back", "Come back tomorrow"]),
        build("Ask for a different one", "Could I change it for another one?"),
        read("I'm sorry about that. Let me find you a new one."),
        answer("You bought a kettle yesterday and it does not work. Tell the shop.", "I bought this kettle yesterday, but it doesn't work. Could I change it, please?")
      ] }
    ]
  },
  {
    id: "u3", story: "story-medicine", num: "Level 3", title: "Health and the clinic",
    desc: "Say what is wrong and understand what the doctor says.",
    phrases: ["I don't feel well.", "I have a pain here.", "It started two days ago.", "How often should I take it?", "I'm allergic to this medicine.", "Please call an ambulance."],
    lessons: [
      { id: "u3-l1", title: "Saying what hurts", steps: [
        tip("I have, or my … hurts", "There are two easy ways to talk about pain.", ["I have a headache.", "My back hurts.", "I have a pain in my chest."]),
        gap("My knees ___ when I climb the stairs.", ["hurt", "hurts", "hurting"], "Knees are more than one, so no s: hurt."),
        choice("You feel hot and you are shaking. What do you say?", ["I think I have a fever.", "I am a hot person.", "The weather is fine."], "A fever means your body is too hot because you are ill."),
        reply("Where does it hurt?", ["Here, on my left side.", "Since Monday.", "Yes, it does."], "“Where” asks for a place."),
        listen("I've had a sore throat and a cough, but no fever.", "What does she not have?", ["A fever", "A cough", "A sore throat"]),
        build("Talk about your stomach", "I have a pain in my stomach."),
        read("I feel dizzy and I have a headache."),
        answer("The nurse asks: “What seems to be the problem?” You have a bad headache.", "I have a bad headache and I don't feel well.")
      ] },
      { id: "u3-l2", title: "When did it start?", steps: [
        tip("For and since", "Use for with a length of time. Use since with the day or time it started.", ["I've had it for three days.", "I've had it since Monday.", "It started two days ago."]),
        gap("I've had this cough ___ two weeks.", ["for", "since", "ago"], "Two weeks is a length of time, so use “for”."),
        gap("She has been ill ___ Sunday.", ["since", "for", "ago"], "Sunday is when it started, so use “since”."),
        reply("How long have you felt like this?", ["Since yesterday morning.", "Two times.", "At the clinic."], "“How long” asks about time."),
        listen("The pain started on Tuesday, and it got worse last night.", "When did it get worse?", ["Last night", "On Tuesday", "This morning"]),
        build("Say when it started", "It started three days ago."),
        read("It hurts more at night."),
        answer("The doctor asks: “How long have you had the pain?” It started on Friday.", "I've had it since Friday.")
      ] },
      { id: "u3-l3", title: "Understanding medicine", steps: [
        tip("Listen for how many and when", "If you are not sure, always ask the pharmacist or doctor again.", ["Take one tablet twice a day.", "Take it after food.", "Finish all the medicine."]),
        choice("“Twice a day” means …", ["Two times each day", "Every two days", "For two days only"], "Twice = two times."),
        listen("Take one tablet three times a day, after meals.", "How many tablets is that in one day?", ["Three", "One", "Two"]),
        choice("“Do not take it on an empty stomach.” What should you do?", ["Eat before you take it", "Take it before you eat", "Stop eating"], "An empty stomach means you have not eaten."),
        gap("How ___ should I take it?", ["often", "long time", "many"], "“How often” asks how many times."),
        reply("Are you allergic to anything?", ["Yes, I'm allergic to penicillin.", "Yes, twice a day.", "No, I'm not hungry."], "Allergic means something makes you ill or gives you a rash. Always tell them."),
        build("Ask about food", "Should I take it before or after food?"),
        answer("You did not understand how to take the medicine. Ask the pharmacist.", "Sorry, could you tell me again how to take this medicine?")
      ] },
      { id: "u3-l4", title: "Getting help quickly", steps: [
        tip("In an emergency", "Say what help you need, where you are, and what happened. Short words are best.", ["Please call an ambulance.", "He can't breathe.", "We are at the bus station."]),
        choice("A man falls down and does not wake up. What do you say first?", ["Help! Please call an ambulance!", "Good afternoon, how are you?", "I have an appointment."], "Ask for help straight away."),
        reply("Emergency services. What has happened?", ["A woman has fallen and she can't stand up.", "I'm fine, thank you.", "I would like a ticket."], "Say what happened in one short sentence."),
        gap("My daughter has ___ her arm.", ["broken", "break", "broke"], "After “has”, use “broken”."),
        listen("Stay on the line. Don't move her, and keep her warm.", "What should you not do?", ["Move her", "Stay on the line", "Keep her warm"]),
        build("Tell them where you are", "We are outside the main market."),
        read("Please hurry. She can't breathe well."),
        answer("Your neighbour has cut his hand badly. Call for help and say what happened.", "Please send an ambulance. My neighbour has cut his hand badly.")
      ] }
    ]
  },
  {
    id: "u4", story: "story-clinic", num: "Level 4", title: "Phone calls and appointments",
    desc: "Speak clearly on the phone and make plans.",
    phrases: ["Hello, this is Efua speaking.", "Could I speak to Mr Boateng, please?", "Can I leave a message?", "I'd like to make an appointment.", "Can we change it to Thursday?", "The line is bad. I'll call you back."],
    lessons: [
      { id: "u4-l1", title: "Starting a call", steps: [
        tip("On the phone", "Say “This is …”, not “I am …”. Then say why you are calling.", ["Hello, this is Efua speaking.", "Could I speak to Mr Boateng, please?", "I'm calling about the job."]),
        choice("You call an office. What is the best way to begin?", ["Good morning. This is Efua Mensah speaking.", "Who are you?", "I am here."], "Greet, then give your name."),
        reply("Who's calling, please?", ["This is Efua Mensah.", "I'm calling.", "He is not here."], "They want your name."),
        gap("I'm calling ___ the room you advertised.", ["about", "for to", "of"], "Use “calling about” to give the reason."),
        listen("I'm afraid she's in a meeting. Can I take a message?", "Why can't she talk now?", ["She is in a meeting", "She is ill", "She went home"]),
        build("Ask for a person", "Could I speak to the manager, please?"),
        read("Hello, this is Efua speaking. How can I help?"),
        answer("Call a school. Say who you are and that you are calling about your son.", "Good morning. This is Efua Mensah. I'm calling about my son.")
      ] },
      { id: "u4-l2", title: "Making an appointment", steps: [
        tip("I'd like to …", "“I'd like” is short for “I would like”. It is more polite than “I want”.", ["I'd like to make an appointment.", "Is there anything on Friday?", "Ten o'clock is fine."]),
        gap("I'd like ___ see a doctor tomorrow.", ["to", "for", "that"], "After “I'd like”, use “to”."),
        reply("Would Tuesday at half past nine suit you?", ["Yes, that's fine, thank you.", "I am Tuesday.", "It was half."], "“Would it suit you?” means “Is it good for you?”"),
        listen("The doctor can see you at a quarter past two.", "What time is it?", ["2:15", "1:45", "2:45"]),
        choice("“Half past nine” is …", ["9:30", "8:30", "9:15"], "Half past nine is thirty minutes after nine."),
        build("Ask for another day", "Do you have anything on Friday morning?"),
        read("Could I come in the afternoon, please?"),
        answer("Call the clinic and ask for an appointment tomorrow morning.", "Hello. I'd like to make an appointment for tomorrow morning, please.")
      ] },
      { id: "u4-l3", title: "Changing a plan", steps: [
        tip("Talking about the future", "Use “I'm going to” for a plan. Use “I'll” when you decide now or promise.", ["I'm going to visit my mother on Sunday.", "I'll call you tonight.", "I won't be late."]),
        gap("The phone is ringing. ___ answer it.", ["I'll", "I'm going", "I was"], "You decide now, so use “I'll”."),
        choice("Which sentence is about a plan you already made?", ["I'm going to travel on Monday.", "I travelled on Monday.", "I travel every Monday."], "“Going to” is for plans."),
        reply("I'm sorry, we have to cancel your appointment today.", ["That's all right. Can I come tomorrow?", "Yes, I'm coming now.", "Thank you for the message yesterday."], "Cancel means it will not happen. Ask for a new time."),
        gap("I'm sorry, I ___ come today.", ["can't", "don't can", "not can"], "The opposite of can is can't."),
        build("Ask to move the day", "Can we change it to Thursday?"),
        listen("Your appointment has moved from Wednesday at ten to Thursday at eleven.", "When is the appointment now?", ["Thursday at 11", "Wednesday at 10", "Thursday at 10"]),
        answer("You are going to be twenty minutes late. Call and say sorry.", "I'm sorry, I'm going to be twenty minutes late.")
      ] },
      { id: "u4-l4", title: "Messages and bad lines", steps: [
        tip("When you can't hear well", "Tell the other person. Then repeat the important part.", ["The line is bad.", "You're breaking up.", "Let me repeat that."]),
        choice("“You're breaking up” on the phone means …", ["I can't hear all your words", "You are angry", "You are ending the call"], "The sound comes and goes."),
        listen("My number is oh two four, five five one, seven three nine.", "What are the last three numbers?", ["739", "793", "379"]),
        reply("Can I take a message?", ["Yes, please ask her to call me back.", "No, I am not a message.", "Yes, I took it."], "Say what you want the person to do."),
        gap("Please tell him that I ___.", ["called", "calling", "calls"], "You called a moment ago, so use the past."),
        build("End a bad call politely", "The line is bad, so I'll call you back."),
        read("Let me repeat that to be sure."),
        answer("Leave a short message for Mrs Owusu. Ask her to call you after five.", "Hello, this is Efua. Please ask Mrs Owusu to call me after five. Thank you.")
      ] }
    ]
  },
  {
    id: "u5", story: "story-interview", num: "Level 5", title: "Work",
    desc: "Talk about your experience and speak well at work.",
    phrases: ["I have five years of experience.", "I'm good with customers.", "When can I start?", "Could you show me how to do it?", "I've finished. What should I do next?", "I'm sorry I'm late."],
    lessons: [
      { id: "u5-l1", title: "What you did before", steps: [
        tip("Talking about the past", "Many words add ed. Some common words change completely.", ["I worked in a school.", "I went to Tema.", "I had my own shop."]),
        gap("I ___ in a restaurant for three years.", ["worked", "work", "was work"], "It is finished, so add ed: worked."),
        gap("Last year she ___ to Takoradi.", ["went", "goed", "go"], "The past of go is went."),
        choice("Which sentence is right?", ["I didn't work yesterday.", "I didn't worked yesterday.", "I not worked yesterday."], "After “didn't”, use the short word: work."),
        build("Ask about an old job", "Where did you work before?"),
        listen("I started as a cleaner, and after two years I became a supervisor.", "What is her job after two years?", ["Supervisor", "Cleaner", "Teacher"]),
        read("I sold clothes in the market for six years."),
        answer("What work did you do before? Say what and for how long.", "I sold clothes in the market for six years.")
      ] },
      { id: "u5-l2", title: "A job interview", steps: [
        tip("Show what you can do", "Say what you are good at, and give one example.", ["I'm good with customers.", "I have five years of experience.", "I learn quickly."]),
        reply("Why do you want this job?", ["I like working with people, and I want to learn more.", "Because I have no money.", "It is on Monday."], "Give a reason that is good for the employer too."),
        gap("I'm good ___ cooking.", ["at", "on", "to"], "We say “good at” a skill."),
        choice("They ask: “Do you have any questions for us?” What is a good answer?", ["Yes. What are the working hours?", "No, I'm tired.", "How old are you?"], "One question about the work shows you are interested."),
        gap("I ___ worked with children before.", ["have", "am", "has"], "Use “I have worked” for experience."),
        listen("The hours are eight to four, Monday to Friday, with one hour for lunch.", "Which day is free?", ["Saturday", "Friday", "Monday"]),
        build("Ask about the first day", "When would you like me to start?"),
        answer("They ask: “What are you good at?” Give one skill and one example.", "I'm good with customers. In my shop, many people came back every week.")
      ] },
      { id: "u5-l3", title: "Instructions at work", steps: [
        tip("Have to and don't have to", "“Have to” means you must. “Don't have to” means it is your choice.", ["You have to wear gloves.", "You don't have to come on Sunday.", "You mustn't smoke here."]),
        choice("“You don't have to stay late.” What does it mean?", ["You can go home on time", "You must stay late", "You are not allowed to stay"], "“Don't have to” means it is not necessary."),
        gap("She ___ to start at seven every day.", ["has", "have", "must"], "With she, use “has to”."),
        listen("First wash your hands, then put on your gloves, and then start cleaning.", "What do you do second?", ["Put on gloves", "Wash your hands", "Start cleaning"]),
        reply("Can you do this by lunchtime?", ["Yes, I'll finish it before twelve.", "Yes, I had lunch.", "Lunch is good."], "“By lunchtime” means before lunch or at lunch, not later."),
        build("Ask someone to teach you", "Could you show me how to do it?"),
        read("I've finished. What should I do next?"),
        answer("Your boss gives you a job, but you do not know how to do it. What do you say?", "I haven't done this before. Could you show me, please?")
      ] },
      { id: "u5-l4", title: "Problems at work", steps: [
        tip("Honest and calm", "Say sorry, give a short reason, and say what you will do.", ["I'm sorry I'm late. The bus broke down.", "I made a mistake.", "It won't happen again."]),
        reply("You're late today. Is everything all right?", ["I'm sorry. My bus broke down.", "You are late too.", "Yes, it is early."], "A short reason is enough."),
        gap("I'm sorry, I ___ a mistake.", ["made", "did", "make it"], "We say “make a mistake”. The past is “made”."),
        choice("You are ill and can't go to work. What do you say on the phone?", ["I'm not well, so I can't come in today.", "I don't want to come.", "Work is bad."], "“Come in” means come to work."),
        listen("I can cover your shift on Saturday if you take mine on Sunday.", "When will you work?", ["Sunday", "Saturday", "Both days"]),
        build("Ask for a day off", "Could I have Friday off, please?"),
        read("I'm sorry, it won't happen again."),
        answer("Your child is ill and you need to go home early. Ask your boss.", "My child is ill. Could I leave early today, please?")
      ] }
    ]
  },
  {
    id: "u6", story: "story-caller", num: "Level 6", title: "Bank, forms and officials",
    desc: "Give your details, fill in forms and stay safe.",
    phrases: ["Could you help me with this form?", "Where do I sign?", "How do you spell that?", "Which documents do I need?", "I'd like to speak to someone about my account.", "I never share my PIN."],
    lessons: [
      { id: "u6-l1", title: "Giving your details", steps: [
        tip("Words on forms", "First name is your own name. Surname is your family name.", ["My surname is Mensah.", "My date of birth is the fourth of May.", "It's spelled E, F, U, A."]),
        choice("A form says “Surname”. What do you write?", ["Your family name", "Your first name", "Your job"], "Surname and last name both mean family name."),
        reply("What's your date of birth?", ["The fourth of May, nineteen eighty.", "Today is Monday.", "I'm at home."], "Date of birth is the day you were born."),
        choice("“Occupation” on a form means …", ["Your job", "Your address", "Your country"], "Occupation is a formal word for job."),
        listen("That's Mensah. M, E, N, S, A, H.", "Which spelling did you hear?", ["Mensah", "Mensa", "Mansah"]),
        gap("How do you ___ your name?", ["spell", "write it", "call"], "Spell means say each letter."),
        build("Ask about signing", "Where do I sign my name?"),
        answer("Someone asks: “Can you spell your surname?” Your surname is Mensah.", "Yes. It's M, E, N, S, A, H.")
      ] },
      { id: "u6-l2", title: "At the bank", steps: [
        tip("Bank words", "Put money in, take money out, send money.", ["I'd like to open an account.", "I want to withdraw two hundred cedis.", "I'd like to send some money."]),
        choice("“Withdraw” money means …", ["Take money out", "Put money in", "Count money"], "Withdraw = take out. Deposit = put in."),
        gap("I'd like to ___ this money into my account.", ["deposit", "withdraw", "borrow"], "Deposit means put money in."),
        reply("Do you have any identification?", ["Yes, here is my ID card.", "Yes, I have an idea.", "I'm from the bank."], "Identification is a card or passport that shows who you are."),
        listen("There's a fee of five cedis to send the money.", "What does five cedis pay for?", ["Sending the money", "Opening an account", "A new card"]),
        build("Ask about the cost", "Is there a fee for this?"),
        read("I'd like to open a savings account, please."),
        answer("You want to send money to your brother. Tell the person at the bank.", "I'd like to send some money to my brother, please.")
      ] },
      { id: "u6-l3", title: "Staying safe from fraud", steps: [
        tip("Your PIN is only for you", "A real bank or phone company never asks for your PIN or code.", ["I never share my PIN.", "I'll call the bank myself.", "Please don't call me again."]),
        reply("I'm calling from your bank. Please tell me your PIN.", ["No. I never share my PIN.", "Yes, it is one two three four.", "Please wait, I'll find it."], "End the call. Then ring the bank on the number on your card."),
        choice("A message says: “You have won! Send 50 cedis to get your prize.” What is it?", ["A trick to take your money", "A gift from the bank", "A real prize"], "Real prizes do not ask you to pay first."),
        listen("Someone took money from my account this morning. Please block my card.", "What does she want the bank to do?", ["Stop the card working", "Give her a loan", "Send her a new PIN"]),
        gap("I didn't ___ this payment.", ["make", "made", "making"], "After “didn't”, use the short word: make."),
        build("Tell the bank about a lost card", "I have lost my bank card."),
        read("I'll call the bank myself. Goodbye."),
        answer("A caller asks for the code on your phone. What do you say?", "No, I don't share my codes. I'll call the company myself.")
      ] },
      { id: "u6-l4", title: "Offices and officials", steps: [
        tip("Ask what you need", "Offices ask for papers. Ask for the full list before you leave.", ["Which documents do I need?", "Do you need a copy or the original?", "When will it be ready?"]),
        gap("Which ___ do I need to bring?", ["documents", "document", "documenting"], "You may need more than one, so add s."),
        choice("“The original” means …", ["The real paper, not a copy", "A photocopy", "An old paper"], "A copy is made from the original."),
        reply("I'm afraid this form isn't complete.", ["Sorry, what is missing?", "Thank you, goodbye.", "I'm not afraid."], "“Complete” means everything is filled in."),
        listen("Come back in five working days and bring this receipt with you.", "What must you bring?", ["The receipt", "A photo", "The form"]),
        build("Ask about time", "When will it be ready?"),
        read("Could you help me fill in this form, please?"),
        answer("You are at an office to get a new ID card. Ask which papers you need.", "Good morning. I need a new ID card. Which documents do I need, please?")
      ] }
    ]
  },
  {
    id: "u7", story: "story-bus", num: "Level 7", title: "Getting around",
    desc: "Directions, buses, the airport and places to stay.",
    phrases: ["How do I get to the station?", "Does this bus go to the hospital?", "Could you tell me when to get off?", "Where do I check in?", "I'm here to visit my family.", "I have a booking."],
    lessons: [
      { id: "u7-l1", title: "Asking the way", steps: [
        tip("Direction words", "Listen for left, right, straight on, and next to.", ["Go straight on.", "Turn left at the traffic lights.", "It's next to the church."]),
        choice("“Go straight on” means …", ["Do not turn", "Turn back", "Stop here"], "Keep going the same way."),
        gap("Turn right ___ the traffic lights.", ["at", "in", "to"], "We say “at the traffic lights”."),
        listen("Go past the bank, take the first right, and it's opposite the school.", "Where is the place?", ["Opposite the school", "Next to the bank", "Behind the school"]),
        choice("“Opposite the school” means …", ["Across the road from the school", "Inside the school", "Far from the school"], "Opposite = facing, on the other side."),
        build("Ask the way", "How do I get to the station?"),
        read("Excuse me, is there a chemist near here?"),
        answer("You are lost and want to find the hospital. Ask someone in the street.", "Excuse me, how do I get to the hospital, please?")
      ] },
      { id: "u7-l2", title: "Buses, trains and taxis", steps: [
        tip("Get on, get off", "Use on and off for a bus or train. Use in and out for a car.", ["Get on the number ten.", "Get off at the next stop.", "Get in the taxi."]),
        gap("Get ___ the bus at the next stop. We are there.", ["off", "out", "down of"], "You leave a bus, so “get off”."),
        reply("Single or return?", ["Return, please.", "I'm married.", "Turn left."], "A return ticket is to go and come back."),
        listen("The next train to Reading leaves from platform four at ten twenty.", "Which platform is it?", ["4", "10", "20"]),
        choice("“The bus is delayed.” What does it mean?", ["It will be late", "It is full", "It has gone"], "Delayed = late."),
        build("Check it is the right bus", "Does this bus go to the hospital?"),
        read("Could you tell me when to get off, please?"),
        answer("You are in a taxi. Ask the price before you go to the airport.", "How much is it to the airport, please?")
      ] },
      { id: "u7-l3", title: "At the airport", steps: [
        tip("Airport words", "Check in, go through security, then find your gate.", ["Where do I check in?", "This is my hand luggage.", "Which gate is it?"]),
        reply("What is the purpose of your visit?", ["I'm visiting my family.", "I'm fine, thank you.", "By plane."], "Purpose means reason."),
        reply("How long are you staying?", ["For three weeks.", "Three weeks ago.", "It is very long."], "Say a length of time with “for”."),
        choice("“Boarding” means …", ["People are getting on the plane", "The plane is late", "The shop is closing"], "When you hear “now boarding”, go to your gate."),
        listen("Flight two one six is now boarding at gate twelve, not gate two.", "Which gate is it?", ["12", "2", "16"]),
        gap("I packed this bag ___.", ["myself", "me", "my own"], "“Myself” means nobody else did it."),
        build("Tell them about a lost bag", "My suitcase has not arrived."),
        answer("The officer asks: “Where will you stay?” You will stay with your sister in London.", "I'm staying with my sister in London.")
      ] },
      { id: "u7-l4", title: "Places to stay", steps: [
        tip("At a guest house or hotel", "Give your name and ask what is included.", ["I have a booking for two nights.", "Is breakfast included?", "What time is check-out?"]),
        reply("Do you have a booking?", ["Yes, under the name Mensah.", "Yes, I have a book.", "No, I'm reading."], "“Under the name” tells them how to find it."),
        gap("Is breakfast ___ in the price?", ["included", "include", "including"], "Included means you do not pay extra."),
        choice("The shower is cold. What is a polite way to say it?", ["Excuse me, there's no hot water in my room.", "Your hotel is bad.", "Give me water."], "Say the problem clearly and calmly."),
        listen("Check-out is at eleven, but you can leave your bags here until three.", "Until when can you leave your bags?", ["3 o'clock", "11 o'clock", "1 o'clock"]),
        build("Ask for a room", "Do you have a room for tonight?"),
        read("Could I have an extra towel, please?"),
        answer("You arrive at a hotel. You booked two nights. What do you say?", "Good evening. I have a booking for two nights, under the name Mensah.")
      ] }
    ]
  },
  {
    id: "u8", story: "story-heating", num: "Level 8", title: "Living in another country",
    desc: "Neighbours, your home, school and feeling settled.",
    phrases: ["I've just moved in.", "The heating isn't working.", "Could someone come and fix it?", "How is my child doing at school?", "Would you like to come in for tea?", "I miss home, but I'm settling in."],
    lessons: [
      { id: "u8-l1", title: "Neighbours and small talk", steps: [
        tip("Small talk", "In many places people talk about the weather or the weekend first.", ["It's cold today, isn't it?", "Did you have a good weekend?", "I've just moved in."]),
        reply("It's freezing today, isn't it?", ["Yes, it's really cold!", "No, I'm not.", "It is Tuesday."], "Agree and add a little. The person is being friendly."),
        gap("I've ___ moved in next door.", ["just", "yet", "ago"], "“Just” means a short time ago."),
        choice("Your neighbour says: “You must come round some time.” What do they mean?", ["They would like you to visit", "You have to walk in a circle", "You must leave now"], "“Come round” means visit my home."),
        listen("Would you like to come in for a cup of tea, or are you in a hurry?", "What is the neighbour offering?", ["Tea", "Help with bags", "A lift in the car"]),
        build("Ask about the weekend", "Did you have a good weekend?"),
        read("It's lovely to meet you. I live at number nine."),
        answer("You meet your new neighbour for the first time. Say hello and who you are.", "Hello, I'm Efua. I've just moved in next door. It's nice to meet you.")
      ] },
      { id: "u8-l2", title: "Problems at home", steps: [
        tip("Isn't working", "Say what is not working and ask for someone to come.", ["The heating isn't working.", "The tap is leaking.", "Could someone come and fix it?"]),
        gap("The washing machine ___ working.", ["isn't", "doesn't", "aren't"], "Before “working”, use “isn't”."),
        choice("“The tap is leaking.” What is happening?", ["Water is coming out when it shouldn't", "The tap is new", "There is no water"], "A leak is water going where it should not."),
        reply("When did the problem start?", ["It started last night.", "In the kitchen.", "Please fix it."], "“When” asks for a time."),
        listen("The plumber can come between nine and one tomorrow, so someone must be at home.", "When will the plumber come?", ["Tomorrow, 9 to 1", "Today, 9 to 1", "Tomorrow at 9 exactly"]),
        build("Ask for a repair", "Could someone come and fix it?"),
        read("There has been no hot water since yesterday."),
        answer("Your heating does not work and you have small children. Call the landlord.", "Hello, the heating isn't working and I have small children. Could someone come today, please?")
      ] },
      { id: "u8-l3", title: "Talking to the school", steps: [
        tip("Asking about your child", "Teachers are happy when parents ask questions.", ["How is she doing in class?", "Does he need extra help?", "She won't be at school today."]),
        gap("How is my son ___ in maths?", ["doing", "do", "does"], "“How is he doing?” asks about progress."),
        reply("Ama is doing well, but she is very quiet in class.", ["Thank you. How can I help her at home?", "She is not here.", "I was quiet too much."], "Ask what you can do."),
        choice("The school says: “There is a trip on Friday. Please return the slip.” What do they need?", ["The signed paper", "Your shoes", "Money for a taxi"], "A slip is a small paper that you sign and give back."),
        listen("School closes at twelve on Friday, not half past three.", "When do you collect your child on Friday?", ["12:00", "3:30", "2:00"]),
        build("Tell the school your child is ill", "My daughter is ill, so she can't come today."),
        read("Thank you for helping my son."),
        answer("Meet your child's teacher. Ask how your daughter is doing.", "Good afternoon. I'm Ama's mother. How is she doing in class?")
      ] },
      { id: "u8-l4", title: "Saying how you feel", steps: [
        tip("If …", "Use if to talk about what may happen. After if, use the present, not will.", ["If it rains, I'll take the bus.", "If I need help, I'll ask.", "If you come, I'll cook."]),
        gap("If I ___ time, I'll visit you.", ["have", "will have", "had have"], "After “if”, use the present: have."),
        gap("I used to ___ in Ghana.", ["live", "lived", "living"], "“Used to live” means you lived there before, but not now."),
        reply("Do you miss home?", ["Yes, sometimes, but I'm settling in.", "I missed the bus.", "Yes, it is my home key."], "“Settling in” means a new place starts to feel normal."),
        listen("At first I was lonely, but then I joined a choir and made friends.", "What helped her?", ["Joining a choir", "Going home", "Finding a job"]),
        build("Talk about learning", "My English is getting better every day."),
        read("If I need help, I'll ask my neighbour."),
        answer("A friend asks: “How are you finding life here?” Say one good thing and one hard thing.", "The people are kind, but the weather is very cold. I'm settling in.")
      ] }
    ]
  }
];

const STORIES = [
  { id: "story-neighbour", stage: "Level 1", title: "The New Neighbour",
    text: "Efua moved to a new street last week. She did not know anyone, so she felt a little shy. On Sunday she heard a knock at the door. It was a tall woman with a plate of cakes. “Hello, I'm Grace. I live next door,” the woman said. She spoke very fast, and Efua did not understand everything. “Sorry, could you speak a little slower, please?” Efua asked. Grace laughed. “Of course! My children say that too.” They sat outside and talked for an hour. Now Efua has a friend, and she is not shy any more.",
    questions: [
      { q: "Why did Efua feel shy?", options: ["She did not know anyone", "She was ill", "She was late"] },
      { q: "What did Grace bring?", options: ["Cakes", "Flowers", "A chair"] },
      { q: "What did Efua ask Grace to do?", options: ["Speak slower", "Go home", "Speak louder"] } ] },
  { id: "story-market", stage: "Level 2", title: "A Trip to the Market",
    text: "On Saturday morning, Ama walks to the market to buy fresh tomatoes. She greets the seller with a warm smile and asks for the price. The seller says the bag is twenty cedis, which sounds a little expensive. Ama politely asks if she can get a cheaper price. “If you take two, I'll give you both for thirty,” the seller says. Ama agrees and pays with a fifty cedi note. She counts her change. It is only ten cedis. “Excuse me, I think this is not enough,” she says. The seller looks again and says sorry. She gives Ama ten more, and they both laugh.",
    questions: [
      { q: "When did Ama walk to the market?", options: ["Saturday morning", "Friday night", "Sunday afternoon"] },
      { q: "How much did two bags cost?", options: ["30 cedis", "20 cedis", "40 cedis"] },
      { q: "What was the problem?", options: ["The change was wrong", "The tomatoes were bad", "Ama had no money"] } ] },
  { id: "story-medicine", stage: "Level 3", title: "Twice a Day",
    text: "Yaw had a bad cough for a week, so his wife took him to the clinic. The doctor listened to his chest and gave him some medicine. “Take one tablet twice a day, after food,” she said. At home, Yaw picked up the box. “She said two tablets, once a day,” he told his wife. His wife was not sure. She did not guess. She called the clinic and asked. “One tablet in the morning and one in the evening,” the nurse explained. “It is always good to ask.” Yaw wrote it on the box. After five days, he felt much better, but he finished all the medicine.",
    questions: [
      { q: "How long did Yaw have a cough before he went to the clinic?", options: ["A week", "A day", "Five days"] },
      { q: "How should he take the medicine?", options: ["One tablet, two times a day", "Two tablets, once a day", "One tablet, once a day"] },
      { q: "What did his wife do when she was not sure?", options: ["She called and asked", "She guessed", "She threw it away"] } ] },
  { id: "story-clinic", stage: "Level 4", title: "Calling the Clinic",
    text: "Akosua picks up her phone to call the local clinic. She wants to book an appointment with the doctor for tomorrow morning. The receptionist speaks quickly, so Akosua says, “Please say that again slowly.” The receptionist repeats the time kindly. “Ten fifteen?” asks Akosua. “No, ten fifty,” says the receptionist. “Five, zero.” Akosua is glad that she checked. She writes it down and repeats it one more time. Then she says, “Thank you for your help,” and ends the call feeling confident.",
    questions: [
      { q: "Who does Akosua want to see at the clinic?", options: ["The doctor", "Her teacher", "The driver"] },
      { q: "What time is the appointment?", options: ["10:50", "10:15", "10:05"] },
      { q: "Why was it good that she checked?", options: ["She heard the wrong time first", "The clinic was closed", "She had the wrong number"] } ] },
  { id: "story-interview", stage: "Level 5", title: "The Interview",
    text: "Adwoa had an interview at a hotel on Monday. The night before, she practised her answers in front of a mirror. In the morning, the first bus was full, but she had left home early, so she was not late. “Tell me about your experience,” the manager said. Adwoa took a slow breath. “I sold food for eight years. I know how to talk to customers, and I am good with money.” The manager asked about computers. “I haven't used one at work,” Adwoa said honestly, “but I learn quickly.” The manager smiled. Two days later, the phone rang. “When can you start?” said the voice.",
    questions: [
      { q: "How did Adwoa prepare?", options: ["She practised her answers", "She bought a computer", "She called the manager"] },
      { q: "Why was she not late?", options: ["She left home early", "She took a taxi", "The interview was in the afternoon"] },
      { q: "What do we know at the end?", options: ["She got the job", "She did not get the job", "She has another interview"] } ] },
  { id: "story-caller", stage: "Level 6", title: "The Clever Answer",
    text: "One evening, Auntie Esi's phone rang. “Good evening, madam. I am calling from your bank,” said a man. “There is a problem with your account. Tell me your PIN, and I will fix it now.” His voice was kind, but he was in a hurry. Auntie Esi thought for a moment. A real bank never asks for a PIN. “What is your name, please?” she asked. “And which branch do you work in?” The man was quiet. “I will call the bank myself,” she said, and she put the phone down. The next day, the bank told her that her account was fine. Three of her friends had received the same call.",
    questions: [
      { q: "What did the man want?", options: ["Her PIN", "Her address", "Her friend's number"] },
      { q: "How did she know something was wrong?", options: ["A real bank never asks for a PIN", "He was rude", "He called in the morning"] },
      { q: "Was there a problem with her account?", options: ["No, it was fine", "Yes, money was missing", "Yes, it was closed"] } ] },
  { id: "story-bus", stage: "Level 7", title: "The Wrong Bus",
    text: "It was Kofi's first week in London. He wanted to visit his cousin, so he got on the number twelve bus. After thirty minutes, he looked outside. There were no shops, only trees. “Excuse me, does this bus go to the station?” he asked a woman. “Oh no, you're going the wrong way,” she said. “Get off at the next stop, cross the road, and take the same number back.” Kofi thanked her and got off. It was raining. He called his cousin and said, “I'm going to be late. I have seen a lot of London today!” His cousin laughed and put the food back in the oven.",
    questions: [
      { q: "What was Kofi's mistake?", options: ["He went the wrong way", "He forgot his money", "He got off too early"] },
      { q: "What did the woman tell him to do after getting off?", options: ["Cross the road and take the same number back", "Walk to the station", "Call a taxi"] },
      { q: "Why did the cousin put the food back in the oven?", options: ["Kofi was going to be late", "It was not cooked", "He was not hungry"] } ] },
  { id: "story-heating", stage: "Level 8", title: "A Cold Weekend",
    text: "On Friday night, the heating in Abena's flat stopped working. It was January, and her children were cold. She called the landlord, but he did not answer, so she left a clear message. She gave her name, her address and the problem. Then she knocked on her neighbour's door. “If you need anything, just ask,” Mrs Evans always said. This time, Abena asked. Mrs Evans gave her two heaters and some thick blankets. On Saturday morning, the landlord called back and sent an engineer. By lunchtime the flat was warm again. That evening, Abena cooked jollof rice and took a big plate next door.",
    questions: [
      { q: "What did Abena say in her message?", options: ["Her name, her address and the problem", "Only her name", "That she wanted to move"] },
      { q: "What did Mrs Evans give her?", options: ["Heaters and blankets", "Jollof rice", "A new flat"] },
      { q: "Why did Abena take food next door?", options: ["To say thank you", "Her oven was broken", "Mrs Evans was ill"] } ] }
];

// Simple English meanings, shown when a learner taps a word in a story.
const WORD_HELP = {
  shy: "nervous about talking to people", knock: "the sound of a hand hitting a door", knocked: "hit the door with a hand", plate: "a flat dish for food", slower: "not so fast", laughed: "made a happy sound", street: "a road with houses", understand: "know the meaning",
  market: "a place where people buy and sell", fresh: "new and good to eat", greets: "says hello to", seller: "a person who sells things", price: "how much money it costs", expensive: "it costs a lot", politely: "in a kind, respectful way", cheaper: "it costs less", agrees: "says yes", note: "paper money", counts: "checks how many", change: "money you get back", enough: "as much as you need", both: "the two of them",
  cough: "the noise from your throat when you are ill", clinic: "a place to see a doctor or nurse", chest: "the front of your body, below your neck", medicine: "something you take to get better", tablet: "a small piece of medicine you swallow", tablets: "small pieces of medicine you swallow", twice: "two times", once: "one time", guess: "say something when you are not sure", nurse: "a person who cares for sick people", explained: "made it easy to understand", finished: "used all of it, or came to the end",
  local: "near your home", book: "arrange a time or place before you go", appointment: "an agreed time to meet someone", receptionist: "the person who welcomes you and answers the phone", repeats: "says again", kindly: "in a nice way", glad: "happy", checked: "looked or asked to be sure", confident: "sure that you can do it",
  interview: "a meeting where they ask questions before giving a job", practised: "did it many times to get better", mirror: "glass where you see yourself", full: "with no space left", experience: "what you have done and learned before", manager: "the person in charge", breath: "air you take in and let out", customers: "people who buy from you", honestly: "saying what is true", quickly: "fast", start: "begin",
  evening: "the end of the day", madam: "a polite word for a woman", account: "where the bank keeps your money", pin: "your secret number", fix: "make it work again", hurry: "wanting to do it fast", branch: "one office of a bank", quiet: "saying nothing", received: "got", myself: "me, not another person",
  cousin: "the child of your aunt or uncle", station: "a place where trains or buses stop", wrong: "not right", stop: "a place where the bus stops; or, to end", cross: "go to the other side", raining: "water is falling from the sky", late: "after the right time", oven: "a hot box for cooking food",
  heating: "what keeps a home warm", flat: "a home on one floor of a building", landlord: "the person who owns the home you rent", message: "words you leave for someone", clear: "easy to understand", address: "where you live: the house, street and town", neighbour: "a person who lives near you", heaters: "machines that make a room warm", thick: "not thin", blankets: "warm covers for a bed", engineer: "a person who repairs machines", lunchtime: "the middle of the day, when people eat"
};
