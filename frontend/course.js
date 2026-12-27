// Kasa course content. Edit this file to change lessons; index.html holds the app itself.
//
// In every list of options the FIRST one is the right answer. The app mixes the order.
// Each level is a path: four lessons, its first two stories, its conversation, and a test made
// from the lessons. A story belongs to the level named in "stage"; any after the second are extra reading.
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
    id: "u1", num: "Level 1", title: "Good conversations",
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
    id: "u2", num: "Level 2", title: "Selling and shopping",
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
    id: "u3", num: "Level 3", title: "Health and the clinic",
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
    id: "u4", num: "Level 4", title: "Phone calls and appointments",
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
    id: "u5", num: "Level 5", title: "Work",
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
    id: "u6", num: "Level 6", title: "Bank, forms and officials",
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
    id: "u7", num: "Level 7", title: "Getting around",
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
    id: "u8", num: "Level 8", title: "Living in another country",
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

// Stories that belong to no level. They are listed first, under these names.
const STORY_GROUPS = [{ stage: "At the shop", place: "market" }, { stage: "Bible stories", place: "hills" }];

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
      { q: "Why did Abena take food next door?", options: ["To say thank you", "Her oven was broken", "Mrs Evans was ill"] } ] },
  { id: "story-queue", stage: "Level 1", title: "The Long Queue",
    text: "The queue at the post office was very long. Yaa stood behind an old man with a big hat. “Is it always this busy?” she asked. “Only on Mondays,” he said, and he smiled. They started to talk. His name was Mr Addo, and he was sending a birthday card to his granddaughter. “How old is she?” asked Yaa. “She is six, and she already tells me what to do!” Yaa laughed. She told him about her own children. When it was her turn, she was surprised. Forty minutes had passed, but it felt like ten.",
    questions: [
      { q: "Where was Yaa?", options: ["At the post office", "At the bank", "At a party"] },
      { q: "What was Mr Addo sending?", options: ["A birthday card", "A big hat", "Some money"] },
      { q: "Why did the time feel short?", options: ["She was talking to someone", "The queue was short", "She fell asleep"] } ] },
  { id: "story-name", stage: "Level 1", title: "What Is Your Day?",
    text: "On her first day in the English class, Akua met a woman from Brazil called Maria. “Your name is beautiful. What does it mean?” Maria asked. “I was born on a Wednesday,” said Akua. “In Ghana, many people have a name for the day they were born.” Maria was very interested. “I was born on a Friday,” she said. “Then you are Efua,” said Akua. Maria wrote the name in her book. The next week, she came into class and waved. “Good morning, Akua! It's me, Efua from Brazil!” Everybody laughed, and then everybody wanted to know their day.",
    questions: [
      { q: "What day was Akua born?", options: ["Wednesday", "Friday", "Monday"] },
      { q: "What name did Akua give Maria?", options: ["Efua", "Akua", "Ama"] },
      { q: "What did the other students want?", options: ["To know the day they were born", "To go to Brazil", "To change class"] } ] },
  { id: "story-dress", stage: "Level 2", title: "The Blue Dress",
    text: "Mrs Osei wanted a dress for her daughter's wedding. In the first shop, everything was too expensive. In the second shop, everything was too small. In the third shop, she found a beautiful blue dress, but the zip was broken. “Could you reduce the price?” she asked. The shop assistant looked at the zip. “I can take off thirty per cent,” she said. Mrs Osei bought it. That evening, she took it to her friend, who mended the zip in ten minutes. At the wedding, three people asked her, “Where did you buy that dress?” She smiled and said, “It's a secret.”",
    questions: [
      { q: "What was wrong with the blue dress?", options: ["The zip was broken", "It was too small", "It was dirty"] },
      { q: "Why did the price go down?", options: ["The dress had a problem", "It was the last day", "She knew the shop owner"] },
      { q: "Who mended the zip?", options: ["Her friend", "Her daughter", "The shop assistant"] } ] },
  { id: "story-honest", stage: "Level 2", title: "Too Much Change",
    text: "Kwame bought bread and milk from Auntie Akos's shop. When he got home, he counted his change. She had given him fifty cedis too much. His brother said, “Keep it! She will never know.” Kwame thought about it all through dinner. The next morning, he walked back to the shop. “Auntie, you gave me too much change yesterday,” he said. Auntie Akos sat down. “I looked for that money all night,” she told him. “I thought I had lost it.” She gave him a cold drink. From that day, whenever she needed help in the shop, she called Kwame first.",
    questions: [
      { q: "What was the mistake?", options: ["He got too much change", "He bought the wrong bread", "He lost his money"] },
      { q: "What did his brother want him to do?", options: ["Keep the money", "Give it back", "Buy more milk"] },
      { q: "What happened after he gave it back?", options: ["She trusted him", "She was angry", "She closed the shop"] } ] },
  { id: "story-glasses", stage: "Level 3", title: "Grandma's Headache",
    text: "Grandma had a headache every evening. “I'm just old,” she said. Her grandson was worried, so he took her to the clinic. The nurse asked many questions. “When does it start?” “After I read my Bible,” said Grandma. “Do you wear glasses?” “I have some, but I don't like them.” The nurse smiled and gave her a card with small letters. Grandma could not read the last three lines. “I don't think you need medicine,” said the nurse. “I think you need new glasses.” Now Grandma wears red glasses every day. The headaches have gone, and she says she looks like a film star.",
    questions: [
      { q: "When did the headaches start?", options: ["After reading", "After eating", "In the morning"] },
      { q: "What did Grandma need?", options: ["New glasses", "Medicine", "More sleep"] },
      { q: "How does she feel about the red glasses?", options: ["She likes them", "She hates them", "She has lost them"] } ] },
  { id: "story-night", stage: "Level 3", title: "The Night Call",
    text: "At two in the morning, Esther heard a loud noise. Her neighbour, Mr Lee, had fallen on the stairs. His leg hurt and he could not stand up. Esther was frightened, but she took a deep breath and called for an ambulance. “What has happened?” asked the voice. “My neighbour has fallen. He is awake, but he can't move his leg,” she said. “What is your address?” Esther said it slowly, two times. “Don't move him. Keep him warm.” She put a blanket over him and held his hand. The ambulance came in twelve minutes. “You did everything right,” the driver told her.",
    questions: [
      { q: "What happened to Mr Lee?", options: ["He fell on the stairs", "He cut his hand", "He had a fever"] },
      { q: "What did Esther do with the blanket?", options: ["She kept him warm", "She moved him", "She cleaned the stairs"] },
      { q: "How did she give the address?", options: ["Slowly, two times", "Very fast", "In a message"] } ] },
  { id: "story-wrongnumber", stage: "Level 4", title: "The Wrong Number",
    text: "“Hello, is that Kojo?” said an old voice on the phone. “No, I'm sorry, you have the wrong number,” said Linda. The next day, the phone rang again. “Kojo?” “No, it's Linda again,” she said kindly. The old woman was sad. “My son gave me his new number, but I can't read his writing.” “Could you read the numbers to me?” asked Linda. She listened carefully. “Is the last number a one or a seven?” There was a long silence. “Oh! It's a seven!” That evening, Linda got a message. It said, “Thank you for helping my mother. From Kojo.”",
    questions: [
      { q: "Why did the woman call Linda?", options: ["She had the wrong number", "She knew Linda", "She was selling something"] },
      { q: "What was the mistake?", options: ["A seven looked like a one", "The phone was broken", "Kojo had no phone"] },
      { q: "Who sent the message at the end?", options: ["Kojo", "The old woman", "Linda's son"] } ] },
  { id: "story-cake", stage: "Level 4", title: "Thirteen or Thirty",
    text: "Afia makes cakes for parties. One day, a man called to order small cakes for his office. The line was bad, but she was busy and she wrote quickly. “Thirteen cakes for Friday,” she wrote. On Friday, she took the cakes to his office. The man looked at the box, and then he looked behind her. “Where are the others?” he asked. “I ordered thirty!” Afia went red. She ran home, called her sister, and they baked together for two hours. The party started late, but the cakes were still warm. Now Afia always says, “Let me repeat that to be sure.”",
    questions: [
      { q: "How many cakes did the man want?", options: ["30", "13", "3"] },
      { q: "Who helped Afia?", options: ["Her sister", "The man", "Her mother"] },
      { q: "What does Afia do now?", options: ["She repeats the order", "She stops taking calls", "She makes more cakes than people order"] } ] },
  { id: "story-firstday", stage: "Level 5", title: "The First Day",
    text: "It was Mary's first day at a big kitchen. Everybody moved fast and used words she did not know. “Pass me the colander!” said the cook. Mary looked around. She did not know what a colander was. She was afraid to ask, so she gave him a pan. “No, the thing with holes!” he said. Mary found it. At lunchtime, she took out a small book and wrote “colander” with a little picture. She did the same every day. After a month, a new worker came. “What's a colander?” he whispered. Mary smiled, opened her book, and showed him the picture.",
    questions: [
      { q: "Why did Mary give the cook a pan?", options: ["She didn't know the word", "She was angry", "He asked for a pan"] },
      { q: "What did she write in her book?", options: ["New words", "Her hours", "Prices"] },
      { q: "What did she do for the new worker?", options: ["She helped him", "She laughed at him", "She gave him her job"] } ] },
  { id: "story-fridge", stage: "Level 5", title: "The Open Door",
    text: "Joseph worked in a small restaurant. One night, he went home and forgot to close the fridge. In the morning, all the fish was warm. The boss was not there yet. Joseph could say nothing, or he could blame the fridge. His heart was beating fast. When the boss came in, Joseph said, “I made a mistake. I left the door open last night. I'm very sorry.” The boss was quiet for a long time. “That will cost money,” he said. “But thank you for telling me the truth.” He asked Joseph to put a sign on the fridge: Did you close me?",
    questions: [
      { q: "What did Joseph forget to do?", options: ["Close the fridge", "Buy fish", "Lock his house"] },
      { q: "What did he do in the morning?", options: ["He told the truth", "He said nothing", "He blamed the fridge"] },
      { q: "Why did they put a sign on the fridge?", options: ["To help people remember", "To sell fish", "To stop people eating"] } ] },
  { id: "story-form", stage: "Level 6", title: "The Long Form",
    text: "Comfort needed a new ID card. The form had six pages, and some of the words were very difficult. On page two, it asked for her “spouse”. She had never seen that word. A young man at the next table looked confused too. “Do you know what this means?” she asked him. “No idea,” he said. So they went to the desk together. “It means your husband or wife,” said the woman. “People ask me that every day.” Comfort laughed. She finished the form, and then she helped the young man with page four. Two people with small questions are faster than one person who is afraid to ask.",
    questions: [
      { q: "What does “spouse” mean?", options: ["Husband or wife", "Son or daughter", "Friend"] },
      { q: "Who explained the word?", options: ["The woman at the desk", "The young man", "Comfort's husband"] },
      { q: "What is the lesson of the story?", options: ["It is good to ask", "Forms are easy", "Do not talk to others"] } ] },
  { id: "story-prize", stage: "Level 6", title: "You Have Won",
    text: "Uncle Ben got a message on his phone. “Congratulations! You have won a car. Send two hundred cedis today to receive it.” He was very excited. He told his niece, Naa, and asked her to help him send the money. Naa read the message carefully. “Uncle, did you enter a competition?” “No,” he said. “Then how did you win?” Uncle Ben was silent. “And why must you pay for a prize?” He looked at the message again. “They even spelled my name wrong,” he said. They deleted it together. Then he sent his own message to all his friends: “Be careful. Nobody gives away a free car.”",
    questions: [
      { q: "What did the message ask for?", options: ["Money", "His address", "A photo"] },
      { q: "How did Naa help him?", options: ["She asked good questions", "She sent the money", "She found the car"] },
      { q: "What did he tell his friends?", options: ["To be careful", "To enter too", "That he won"] } ] },
  { id: "story-suitcase", stage: "Level 7", title: "The Same Suitcase",
    text: "Patience waited at the airport for her black suitcase. At last, she saw it, took it, and went to her sister's house. When she opened it, she got a shock. It was full of men's shoes! She called the airport. “I'm afraid I took the wrong suitcase,” she said. “What is the name on the label?” asked the man. “Mr Silva.” “He is standing here now,” said the man. “He has a suitcase full of dried fish.” Patience laughed until she cried. She went back, and they changed the bags. Now her suitcase has a big yellow ribbon on it.",
    questions: [
      { q: "What was in the suitcase she opened?", options: ["Men's shoes", "Dried fish", "Books"] },
      { q: "What was in her own suitcase?", options: ["Dried fish", "Shoes", "A ribbon"] },
      { q: "Why is there a ribbon on it now?", options: ["So she can find it easily", "It is broken", "It was a gift"] } ] },
  { id: "story-driver", stage: "Level 7", title: "The Last Bus",
    text: "It was late, and Sarah was on the last bus. She was tired after work, and she fell asleep. When she woke up, the bus was empty and the lights were off. “Excuse me, where are we?” she called. The driver jumped. “This is the end of the line! I thought everybody had got off.” Sarah's stop was five miles back, and there were no more buses. She felt like crying. The driver looked at his watch. “I'm driving the bus back that way,” he said. “Sit near the front and talk to me, so you don't sleep again.” They talked about food all the way home.",
    questions: [
      { q: "Why did Sarah miss her stop?", options: ["She fell asleep", "She was reading", "The bus was too fast"] },
      { q: "How did she get home?", options: ["The driver took her on the bus", "She walked", "She called a taxi"] },
      { q: "Why did he ask her to talk?", options: ["So she would stay awake", "He was lost", "He wanted her phone number"] } ] },
  { id: "story-snow", stage: "Level 8", title: "The First Snow",
    text: "Dora woke up early and the street was very quiet. She opened the curtains. Everything was white. She had seen snow in films, but never outside her own window. She called her mother in Ghana on video. “Mama, look!” Her mother came close to the screen. “Is it cold?” “Very cold!” “Then why are you outside without a hat?” said her mother. Dora laughed and put on a hat, a scarf and two coats. She picked up some snow and held it near the phone. “Bring me some when you come home,” said her mother. Dora is still thinking about how to do it.",
    questions: [
      { q: "What did Dora see?", options: ["Snow", "Rain", "A film"] },
      { q: "What was her mother worried about?", options: ["Dora had no hat", "The phone was broken", "Dora was late"] },
      { q: "Why is her mother's last idea funny?", options: ["Snow melts on the way", "Snow is heavy", "Snow costs a lot"] } ] },
  { id: "story-quiet", stage: "Level 8", title: "The Quiet Girl",
    text: "Mrs Badu's daughter, Lily, never spoke at her new school. “She understands everything,” said the teacher, “but she is afraid to make mistakes.” That night, Mrs Badu had an idea. “Lily, I need your help,” she said. “My English is not perfect. Will you be my teacher?” Every evening, Lily asked her mother questions, and her mother answered. Sometimes Mrs Badu made mistakes, and they both laughed. One day, the teacher called. Mrs Badu was worried. “Is there a problem?” “A small one,” said the teacher. “Lily talks so much now that I can't finish my lesson!”",
    questions: [
      { q: "Why didn't Lily speak at school?", options: ["She was afraid of mistakes", "She was ill", "She didn't understand"] },
      { q: "How did her mother help her?", options: ["She asked Lily to teach her", "She changed the school", "She gave her sweets"] },
      { q: "What was the “small problem”?", options: ["Lily talked a lot", "Lily was absent", "Lily was sad"] } ] },
  // Longer stories, adapted from the ten "Kasa English Reading Stories". A blank line starts a new paragraph.
  { id: "story-books", stage: "Level 1", title: "A Box of Books",
    text: "One Saturday morning, Kwabena hears a van stop next door. Two workers carry chairs into the empty house. Then a young man walks out with a heavy box of books.\n\nKwabena waves to him. The young man waves back, but the box slips in his hands. Some of the books fall on the ground. He looks tired, and a little embarrassed.\n\nKwabena walks over. “Hello! Welcome to our street. Can I help you with those?”\n\n“Thank you so much,” the man says. “My name is Thomas.”\n\n“Pleased to meet you, Thomas. I'm Kwabena. I live next door.”\n\nThey carry the box inside together. Thomas says he has a new job at the library. “That sounds wonderful,” says Kwabena. “By the way, they collect the rubbish every Thursday morning.”\n\nThomas laughs. “I'm glad you told me. I would have missed it!”\n\n“If you need any help, just knock,” says Kwabena.\n\nThat afternoon, he makes some tea and takes two cups next door. They talk about their favourite books until evening. In the morning, Thomas was a stranger. Now he is a neighbour.",
    write: "Think of a time you met a new neighbour. What did you say? What did they say?",
    questions: [
      { q: "What happened to the box?", options: ["It slipped and some books fell", "It was left in the van", "Somebody took it"] },
      { q: "Where does Thomas work?", options: ["At the library", "At a bakery", "At the hospital"] },
      { q: "What did Kwabena tell Thomas about?", options: ["The day they collect the rubbish", "The price of the house", "The best place to buy chairs"] } ] },
  { id: "story-oil", stage: "Level 2", title: "The Small Bottle of Oil",
    text: "Every Tuesday, Abena walks to the small shop near her house. She always writes a list before she leaves home. Today she needs bread, eggs, rice and cooking oil.\n\n“Good afternoon,” says Abena. “How are you today?”\n\n“I'm fine, thank you,” says the shopkeeper. “You are welcome.”\n\nAbena finds the bread and the rice. She opens the box of eggs to see if any are broken. They are all good. But when she looks for the oil, she sees only very big bottles. They cost too much.\n\nShe goes to the shopkeeper. “Excuse me, do you have any smaller bottles of oil?”\n\nThe shopkeeper looks in the cupboard behind her. “Yes! I have two small ones right here.”\n\n“Thank you. How much is everything altogether, please?”\n\n“That's sixty-five cedis.”\n\nAbena pays and packs her bag. The heavy rice goes at the bottom. The eggs go on top.\n\nAfter Abena leaves, the shopkeeper looks at her shelf. Then she takes the last small bottle and puts it at the front. If one customer asks, maybe three others wanted it and said nothing.",
    write: "What do people ask for most in your shop? What do you say when you do not have it?",
    questions: [
      { q: "What could Abena not find on the shelf?", options: ["A small bottle of oil", "A box of eggs", "Some bread"] },
      { q: "Where did she put the eggs?", options: ["On top", "At the bottom", "In her pocket"] },
      { q: "Why did the shopkeeper move the last small bottle?", options: ["So other customers can see it", "Because it was broken", "To keep it for herself"] } ] },
  { id: "story-chemist", stage: "Level 3", title: "Before or After Food?",
    text: "Kwaku has just seen the doctor. Now he walks to the chemist next door with a paper in his pocket. The paper is his prescription.\n\nHe waits in the queue. “Hello,” he says when it is his turn. “I have a prescription from my doctor.”\n\nThe pharmacist reads it. “It will take about ten minutes.”\n\n“That's fine, thank you. I'll wait here.”\n\nSoon she calls his name and gives him a small white box. Kwaku reads the label, but he is not sure what it means. He wants to be certain before he goes home.\n\n“Excuse me,” he says. “Should I take these before or after food?”\n\n“After food,” says the pharmacist. “Take one tablet after breakfast and one after dinner, with a glass of water.”\n\n“For how many days?”\n\n“Five days. Please finish all of them, even if you feel better.”\n\nKwaku says it back to her. “One after breakfast and one after dinner, for five days.”\n\n“Yes, that's exactly right.”\n\nAt home, his wife asks, “What did the pharmacist say?” Kwaku smiles. He does not need to look at the box. He has said it once already, so he remembers every word.",
    write: "Someone in your family has new medicine. Write down for them how to take it.",
    questions: [
      { q: "What did Kwaku give to the pharmacist?", options: ["A prescription", "A shopping list", "A bus ticket"] },
      { q: "When should he take the tablets?", options: ["After breakfast and after dinner", "Before breakfast", "Only at night"] },
      { q: "Why did he remember everything?", options: ["He had repeated it", "He wrote it on his hand", "His wife was with him"] } ] },
  { id: "story-slowly", stage: "Level 4", title: "A Little More Slowly, Please",
    text: "On Monday, Esi wakes up with a headache and a cough. She rests and drinks warm water, but by noon she does not feel better. She decides to call the clinic.\n\nFirst, she takes a piece of paper. She writes down two things she wants to say. Then she calls.\n\n“Good afternoon, Riverside Clinic. How may I help you?”\n\n“Good afternoon. I would like to book an appointment with the doctor, please.”\n\nThe receptionist asks for her name and her date of birth. Then she gives Esi a time, but she speaks very fast. Esi does not hear the day or the hour. She does not want to guess.\n\n“I'm sorry, could you say that again a little more slowly, please?”\n\n“Of course,” the receptionist says kindly. “Tuesday, at half past ten in the morning.”\n\nEsi writes it down. “So that is tomorrow, Tuesday, at half past ten. Is that correct?”\n\n“Yes, that's right. Please bring your clinic card.”\n\nEsi ends the call and puts the paper on the fridge. She was nervous before she called. Now she laughs at herself. It took only three minutes!",
    write: "You are going to call the clinic. Write down what you want to say before you call.",
    questions: [
      { q: "What did Esi do before she called?", options: ["She wrote down what to say", "She went to the clinic", "She called her sister"] },
      { q: "What did she do when the receptionist spoke fast?", options: ["She asked her to say it again slowly", "She ended the call", "She guessed the time"] },
      { q: "When is her appointment?", options: ["Tuesday at 10:30", "Monday at 9:00", "Wednesday at 2:00"] } ] },
  { id: "story-plans", stage: "Level 4", title: "Two Plans on One Day",
    text: "Akua and her old friend Margaret meet every month to eat and talk. This month, they will meet on Friday at four o'clock.\n\nOn Wednesday evening, Akua looks at her calendar. Oh no! She also has a family visit on Friday at four. She cannot be in two places at once.\n\nShe does not want to wait until the last minute, so she calls Margaret straight away. They greet each other and laugh for a while. Then Akua says, “I'm really sorry, Margaret, but something has come up on Friday afternoon. My uncle is coming to see the family. Would Saturday morning at eleven work for you instead?”\n\nMargaret looks at her own calendar. “Saturday is even better for me!”\n\n“Wonderful. Shall we meet at the same place?”\n\n“Yes. And I'll bring the photos from my holiday.”\n\n“Great. So, Saturday at eleven.”\n\nOn Saturday, they sit by the window and look at the photos. “You know,” says Margaret, “I was busy on Friday too. I just didn't know how to tell you!”",
    write: "You cannot meet your friend on Friday. Write to say sorry, and give another day.",
    questions: [
      { q: "Why did Akua change the plan?", options: ["Her family had a visit at the same time", "She was ill", "The place was closed"] },
      { q: "What new time did she give?", options: ["Saturday at eleven", "Sunday at six", "Friday at three"] },
      { q: "What do we learn about Margaret at the end?", options: ["She was busy on Friday too", "She was angry with Akua", "She forgot the photos"] } ] },
  { id: "story-opening", stage: "Level 5", title: "Before the Shop Opens",
    text: "Afia wakes up at five o'clock every morning. She opens the window to let in the fresh air. She washes her face, brushes her teeth and puts on her blue dress.\n\nThen she makes some tea and porridge, and sits down to eat. She looks up at the clock on the wall. It says ten to eight! Afia jumps up. The children will be at school already, and her shop is still closed.\n\nBut the street outside is quiet. That is strange. She picks up her phone and looks at the screen. It is only ten past six. The clock on the wall has stopped!\n\nAfia sits down again, takes a deep breath and finishes her tea.\n\nBefore she leaves, she checks that the cooker is off. She locks the door and pulls the handle once to be sure. Outside, she sees her neighbour. “Good morning, Mrs Addo. How are you?”\n\n“I'm very well, Afia. Have a lovely day.”\n\n“Thank you. You too!”\n\nAt half past six, two schoolchildren are waiting at the shop. “Good morning, Auntie Afia!”\n\n“Good morning, my dears. How are you doing?” Afia is calm and ready. But first, she puts one new battery in her bag. It is for that clock.",
    write: "What do you do every morning before you open your shop? Write five sentences.",
    questions: [
      { q: "What time does Afia wake up?", options: ["Five o'clock", "Ten past six", "Ten to eight"] },
      { q: "Why did she jump up?", options: ["She thought she was late", "Somebody knocked", "Her tea was too hot"] },
      { q: "What was wrong with the clock?", options: ["It had stopped", "It fell down", "It was too loud"] } ] },
  { id: "story-parcel", stage: "Level 6", title: "A Parcel for Her Sister",
    text: "Araba's sister lives in another city. Her birthday is next Tuesday. Araba has bought her a soft scarf and written a card. She puts them in a strong box and writes the address on the front.\n\nOn Friday morning, she takes the box to the post office. There are two queues. One is for letters, and the other is for parcels. Araba joins the second one.\n\n“Good morning. I would like to send this parcel, please.”\n\nThe clerk weighs the box. “Do you want standard post or express post?”\n\nAraba is not sure. “Could you tell me the difference in price and time, please?”\n\n“Express arrives tomorrow, but it costs twice as much. Standard takes three days.”\n\nAraba counts the days on her fingers. Three days is Monday. That is still before the birthday. “I'll take standard, please. Can I have a receipt?”\n\nThe clerk gives her the receipt and draws a circle around a long number. “With this number, you can see where your parcel is.”\n\nOn Monday evening, Araba's phone rings. “Araba! A box has come, but it says ‘Do not open until Tuesday’!”\n\nAraba laughs. “Then don't open it!”",
    write: "Write a birthday message to go in a parcel for someone you love.",
    questions: [
      { q: "What was in the box?", options: ["A scarf and a card", "Books and shoes", "Tea and biscuits"] },
      { q: "Why did Araba choose standard post?", options: ["It cost less and was still on time", "Express was closed", "She did not know the address"] },
      { q: "What is the long number for?", options: ["To see where the parcel is", "To pay for the box", "To call her sister"] } ] },
  { id: "story-bill", stage: "Level 6", title: "The Water Bill",
    text: "At the end of every month, Mansa opens her water bill. It is always nearly the same. But this month, she looks at the number and sits down. It is almost double!\n\nShe checks every tap in the house. There is no water on the floor, and nothing is broken. Then she goes outside to the meter and writes down the numbers. They are not the same as the numbers on the bill.\n\nMansa is angry, but she does not shout. She takes the old bill, the new bill and her paper, and she calls the company.\n\n“Good afternoon. I'm calling because my water bill is much higher than usual.”\n\nThe man asks for her account number. Mansa reads it slowly.\n\n“You are right, Madam. It does look high,” he says.\n\n“I checked my meter this morning. I have the real number here.” She reads it to him.\n\n“Ah, I see. Somebody typed one number wrongly. I'm very sorry. I will correct it now.”\n\n“Thank you. Could you send me the new bill, please? And may I have a reference number for this call?”\n\nMansa writes the reference number on the old bill. The call took five minutes. If she had only complained to her neighbours, she would still be paying double.",
    write: "Your bill is too high. Write to the company. Say what is wrong and what you want them to do.",
    questions: [
      { q: "What surprised Mansa?", options: ["The bill was almost double", "The bill had the wrong name", "The bill came early"] },
      { q: "What was the mistake?", options: ["Somebody typed a number wrongly", "A tap was broken", "She forgot to pay last month"] },
      { q: "What did she ask for at the end?", options: ["A new bill and a reference number", "Her money in cash", "A new meter"] } ] },
  { id: "story-late", stage: "Level 7", title: "Is the Bus Late?",
    text: "Every Wednesday, Kojo takes the number fourteen bus into town. He leaves home ten minutes early, so he never has to run.\n\nToday, two other people are waiting at the bus stop. Kojo reads the times on the sign. The next bus comes at nine o'clock. But nine o'clock passes, and there is no bus. At ten past nine, he starts to worry. Did he miss it?\n\nHe turns to the woman next to him. “Excuse me, has the number fourteen come yet?”\n\nShe looks at her phone. “No, not yet. There is slow traffic near the bridge.”\n\n“Oh, I see. Thank you for letting me know.”\n\nFive minutes later, the bus comes round the corner. Kojo waits for people to get off first. “Good morning,” he says to the driver. “A return ticket to the town centre, please.”\n\nHe sits near the window and watches the shops go by. When he sees the town hall, he presses the button. “Thank you, driver,” he says as he gets off.\n\nThe driver looks up and smiles. All morning, people have asked him why he is late. Kojo is the first one to say thank you.",
    write: "Write about a journey when something went wrong. What did you do?",
    questions: [
      { q: "Which bus does Kojo take?", options: ["Number fourteen", "Number four", "Number forty"] },
      { q: "Why was the bus late?", options: ["There was slow traffic", "The driver was lost", "The bus was broken"] },
      { q: "Why did the driver smile?", options: ["Kojo thanked him", "Kojo gave him extra money", "Kojo was his friend"] } ] },
  { id: "story-library", stage: "Level 8", title: "Proof of Address",
    text: "Yaw loves to read, but books cost a lot of money. One day, he finds a big library ten minutes from his flat. On Thursday morning, he goes inside. It is warm and quiet, and there are books everywhere.\n\n“Good morning,” he says at the desk. “I would like a library card, please.”\n\n“We would be happy to help,” says the librarian. She gives him a form and a pen.\n\nYaw sits down and writes his name and his phone number. Then he stops. The last box says “Proof of address”. He does not know what that means. He could leave it empty, but he goes back to the desk.\n\n“Excuse me, what does this mean?”\n\n“It just means a letter or a bill with your name and address on it,” she says.\n\nYaw has an electricity letter in his bag! He shows it to her. Two minutes later, she gives him a green card. “You can take five books and keep them for three weeks.”\n\n“How much does it cost?” asks Yaw.\n\n“Nothing. It's free.”\n\nYaw looks at the card, and then at all the books. He came in to ask one small question. He goes home with five new friends.",
    write: "Write about a time you did not understand something, and you asked. What happened?",
    questions: [
      { q: "Which words did Yaw not understand?", options: ["Proof of address", "Phone number", "Full name"] },
      { q: "What did he show the librarian?", options: ["An electricity letter", "His bus ticket", "A birthday card"] },
      { q: "Who are the “five new friends”?", options: ["The books", "The librarians", "His neighbours"] } ] },
  // Moments from a small shop and a family. Made up, not about real people.
  { id: "shop-greeting", stage: "At the shop", person: "Kofi", title: "The Boy Who Never Answered",
    text: "Every morning, the children pass Auntie Dede's shop on their way to school. “Good morning! How are you doing?” she calls. They all shout back, “Fine, thank you!”\n\nBut one small boy never answers. He looks at the ground and walks past quickly.\n\n“Leave him,” says a customer. “That boy has no manners.”\n\nAuntie Dede does not agree. “Maybe he is only shy,” she says. So every day, she greets him in the same way. “Good morning, my dear. How are you doing?” And every day, he says nothing.\n\nOne week, the boy does not come. On Monday she looks for him. On Tuesday she asks the other children. “He is sick, Auntie,” they say.\n\nThe next Monday, Auntie Dede is counting her change when she hears a very small voice.\n\n“Good morning, Auntie. How are you doing?”\n\nShe looks up. It is the boy! For a moment, she cannot speak. Then she smiles. “I'm fine, my dear. I'm very fine. I missed you.”\n\nThe boy smiles at the ground. “I missed you too,” he says, and he runs to school.",
    write: "Which child do you always remember from your shop? What does the child say or do?",
    questions: [
      { q: "What did the small boy do every morning?", options: ["He walked past without a word", "He bought sweets", "He shouted at Auntie Dede"] },
      { q: "What did Auntie Dede think about him?", options: ["Maybe he was shy", "He had no manners", "He did not like school"] },
      { q: "What was different at the end?", options: ["He greeted her first", "He went to a new school", "He gave her some money"] } ] },
  { id: "shop-coin", stage: "At the shop", person: "Ama", title: "The Coin in the Shoe",
    text: "A little girl stands in front of the shop. She looks at the biscuits for a long time.\n\n“Hello, my dear. What would you like?” asks Auntie Dede.\n\n“Those biscuits, please. How much are they?”\n\n“Two cedis.”\n\nThe girl looks in her pocket. Nothing. She looks in her school bag. Nothing. Behind her, three people are waiting, and one of them is not happy. “Hurry up! We are late.”\n\nThe girl looks as if she is going to cry. Then she remembers something. She sits down on the ground and takes off her left shoe. She turns it over, and out falls a coin. One cedi! She takes off the right shoe. Another one!\n\nEverybody laughs, even the man who was angry.\n\n“Why do you keep your money in your shoes?” asks Auntie Dede.\n\n“Because my pocket has a hole,” says the girl.\n\nAuntie Dede takes the two coins and gives her the biscuits. “Come back after school,” she says. “Bring me your dress. I have a needle and some thread.”",
    write: "Tell a funny story about a child who came to buy something.",
    questions: [
      { q: "What did the girl want?", options: ["Biscuits", "New shoes", "A needle"] },
      { q: "Why was her money in her shoes?", options: ["Her pocket had a hole", "Her mother told her to", "She was playing a game"] },
      { q: "What will Auntie Dede do after school?", options: ["Mend the girl's pocket", "Sell her a dress", "Clean her shoes"] } ] },
  { id: "shop-bed", stage: "At the shop", person: "Auntie Esi", title: "Fresh Bed for Sale",
    text: "Auntie Dede likes to type. Every morning, she sends one message to all her customers. Today the bread is still warm, so she types very fast. She sends the message and starts to clean the shop.\n\nSoon her phone makes a noise. Then it makes another. And another!\n\n“How much is the bed?” asks Mr Mensah.\n\n“Is it a big bed or a small bed?” asks Auntie Esi.\n\n“Can you bring it to my house?” asks the teacher.\n\nAuntie Dede does not understand. What bed? She sells bread, sweets and soap. She opens her message and reads it slowly. “Good morning! We have fresh bed today. It is soft and still warm. Come quickly!”\n\nOne small letter is missing. No, two! She puts her hand on her head, and then she laughs until her eyes are wet.\n\nShe types a new message. This time, she reads it twice before she sends it. “Sorry, everyone! We have fresh BREAD. You can eat it, but please do not sleep on it.”\n\nBy nine o'clock, all the bread is gone. It was her best morning that month.",
    write: "Write a message to your customers about something you sell today. Read it twice before you send it!",
    questions: [
      { q: "What did Auntie Dede want to sell?", options: ["Bread", "A bed", "Soap"] },
      { q: "What was wrong with her message?", options: ["A word had letters missing", "She sent it to the wrong person", "She forgot the price"] },
      { q: "What did she do before she sent the new message?", options: ["She read it twice", "She called the teacher", "She closed the shop"] } ] },
  { id: "shop-rain", stage: "At the shop", person: "Ama", title: "When the Rain Came",
    text: "At three o'clock, the sky turned black. Then the rain came, all at once. Six schoolchildren ran into the shop. Their books were wet, and their shoes were full of water.\n\n“Come in, come in!” said Auntie Dede. She moved the boxes, and the children sat down on the floor.\n\nThe rain was very loud. A small boy began to cry. “I want to go home.”\n\nAuntie Dede thought for a moment. “Let's play a game,” she said. “I will describe something in my shop, and you will tell me what it is. In English! It is white. You use it to wash.”\n\n“Soap!” shouted the children.\n\n“It is brown and sweet. You drink it hot.”\n\n“Cocoa!”\n\nThen the children asked, and Auntie Dede answered. She did not know one word, so they taught her. The small boy forgot to cry.\n\nWhen the rain stopped, nobody moved. “One more, Auntie, please!”\n\nThe next day, the sky was blue. At three o'clock, six children were standing in front of the shop. “Auntie,” they said, “can we play the game without the rain?”",
    write: "Describe three things in your shop, but do not say their names. Can your children guess them?",
    questions: [
      { q: "Why did the children run into the shop?", options: ["It was raining hard", "They wanted sweets", "A dog was behind them"] },
      { q: "What was the game?", options: ["Guess the thing in the shop", "Count the money", "Run in the rain"] },
      { q: "Why did the children come back the next day?", options: ["They liked the game", "They forgot their books", "It was raining again"] } ] },
  { id: "shop-mum", stage: "At the shop", person: "Your daughter", title: "Teach Me, Mum",
    text: "In the evening, Auntie Dede talks to her children in English. She wants to practise.\n\n“How many fishes did you eat?” she asks.\n\nHer daughter Naa laughs. “Mum! We say ‘how many fish’. One fish, two fish.”\n\nHer son laughs too. Auntie Dede laughs with them, but inside she feels a little small. She does not say much more that evening.\n\nLater, Naa comes and sits next to her. “Mum, are you sad because we laughed?”\n\n“A little,” says her mother. “I am trying. It is not easy to learn when you are old.”\n\nNaa thinks about it. “When I was small, I said many things wrong in Twi. Did you laugh at me?”\n\n“Oh yes! Every day!” Her mother starts to smile. “One day you greeted the goat.”\n\n“And I still learned,” says Naa. “So let's do this. You correct my Twi, and I will correct your English. If somebody laughs, they must wash the plates.”\n\nThey agree. The next night, Auntie Dede makes three mistakes in English. Naa makes five in Twi. And her brother, who laughed at both of them, washes all the plates.",
    write: "Write to your children. Tell them how they can help you with your English.",
    questions: [
      { q: "Why did Auntie Dede stop talking?", options: ["The children laughed at her English", "She was tired of cooking", "She did not like fish"] },
      { q: "What did Naa say they should do?", options: ["Correct each other", "Speak only Twi", "Stop speaking English"] },
      { q: "Who washed the plates?", options: ["Naa's brother", "Naa", "Auntie Dede"] } ] },
  { id: "shop-credit", stage: "At the shop", person: "Mr Mensah", title: "The Little Blue Book",
    text: "Auntie Dede has a little blue book. When people buy now and pay later, she writes their names in it. This month, the book is nearly full, and her money box is nearly empty.\n\n“Why don't you ask them?” says her sister.\n\n“They are my friends,” says Auntie Dede. “I don't want them to be angry.”\n\nThat night, she thinks about it. If she cannot buy new goods, she will have no shop. Then she cannot help anybody. So she takes her phone and types a message. She writes it three times before it sounds right.\n\n“Good evening, Mr Mensah. I hope you are well. I am checking my book, and you still have forty cedis to pay. Could you please pay by Friday? If that is difficult, tell me, and we can find another way. Thank you.”\n\nShe closes her eyes and sends it.\n\nIn the morning, Mr Mensah is standing at the door with the money in his hand. “I'm so sorry,” he says. “I forgot! You should have told me before.”\n\nAuntie Dede takes the blue book and draws a line through his name. Then she takes out her phone again. There are eleven more messages to write.",
    write: "Someone still has money to pay you. Write a kind and clear message to ask for it.",
    questions: [
      { q: "What is in the blue book?", options: ["Names of people who must pay later", "Her favourite recipes", "The prices of her goods"] },
      { q: "Why was she afraid to ask?", options: ["She did not want people to be angry", "She did not have a phone", "She lost the book"] },
      { q: "What did Mr Mensah say?", options: ["He forgot", "He had no money", "He had paid already"] } ] },
  { id: "shop-road", stage: "At the shop", person: "Miss Asante", title: "Forty Names",
    text: "There was a deep hole in the road in front of the school. When it rained, nobody could see it. One day a boy fell in and hurt his leg.\n\nThat evening, Auntie Dede sat down and typed a long message to the office of her MP. She wrote about the hole, the rain and the boy. She read it again and sent it.\n\nOne week passed. Two weeks passed. No answer came.\n\n“You see?” said her neighbour. “They never listen to people like us.”\n\nBut Auntie Dede had an idea. She put a sheet of paper on the table in her shop. At the top, she wrote, “We want a safe road for our children.” Everybody who came to buy something signed it. The mothers signed. The teacher signed. Even the neighbour signed.\n\nOn Friday, there were forty names. She took a photo of the paper and a photo of the hole, and she wrote to the office again.\n\nOn Tuesday, her phone rang. “Good morning, Madam. I am calling from the MP's office. Could we come and see this road?”\n\nThe work was not quick. It took two more months, and three more messages. But today, the hole is gone. The paper with forty names is still on the wall of the shop.",
    write: "What would you like to change in your area? Write what the problem is, and who could help.",
    questions: [
      { q: "What was the problem?", options: ["A hole in the road", "A broken light", "Dirty water"] },
      { q: "What did Auntie Dede do when no answer came?", options: ["She asked people to sign a paper", "She stopped writing", "She closed her shop"] },
      { q: "How long did the work take after the phone call?", options: ["About two more months", "One day", "One week"] } ] },
  // Bible stories, retold in simple English. "source" says where to read the whole story.
  { id: "bible-oil", stage: "Bible stories", place: "jar", title: "The Jars of Oil", source: "2 Kings 4:1–7",
    text: "A woman came to the prophet Elisha. She was crying. “My husband is dead,” she said. “He loved God. But we owe money, and now a man is coming to take my two sons. They will be his slaves.”\n\n“How can I help you?” asked Elisha. “What do you have in your house?”\n\n“Nothing,” she said. “Only a small jar of oil.”\n\nElisha told her what to do. “Go to all your neighbours and ask them for empty jars. Ask for many! Then go inside with your sons and close the door. Pour your oil into the jars.”\n\nSo her sons brought the jars, and she poured. The first jar was full. She poured again, and the second jar was full. The oil did not stop! Soon there were full jars all over the house.\n\n“Bring me another one,” she said.\n\n“There are no more,” said her son. Then the oil stopped.\n\nShe went back to Elisha and told him everything. “Now go and sell the oil,” he said. “Pay the money that you owe. You and your sons can live on the rest.”",
    write: "The woman had only one small thing, but it was enough. Write about a time when you had little, but it was enough.",
    questions: [
      { q: "What did the woman have in her house?", options: ["A small jar of oil", "A bag of money", "Some bread"] },
      { q: "What did she ask her neighbours for?", options: ["Empty jars", "Food", "A new house"] },
      { q: "When did the oil stop?", options: ["When there were no more jars", "When she fell asleep", "When the man came"] } ] },
  { id: "bible-ruth", stage: "Bible stories", place: "hills", title: "Ruth Stays", source: "Ruth 1–4",
    text: "Naomi lived far from her own country. Her husband died there. Later, her two sons died too. Only their wives, Ruth and Orpah, were left.\n\n“I am going back to Bethlehem,” Naomi told them. “You are young. Go home to your mothers.”\n\nOrpah cried, kissed her and went home. But Ruth held Naomi and would not leave. “Do not ask me to go,” she said. “Where you go, I will go. Your people will be my people, and your God will be my God.”\n\nSo they walked to Bethlehem together. They were poor, and they had no food. Every day, Ruth went to the fields. She walked behind the workers and picked up the grain that they left on the ground.\n\nThe field belonged to a man called Boaz. “Who is that young woman?” he asked. The workers told him how kind she was to Naomi. Boaz told Ruth, “Stay in my field. You will be safe here.” He told his workers to leave extra grain for her.\n\nLater, Boaz married Ruth, and they had a son. Naomi held the baby in her arms, and her sad days were over. That baby became the grandfather of King David.",
    write: "Write about someone who stayed with you in a hard time.",
    questions: [
      { q: "Who stayed with Naomi?", options: ["Ruth", "Orpah", "Her sons"] },
      { q: "What did Ruth do in the fields?", options: ["She picked up grain", "She looked after sheep", "She slept"] },
      { q: "Why was Boaz kind to Ruth?", options: ["She was kind to Naomi", "She was rich", "She was his sister"] } ] },
  { id: "bible-david", stage: "Bible stories", place: "hills", title: "David and Goliath", source: "1 Samuel 17",
    text: "David was the youngest of eight brothers. He looked after his father's sheep. His three oldest brothers were soldiers in King Saul's army.\n\nOne day, his father said, “Take this bread to your brothers.” When David came to the army, he heard a loud voice. It was Goliath, a very big and strong soldier from the other side. “Send one man to fight me!” he shouted. He did this every day for forty days. Everybody was afraid.\n\n“I will fight him,” said David.\n\n“You are only a boy,” said King Saul.\n\n“When a lion took one of my sheep, I saved it,” said David. “God helped me then, and he will help me now.”\n\nThe king gave David his own heavy armour, but David could not walk in it. He took it off. He picked up five smooth stones from the river, and he took his sling.\n\nGoliath laughed at him. But David said, “You come with a sword. I come in the name of God.” He ran forward and threw one stone. It hit Goliath on the forehead, and the big man fell to the ground.\n\nDavid had five stones. He needed only one.",
    write: "What big problem did you once face? What helped you?",
    questions: [
      { q: "What was David's work?", options: ["He looked after sheep", "He was a soldier", "He made bread"] },
      { q: "Why did he take off the king's armour?", options: ["He could not walk in it", "It was broken", "It was too small"] },
      { q: "How many stones did he throw?", options: ["One", "Five", "Forty"] } ] },
  { id: "bible-daniel", stage: "Bible stories", place: "lion", title: "Daniel and the Lions", source: "Daniel 6",
    text: "Daniel worked for King Darius. He was honest and did his work well, so the king wanted to give him power over the whole country. The other leaders were jealous. They looked for something wrong in Daniel's work, but they found nothing.\n\nThey knew that Daniel prayed to God three times every day. So they went to the king. “Make a new law,” they said. “For thirty days, people may pray only to you. If they pray to anyone else, throw them to the lions.” The king signed it.\n\nDaniel heard about the law. He went home, opened his windows and prayed, as he always did.\n\nThe leaders ran to tell the king. King Darius was very sad, because he liked Daniel. But he could not change the law. “I hope your God will save you,” he said. They put Daniel in with the lions and closed the door with a big stone.\n\nThat night, the king did not eat, and he could not sleep. Very early in the morning, he ran to the lions. “Daniel! Did your God save you?”\n\n“Yes, my king!” Daniel answered. “God sent his angel and closed the lions' mouths.” There was not one mark on him.",
    write: "Daniel did what he believed was right. Write about a time when doing the right thing was hard.",
    questions: [
      { q: "Why did the leaders not like Daniel?", options: ["They were jealous", "He took their money", "He was lazy"] },
      { q: "What did Daniel do after the new law?", options: ["He prayed as before", "He ran away", "He stopped praying"] },
      { q: "What did the king do that night?", options: ["He could not sleep", "He had a party", "He made a new law"] } ] },
  { id: "bible-storm", stage: "Bible stories", place: "boat", title: "The Storm", source: "Mark 4:35–41",
    text: "It was evening. All day, Jesus had taught a big crowd beside the lake. Now he was tired. “Let us go to the other side,” he told his friends.\n\nThey left the people and went in a boat. Jesus lay down in the back of the boat, put his head on a cushion and fell asleep.\n\nThen a strong wind began to blow. The waves became bigger and bigger. Water came into the boat, and it was nearly full. Some of the men were fishermen. They knew the lake well, but now even they were afraid.\n\nJesus was still sleeping. They woke him up. “Teacher!” they shouted. “Don't you care? We are going to die!”\n\nJesus stood up. He spoke to the wind and the water. “Quiet! Be still!”\n\nThe wind stopped. The lake became completely calm.\n\nThen he turned to his friends. “Why are you so afraid?” he asked them. “Do you still not have faith?”\n\nThe men looked at each other. They were full of wonder. “Who is this man?” they said. “Even the wind and the water listen to him!”",
    write: "What do you do when you are afraid? What helps you to be calm?",
    questions: [
      { q: "What was Jesus doing when the storm came?", options: ["Sleeping", "Teaching", "Fishing"] },
      { q: "Why were the men afraid?", options: ["The boat was filling with water", "They were lost", "It was too dark to see"] },
      { q: "What happened when Jesus spoke?", options: ["The wind stopped", "The boat broke", "The men went home"] } ] },
  { id: "bible-bread", stage: "Bible stories", place: "basket", title: "A Boy's Lunch", source: "John 6:1–14",
    text: "A very big crowd followed Jesus to a hill near the lake. They wanted to hear him, and they had seen him make sick people well.\n\nJesus looked at all the people. “Where can we buy bread for them?” he asked Philip.\n\nPhilip thought about the money. “If a man works for half a year, he still cannot pay for all this bread!”\n\nThen Andrew came. “There is a boy here,” he said. “He has five small loaves of bread and two small fish. But that is nothing for so many people.”\n\n“Tell the people to sit down,” said Jesus. There was a lot of grass, and they all sat. There were about five thousand men, and many women and children too.\n\nJesus took the boy's bread and thanked God for it. Then he gave it to the people, and he did the same with the fish. Everybody ate. Nobody was hungry.\n\n“Now pick up what is left,” said Jesus. “Do not waste anything.” His friends filled twelve baskets.\n\nThat morning, the boy had only a small lunch. But he gave it, and it was enough for everyone.",
    write: "Write about something small that you gave, or that somebody gave you.",
    questions: [
      { q: "What did the boy have?", options: ["Five loaves and two fish", "Two loaves and five fish", "Twelve baskets of bread"] },
      { q: "What did Jesus do before he gave out the bread?", options: ["He thanked God", "He paid for it", "He counted the people"] },
      { q: "How much was left?", options: ["Twelve baskets", "Nothing", "Two fish"] } ] },
  { id: "bible-samaritan", stage: "Bible stories", place: "hills", title: "The Good Samaritan", source: "Luke 10:25–37",
    text: "A man asked Jesus a question. “The law says I must love my neighbour. But who is my neighbour?” Jesus answered him with a story.\n\nA man was walking from Jerusalem to Jericho. On the road, robbers attacked him. They took his clothes, beat him and left him on the ground, nearly dead.\n\nSoon a priest came down the road. He saw the man, but he crossed to the other side and walked on. Then another man came, who worked in the temple. He saw him too, and he also walked past.\n\nThen a Samaritan came. The Jews and the Samaritans were not friends. But when he saw the hurt man, he felt sorry for him. He cleaned his wounds and put cloth around them. He put the man on his own donkey, took him to a small hotel and looked after him.\n\nThe next day, he gave the hotel owner some money. “Take care of him,” he said. “If you spend more, I will pay you when I come back.”\n\n“Now,” said Jesus, “which of the three was a neighbour to the hurt man?”\n\n“The one who was kind to him,” the man answered.\n\n“Go,” said Jesus, “and do the same.”",
    write: "Write about a time when someone you did not know was kind to you.",
    questions: [
      { q: "What did the first two men do?", options: ["They walked past", "They helped him", "They called the robbers"] },
      { q: "What did the Samaritan do?", options: ["He took the man to a hotel and paid", "He gave him a map", "He went to find the robbers"] },
      { q: "Who is a good neighbour in this story?", options: ["The one who was kind", "The one who lived near", "The one who was rich"] } ] },
  { id: "bible-son", stage: "Bible stories", place: "home", title: "The Lost Son", source: "Luke 15:11–32",
    text: "Jesus told this story. A man had two sons. One day, the younger son said, “Father, give me my part of your money now.” So the father gave it to him.\n\nThe young man went to a country far away. He had parties and spent everything. Then there was no food in that country, and he became very hungry. He found work with pigs. He was so hungry that he wanted to eat the pigs' food.\n\nAt last, he thought, “My father's workers have more than enough to eat. I will go home. I will say, ‘Father, I have done wrong. I am not good enough to be your son. Let me be one of your workers.’”\n\nHe was still far from the house when his father saw him. The father ran to him, put his arms around him and kissed him.\n\n“Father, I have done wrong,” the son began.\n\nBut his father called the workers. “Quick! Bring the best clothes. Put a ring on his finger and shoes on his feet. Let's eat and be happy!”\n\nThe older son was angry. “I have always worked for you,” he said, “and you never gave me a party.”\n\n“My son,” said the father, “you are always with me, and everything I have is yours. But your brother was lost, and now he is found.”",
    write: "Write a message to someone you want to forgive, or to someone you want to say sorry to.",
    questions: [
      { q: "What did the younger son ask for?", options: ["His part of the money", "A new house", "A job"] },
      { q: "What did the father do when he saw his son?", options: ["He ran to him", "He closed the door", "He sent him away"] },
      { q: "Why was the older brother angry?", options: ["He never had a party", "He lost his money", "He had to look after pigs"] } ] }
];

// Conversations. The first eight belong to the levels, in order. The ones with a "group" are extra: they are
// listed under People and come from everyday life. Add a person to PEOPLE in art.js for each one.
// "keys" is what a reply should contain: one word or phrase from
// each list. Write keys without short forms or punctuation ("i am", not "I'm").
const talk = (id, title, scene, turns, group) => ({ id, title, scene, group, steps: turns.map(([them, goal, keys, target]) => ({ kind: "talk", them, goal, keys, target })) });

const TALKS = [
  talk("talk-1", "A new neighbour", "You meet Grace outside your home.", [
    ["Hello! I don't think we've met. I'm Grace.", "Say hello and tell her your name.", [["my name", "i am", "call me"]], "Hello Grace. I'm Efua. Nice to meet you."],
    ["Nice to meet you too. Where are you from?", "Tell her where you are from.", [["from", "born in"]], "I'm from Kumasi, in Ghana."],
    ["Oh, lovely. And what do you do?", "Tell her your job.", [["i am", "i work", "i sell", "i have", "i look after", "i do", "i cook", "i clean", "i teach"]], "I work in a shop. I sell clothes."],
    ["That sounds interesting. I'm a nurse.", "Ask her a question about her work.", [["do you", "where", "how", "is it", "are you", "what"]], "Do you like your job?"],
    ["I love it! Well, I have to go to work now.", "Say it was nice to meet her, and goodbye.", [["nice", "lovely", "good", "pleasure"], ["bye", "goodbye", "see you", "take care", "have a"]], "It was nice to meet you. See you soon. Bye!"]
  ]),
  talk("talk-2", "At the market", "You want to buy tomatoes.", [
    ["Good morning! What would you like?", "Greet the seller and say what you want.", [["tomato", "tomatoes"]], "Good morning. I'd like some tomatoes, please."],
    ["These are fresh today. Look!", "Ask the price.", [["how much", "price", "cost"]], "They look good. How much are they?"],
    ["Thirty cedis for one bag.", "Say it is too much. Ask for a lower price.", [["expensive", "too much", "reduce", "lower", "cheaper", "discount", "less", "twenty"]], "That's a bit expensive. Could you reduce it, please?"],
    ["All right. Two bags for fifty.", "Agree and take two bags.", [["ok", "okay", "yes", "all right", "alright", "good", "fine", "take", "deal"]], "All right, I'll take two bags."],
    ["Here you are. That's fifty, please.", "You only have a hundred cedi note. Tell the seller and ask for change.", [["hundred", "100", "change"]], "I only have a hundred. Do you have change?"]
  ]),
  talk("talk-3", "Seeing the doctor", "You have had a headache since Monday.", [
    ["Come in and sit down. What seems to be the problem?", "Say what is wrong.", [["headache", "head", "pain", "hurt", "hurts"]], "I have a bad headache."],
    ["I'm sorry to hear that. How long have you had it?", "Say when it started.", [["since", "for", "ago", "started", "monday"]], "I've had it since Monday."],
    ["Do you have any other problems?", "Say you feel dizzy and you are not sleeping well.", [["dizzy", "sleep", "sleeping"]], "Yes, I feel dizzy and I'm not sleeping well."],
    ["Are you taking any medicine at the moment?", "Answer the question. Yes or no, and what.", [["no", "not", "yes", "take", "taking"]], "No, I'm not taking any medicine."],
    ["Take this medicine twice a day, after food.", "Repeat the instructions to check them.", [["twice", "two times", "two"], ["food", "eat", "eating", "meal", "meals"]], "So I take it twice a day, after food. Is that right?"]
  ]),
  talk("talk-4", "Calling the clinic", "You call to make an appointment.", [
    ["Good morning, Hill Clinic. How can I help you?", "Say you want an appointment.", [["appointment", "see the doctor", "see a doctor"]], "Good morning. I'd like to make an appointment, please."],
    ["Of course. What's your name, please?", "Give your name.", [["my name", "i am", "it is", "this is"]], "My name is Efua Mensah."],
    ["Thank you. Can you come today at three?", "Say you can't. Ask for tomorrow.", [["can not", "sorry", "no", "busy", "not"], ["tomorrow"]], "I'm sorry, I can't come today. Do you have anything tomorrow?"],
    ["Yes. Tomorrow at ten fifteen.", "Repeat the time to check it.", [["ten"], ["fifteen", "quarter"]], "Tomorrow at ten fifteen. Is that right?"],
    ["That's right. Is there anything else?", "Say no, thank them and say goodbye.", [["thank", "thanks"]], "No, that's all. Thank you for your help. Goodbye."]
  ]),
  talk("talk-5", "A job interview", "You want a job in a hotel.", [
    ["Good morning. Please sit down. Tell me about yourself.", "Say your name and what work you have done.", [["work", "worked", "sold", "sell", "years", "job", "experience", "cooked", "cleaned"]], "Good morning. My name is Efua. I sold food in the market for eight years."],
    ["What are you good at?", "Say one thing you do well.", [["good", "can", "well", "like"]], "I'm good with customers, and I work hard."],
    ["Why do you want to work here?", "Give one good reason.", [["because", "want", "like", "love", "would", "learn"]], "I like meeting people, and I want to learn new skills."],
    ["Do you have any questions for me?", "Ask about the hours or the first day.", [["what", "when", "how", "do", "is", "will", "could"]], "Yes. What are the working hours?"],
    ["Eight to four, Monday to Friday. Can you start next week?", "Say yes and thank them.", [["yes", "can", "sure", "of course"], ["thank", "thanks"]], "Yes, I can start on Monday. Thank you very much."]
  ]),
  talk("talk-6", "A lost bank card", "You call the bank.", [
    ["Good afternoon. How can I help you?", "Say you have lost your bank card.", [["lost", "lose", "can not find", "missing", "stolen"], ["card"]], "Good afternoon. I have lost my bank card."],
    ["I'm sorry to hear that. When did you last use it?", "Say when you used it.", [["yesterday", "today", "morning", "ago", "last", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday", "night", "evening", "afternoon"]], "I used it yesterday afternoon, at the supermarket."],
    ["Thank you. Would you like me to block the card?", "Say yes. Ask them to block it now.", [["yes", "please", "block"]], "Yes, please block it now."],
    ["It's blocked. A new card will come in the post.", "Ask how long it will take.", [["how long", "when", "how many days"]], "How long will it take?"],
    ["About five days. Never tell anyone your PIN.", "Say you understand, and say thank you.", [["thank", "thanks", "understand", "will not", "never"]], "I understand. I never share my PIN. Thank you."]
  ]),
  talk("talk-7", "At the airport", "An officer checks your passport.", [
    ["Good morning. Passport, please.", "Greet the officer and give your passport.", [["here", "morning", "hello", "this is"]], "Good morning. Here it is."],
    ["What is the purpose of your visit?", "Say why you are travelling.", [["visit", "visiting", "see", "work", "holiday", "family", "study", "wedding"]], "I'm visiting my sister."],
    ["How long are you staying?", "Say how long.", [["week", "weeks", "month", "months", "day", "days", "year", "until"]], "I'm staying for three weeks."],
    ["And where will you be staying?", "Say where you will stay.", [["with", "at", "in", "house", "hotel"]], "I'm staying with my sister in London."],
    ["Thank you. Enjoy your visit.", "Thank the officer and ask where to collect your bags.", [["where"], ["bag", "bags", "suitcase", "luggage", "baggage"]], "Thank you. Where do I collect my bags, please?"]
  ]),
  talk("talk-8", "No heating", "You call your landlord.", [
    ["Hello, David speaking.", "Say who you are and where you live.", [["this is", "i am", "my name", "it is"]], "Hello David. This is Efua, from flat nine."],
    ["Hi! What can I do for you?", "Say the heating is not working.", [["heating", "heater", "cold"]], "The heating isn't working, and the flat is very cold."],
    ["Oh dear. When did it stop?", "Say when it stopped.", [["yesterday", "last", "today", "morning", "ago", "since", "night", "evening"]], "It stopped last night."],
    ["I can send someone on Thursday.", "Say you have small children. Ask for someone sooner.", [["child", "children", "kids", "baby"], ["today", "tomorrow", "sooner", "earlier", "now", "soon", "before"]], "I have small children. Could someone come today, please?"],
    ["You're right. I'll send someone this afternoon.", "Thank him and say you will be at home.", [["thank", "thanks"], ["home", "here", "in"]], "Thank you very much. I'll be at home all afternoon."]
  ]),
  talk("day-1", "Morning greetings", "It is early. Auntie Esi walks past your shop.", [
    ["Good morning! You are up early.", "Greet her and ask how she is.", [["morning", "hello", "hi"], ["how"]], "Good morning! How are you today?"],
    ["I'm fine, thank you. And you?", "Say how you are, and thank her.", [["fine", "well", "good", "okay", "ok", "great", "tired"], ["thank", "thanks"]], "I'm very well, thank you."],
    ["Good. I'm on my way to work.", "Ask about her family.", [["family", "children", "kids", "husband", "mother", "everyone"], ["how"]], "How are the children?"],
    ["They are all well. Is the shop open now?", "Say yes, and ask what she needs.", [["yes", "open"], ["what", "need", "like", "want", "anything", "help"]], "Yes, we're open. Do you need anything?"],
    ["Not now, thank you. I'll pass by this evening.", "Wish her a good day.", [["have a", "good day", "nice day", "see you", "take care", "bye", "goodbye", "later"]], "All right. Have a nice day. See you later!"]
  ], "shop"),
  talk("day-2", "A boy buys sweets", "Kofi, a schoolboy, comes to your shop.", [
    ["Good morning, Madam.", "Greet Kofi. Ask how he is.", [["morning", "hello", "hi"], ["how"]], "Good morning, Kofi. How are you doing?"],
    ["I'm fine. Please, I want some sweets.", "Ask which ones he wants.", [["which", "what", "how many"]], "Which ones would you like?"],
    ["The red ones, please. How much are they?", "Tell him the price. They are one cedi each.", [["one", "cedi", "cedis"]], "They are one cedi each."],
    ["I'll have three, please.", "Tell him how much to pay.", [["three"]], "That's three cedis, please."],
    ["Here you are.", "Thank him and tell him to be careful on the road.", [["thank", "thanks"], ["careful", "safe", "road", "care"]], "Thank you, Kofi. Be careful on the road."]
  ], "shop"),
  talk("day-3", "Not enough money", "Ama wants a drink, but she does not have enough money.", [
    ["Please, I want a cold drink.", "Tell her the price. It is five cedis.", [["five"]], "The cold drinks are five cedis."],
    ["Oh. I only have three cedis.", "Say sorry, it is not enough.", [["sorry", "not", "more", "less"]], "I'm sorry, that's not enough for a drink."],
    ["What can I get for three cedis?", "Offer her something else.", [["you can", "biscuit", "biscuits", "water", "sweets", "have", "get", "buy", "toffee"]], "You can have water or some biscuits."],
    ["I'll have the water, please.", "Give it to her with her change. Water is one cedi.", [["here", "take"], ["change", "two"]], "Here you are. And here is your change, two cedis."],
    ["Thank you. Bye-bye!", "Tell her to go straight to school.", [["school", "class", "late"]], "Bye, Ama. Go straight to school. Don't be late!"]
  ], "shop"),
  talk("day-4", "Can I pay later?", "Mr Mensah wants to buy on credit.", [
    ["Good afternoon. Do you have bread?", "Say yes. Ask how many he wants.", [["yes"], ["how many", "how much", "which", "one", "want", "like"]], "Good afternoon. Yes, I do. How many would you like?"],
    ["Two, please. But can I pay you tomorrow?", "Say politely that you cannot give credit.", [["sorry", "can not", "not", "no"]], "I'm sorry, I can't give credit today."],
    ["Please, I will bring it in the morning.", "Say what you can do. For example, keep one for him.", [["keep", "one", "can", "if", "when", "bring"]], "I can keep them for you until you bring the money."],
    ["All right. I have money for one now.", "Say that is fine, and give him the price: ten cedis.", [["ten"]], "That's fine. One is ten cedis, please."],
    ["Here it is. Thank you for understanding.", "Thank him and say you will see him tomorrow.", [["thank", "thanks", "welcome"], ["tomorrow", "see you", "bye", "goodbye", "good day"]], "Thank you. See you tomorrow."]
  ], "shop"),
  talk("day-5", "After school", "Your daughter comes home from school.", [
    ["Mum, I'm home!", "Welcome her and ask about her day.", [["how", "what"], ["day", "school", "today"]], "Welcome home! How was school today?"],
    ["It was good. We learned a new song.", "Ask her to sing it for you.", [["sing", "hear", "listen", "teach"]], "That's lovely. Can you sing it for me?"],
    ["Later! I'm hungry now.", "Ask if she has washed her hands.", [["hands", "wash", "washed"]], "Have you washed your hands?"],
    ["Not yet. What are we eating?", "Tell her to wash her hands, and say what the food is.", [["wash", "go"], ["rice", "banku", "soup", "stew", "yam", "beans", "fish", "food", "chicken", "plantain", "kenkey", "fufu", "waakye", "eating", "having", "bread", "eggs"]], "Go and wash them first. We're having rice and stew."],
    ["Yes! I love rice and stew.", "Ask if she has homework.", [["homework", "home work"]], "Good. Do you have any homework?"]
  ], "children"),
  talk("day-6", "Homework time", "Your son does not want to do his homework.", [
    ["Mum, can I watch TV?", "Ask if he has finished his homework.", [["homework", "home work"]], "Have you finished your homework?"],
    ["Not yet. It's too hard.", "Ask what is hard, or tell him you will help.", [["help", "what", "which", "show", "let us", "let me"]], "Let me see. Which part is hard?"],
    ["I don't understand this question.", "Tell him to read it aloud slowly.", [["read"]], "Read it to me slowly."],
    ["Oh! I think I know the answer now.", "Praise him.", [["good", "well done", "great", "proud", "excellent", "clever", "very"]], "Well done! I'm proud of you."],
    ["Can I watch TV now?", "Say yes, when he finishes. Say for how long.", [["when", "after", "finish", "finished", "first", "yes", "minutes", "hour"]], "Yes, when you finish. You can watch for thirty minutes."]
  ], "children"),
  talk("day-7", "At the MP's office", "The road near your shop is bad. You visit the MP's office.", [
    ["Good morning. This is the MP's office. How can I help you?", "Greet her. Say you want to talk about a problem in your area.", [["problem", "road", "talk", "speak", "report", "complain", "issue", "see", "about"]], "Good morning. I'd like to talk about a problem in our area."],
    ["Of course. What is the problem?", "Tell her about the road.", [["road", "roads", "holes", "potholes", "street"]], "The road near my shop is very bad. It has many big holes."],
    ["I'm sorry to hear that. How long has it been like this?", "Say how long.", [["since", "for", "ago", "year", "years", "month", "months", "week", "weeks", "started"]], "It has been like this for two years."],
    ["How does it affect the people there?", "Say what happens, especially to children.", [["children", "child", "fall", "cars", "rain", "water", "people", "school", "dangerous", "accident", "accidents", "customers"]], "When it rains, children fall on their way to school."],
    ["Thank you for telling us. I'll write a report.", "Ask when you will get an answer.", [["when", "how long", "what day", "how soon"]], "Thank you. When will we hear from you?"]
  ], "community"),
  talk("day-8", "Meeting the MP", "The MP comes to a meeting in your town. It is your turn to speak.", [
    ["Yes, Madam. Please go ahead with your question.", "Greet the MP. Say your name and your work.", [["my name", "i am"], ["shop", "sell", "store", "trader", "work", "business"]], "Good afternoon, Honourable. My name is Efua and I have a shop here."],
    ["You are welcome. What would you like to say?", "Say one thing your town needs.", [["need", "needs", "want", "water", "light", "lights", "road", "roads", "school", "clinic", "toilet", "market", "jobs"]], "We need street lights near the school."],
    ["Why is this important to you?", "Give a reason. Use “because”.", [["because", "so that", "so"]], "It's important because our children walk home in the dark."],
    ["I understand. We are looking for money for it.", "Ask what the plan is, or when it will start.", [["when", "what", "how", "which", "will"]], "When will the work start, please?"],
    ["We hope to begin in March.", "Thank the MP. Say you will follow up.", [["thank", "thanks"]], "Thank you, Honourable. We will come back to you in March."]
  ], "community")
];

const TALK_GROUPS = [["shop", "At your shop"], ["children", "Your children"], ["community", "Your community"], [undefined, "More people"]];

// ---------- Writing ----------
// "parts" is what a good message has: [what to write, words that show it is there, a way to begin].
// The words follow the same rule as "keys" above.
const task = (id, group, title, scene, parts, example) => ({ id, group, title, scene, parts: parts.map(([goal, keys, start]) => ({ goal, keys, start })), example });

const WRITING = [
  task("w-greet", "shop", "A morning message", "Write a good morning message to a customer who is also your friend.", [
    ["Greet your friend", ["good morning", "hello", "hi", "dear"], "Good morning, "],
    ["Ask how they are", ["how are", "how is", "hope you"], "How are you today? "],
    ["Wish them a good day", ["nice day", "good day", "lovely day", "blessed day", "great day", "have a"], "Have a lovely day."]
  ], "Good morning, Esi! How are you today? I hope the children are well. Have a lovely day."),
  task("w-new", "shop", "New things in the shop", "Tell your customers what you have in the shop today.", [
    ["Greet your customers", ["good morning", "hello", "dear", "hi", "good afternoon", "good evening"], "Good morning, dear customers. "],
    ["Say what is new", ["new", "now have", "fresh", "we have", "i have", "arrived"], "We now have "],
    ["Say the price", ["cedi", "cedis", "price", "each", "cost", "costs"], "They cost "],
    ["Say when you are open", ["open", "close", "until"], "We are open from "]
  ], "Good morning, dear customers. We now have fresh bread and new school bags. The bread is ten cedis and the bags are eighty cedis each. We are open from six in the morning until eight at night. You are all welcome."),
  task("w-parent", "shop", "A message to a parent", "A child left something in your shop, or came with too little money. Write to the parent.", [
    ["Greet the parent and say who you are", ["this is", "i am", "my name"], "Good afternoon. This is "],
    ["Say what happened", ["came", "left", "forgot", "bought", "did not", "today", "yesterday"], "Your son came to my shop today and "],
    ["Say what they should do", ["please", "can you", "could you"], "Please "],
    ["Thank them", ["thank", "thanks"], "Thank you."]
  ], "Good afternoon. This is Efua from the shop near the school. Your son came to my shop today and left his bag here. It is safe with me. Please come for it before eight tonight. Thank you."),
  task("w-order", "shop", "Order from a supplier", "Your shop is running low. Write to the person who brings your goods.", [
    ["Greet them", ["good morning", "good afternoon", "good evening", "hello", "dear", "hi"], "Good morning, "],
    ["Say what you need and how many", ["need", "order", "want", "like", "send", "bring"], "I would like to order "],
    ["Ask the price", ["how much", "price", "cost", "total"], "How much is everything? "],
    ["Ask when it will come", ["when", "what time", "what day", "which day"], "When can you bring it?"]
  ], "Good morning, Mr Boateng. I would like to order five boxes of biscuits, three boxes of sweets and ten packs of water. How much is everything? When can you bring it? I need it before Friday, please."),

  task("w-child", "children", "A note for your child", "You are at the shop. Leave a note for your child to read after school.", [
    ["Begin with your child's name", ["my dear", "dear", "hello", "hi", "darling"], "My dear "],
    ["Say where the food is", ["food", "rice", "eat", "soup", "kitchen", "table", "stew"], "Your food is "],
    ["Say what to do", ["please", "do your", "wash", "finish", "remember", "do not"], "Please "],
    ["End with love", ["love", "proud", "see you"], "I love you. "]
  ], "My dear Akua, welcome home. Your food is on the table. Please wash your hands and eat before you do your homework. I will be home at seven. I love you. Mum"),
  task("w-proud", "children", "Tell your child you are proud", "Your child did something good. Write and say so.", [
    ["Say you are proud", ["proud", "happy", "well done"], "I am very proud of you because "],
    ["Say what your child did", ["because", "you helped", "you did", "you worked", "you passed", "you were", "you cleaned", "when you", "how you"], "You helped "],
    ["Say how it made you feel", ["feel", "felt", "made me", "happy", "smile", "makes me"], "It made me "]
  ], "My dear Kwame, I am very proud of you because you helped your little sister with her reading. You were kind and patient. It made me very happy. Well done, and keep it up!"),
  task("w-teacher", "children", "A note to the teacher", "Your child cannot go to school today. Write to the teacher.", [
    ["Greet the teacher", ["dear", "good morning", "hello"], "Dear Teacher, "],
    ["Say who your child is", ["my son", "my daughter", "my child", "mother of", "mother", "parent"], "My daughter "],
    ["Say why your child is not coming", ["because", "sick", "ill", "fever", "hospital", "clinic", "not well", "travel"], "cannot come to school today because "],
    ["Ask about the work", ["homework", "work", "miss", "missed", "lesson", "lessons"], "Please send me the work that she will miss. "],
    ["Thank the teacher", ["thank", "thanks"], "Thank you."]
  ], "Dear Mrs Owusu, my daughter Akua cannot come to school today because she has a fever. I am taking her to the clinic this morning. Please send me the work that she will miss. I hope she can come back on Thursday. Thank you."),
  task("w-rules", "children", "Rules at home", "Write clear rules for your children about phones, TV or work at home.", [
    ["Say what the rules are about", ["rule", "rules", "from today", "everyone", "phone", "phones", "tv"], "These are our rules about "],
    ["Say what they can do", ["you can", "you may"], "You can "],
    ["Say what they must do", ["must", "have to", "finish", "before"], "You must "],
    ["Give a reason", ["because", "so that", "so"], "This is because "]
  ], "These are our rules about the phone. You can use it for one hour in the evening. You must finish your homework first. You must not take it to bed. This is because you need to sleep well for school."),

  task("w-mp", "community", "A letter to your MP", "Something in your area needs fixing. Write to your MP. This is a long one, so take your time.", [
    ["Begin with respect", ["dear", "honourable", "sir", "madam"], "Dear Honourable, \n\n"],
    ["Say who you are and where you live", ["my name", "i am", "i live", "i sell"], "My name is … and I live in "],
    ["Say why you are writing", ["i am writing", "writing to", "writing about", "to tell you"], "I am writing to you about "],
    ["Say how long it has been a problem", ["for", "since", "ago", "years", "months", "weeks"], "It has been a problem for "],
    ["Say how it hurts people", ["children", "people", "customers", "accident", "accidents", "dangerous", "sick", "fall", "we can not", "because of this"], "Because of this, "],
    ["Ask for one clear thing", ["please", "could you", "we ask", "i ask", "would like"], "We ask you to please "],
    ["End politely", ["thank", "yours", "sincerely", "faithfully", "forward to"], "\n\nYours sincerely, \n"]
  ], "Dear Honourable,\n\nMy name is Efua Mensah and I live in your constituency. I have a small shop near the primary school.\n\nI am writing to you about the road in front of the school. It has been full of holes for two years. When it rains, the holes fill with water and nobody can see how deep they are. Because of this, children fall on their way to school, and cars drive close to them to avoid the holes. Last month a boy was hurt.\n\nWe ask you to please send someone to look at the road, and to tell us when it will be repaired. Many parents are worried and would be happy to meet you.\n\nThank you for your time. I look forward to hearing from you.\n\nYours sincerely,\nEfua Mensah"),
  task("w-followup", "community", "Ask again, politely", "You wrote to the MP's office but nobody answered. Write again.", [
    ["Say when you wrote before", ["wrote", "sent", "letter", "message"], "I wrote to you on "],
    ["Remind them of the problem", ["about", "problem", "road", "water", "light", "lights"], "It was about "],
    ["Say that nothing has changed", ["still", "not", "no answer", "nothing"], "The problem is still "],
    ["Ask for an answer by a day", ["by", "before", "when", "please"], "Please let us know by "],
    ["Thank them", ["thank", "thanks"], "Thank you."]
  ], "Dear Honourable,\n\nI wrote to you on 3 March about the road near our primary school. I have not had an answer yet, and the road is still very bad. Now that the rains have started, it is getting worse.\n\nPlease let us know by the end of this month what will be done. I can also come to your office if that is easier.\n\nThank you.\nEfua Mensah"),
  task("w-opinion", "community", "What I think", "Write what you think about something in your town or your country.", [
    ["Say what you think", ["i think", "i believe", "in my opinion", "my view", "i feel"], "I think that "],
    ["Give your first reason", ["because", "first", "one reason"], "The first reason is "],
    ["Give an example from your life", ["for example", "in my", "last", "when i", "every day", "yesterday"], "For example, "],
    ["Show the other side", ["but", "some people", "other people", "others", "however"], "Some people say "],
    ["Say what should happen", ["should", "must", "need to", "needs to"], "We should "]
  ], "I think that our town needs a better market. The first reason is that there is no shade, so the food spoils in the sun. For example, last week I lost half of my tomatoes. Some people say that a new market costs too much. I understand that, but we lose money every day. We should start with a simple roof and build the rest later."),
  task("w-meeting", "community", "Invite people to a meeting", "Write to your neighbours about a meeting.", [
    ["Greet everyone", ["dear", "good morning", "good evening", "hello", "good afternoon"], "Dear neighbours, "],
    ["Say what the meeting is about", ["about", "to talk", "discuss"], "We will meet to talk about "],
    ["Say the day and time", ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday", "tomorrow", "today", "at"], "The meeting is on Saturday at "],
    ["Say the place", ["at the", "in the", "in front", "near", "place", "outside", "my house", "my shop"], "It is at "],
    ["Ask them to come", ["please", "come", "join", "welcome"], "Please come and bring "]
  ], "Dear neighbours, we will meet on Saturday at four in the afternoon to talk about the water problem. The meeting is in the church hall. Please come and bring your questions. If you cannot come, send me a message and I will share your views.")
];

const WRITING_GROUPS = [["shop", "At your shop"], ["children", "Your children"], ["community", "Your community"]];

// Extra phrases from everyday life, shown first under "Useful English".
const DAY_PHRASES = [
  { title: "Greeting people at the shop", phrases: ["Good morning! How are you doing?", "Hello, my dear. Are you going to school?", "How is your mother?", "What would you like?", "That's five cedis, please.", "Here is your change.", "I'm sorry, we don't have any left.", "Have a good day at school!"] },
  { title: "Talking to your children", phrases: ["Welcome home! How was school?", "Have you done your homework?", "Please wash your hands.", "Let me help you.", "Turn off the TV, please.", "It's time for bed.", "I'm proud of you.", "Tell me about your day."] },
  { title: "Writing to your MP", phrases: ["I am writing to you about …", "It has been a problem for two years.", "Because of this, our children are not safe.", "Could you please tell us when the work will start?", "We would be grateful for your help.", "Thank you for your time.", "I look forward to hearing from you."] }
];

// Questions for "Talk for one minute". Each has a few ways to begin.
const TOPICS = [
  ["What did you do yesterday?", ["In the morning, I …", "After that, …", "In the evening, …"]],
  ["Describe your best friend.", ["Her name is …", "She is …", "We often …"]],
  ["How do you cook your favourite food?", ["First, you …", "Then, you add …", "It tastes …"]],
  ["What makes you laugh?", ["I always laugh when …", "One day, …"]],
  ["Tell the story of a wedding or a party you went to.", ["Last year, I went to …", "There were …", "The best part was …"]],
  ["What was your school like?", ["My school was …", "My favourite teacher …", "I liked …"]],
  ["What are you going to do this weekend?", ["On Saturday, I'm going to …", "On Sunday, …"]],
  ["Describe the place where you grew up.", ["I grew up in …", "There is …", "People there …"]],
  ["What would you do with a lot of money?", ["First, I would …", "I would give …", "I would never …"]],
  ["Tell someone how to get from your home to the nearest shop.", ["Go out and turn …", "Go past …", "It is next to …"]],
  ["What do you do when you feel tired or sad?", ["When I'm tired, I …", "It helps me to …"]],
  ["Talk about a person who helped you.", ["When I was …", "She helped me to …", "I will never forget …"]],
  ["Which is better, the city or the village? Why?", ["I think … is better because …", "In the city, …", "But in the village, …"]],
  ["What is the best gift you ever got?", ["It was a …", "… gave it to me when …", "I loved it because …"]],
  ["Talk about your work or what you do all day.", ["I start at …", "Most of the time, I …", "The hardest part is …"]],
  ["What has changed since you were a child?", ["When I was a child, …", "Now, …", "I miss …"]],
  ["Sell something. Choose an object near you and tell me why I should buy it.", ["This is a …", "It is good for …", "I can give you …"]],
  ["What are you good at, and how did you learn it?", ["I'm good at …", "I learned it from …", "At first, …"]],
  ["Describe the weather today, and the weather you like best.", ["Today it is …", "I like it when …"]],
  ["Talk about a mistake you made and what you learned.", ["Once, I …", "I felt …", "Now I always …"]],
  ["What do you want to do in the next year?", ["This year, I want to …", "I'm going to …", "I hope …"]]
];

// Simple English meanings, shown when a learner taps a word in a story.
const WORD_HELP = {
  manners: "polite ways to behave", missed: "felt sad because someone was not there; or, did not catch", coin: "metal money", needle: "a thin, sharp thing for sewing", thread: "a long, thin string for sewing", pocket: "a small bag in your clothes", hole: "an empty space in something", describe: "say what something is like", goat: "a farm animal with horns", soap: "you wash with it", goods: "things to sell", signed: "wrote their name on it", sheet: "one flat piece", deep: "going down a long way",
  prophet: "a person who brings messages from God", owe: "must pay back", slaves: "people who are forced to work and are not free", jar: "a pot to keep things in", jars: "pots to keep things in", pour: "make water or oil run out of a pot", poured: "made it run out of the pot", grain: "small seeds used to make flour and bread", fields: "land where food grows", field: "land where food grows", belonged: "was his, hers or theirs", extra: "more than usual",
  soldier: "a person who fights in an army", soldiers: "people who fight in an army", army: "a country's group of soldiers", armour: "metal clothes for fighting", smooth: "not rough", sling: "a piece of leather for throwing stones", sword: "a long, sharp weapon", forehead: "the top part of your face", honest: "telling the truth and not stealing", jealous: "unhappy because someone has what you want", law: "a rule for the whole country", prayed: "talked to God", pray: "talk to God", angel: "a messenger from God",
  crowd: "a lot of people together", lake: "a big area of water with land around it", cushion: "a soft thing to rest on", waves: "moving hills of water", faith: "trust in God", wonder: "great surprise", loaves: "whole pieces of bread, before you cut them", waste: "use badly or throw away", baskets: "things for carrying food, made of dry plants",
  robbers: "people who steal", attacked: "started to hurt", priest: "a religious leader", temple: "a building where people pray to God", wounds: "places where the body is cut or hurt", donkey: "an animal like a small horse", samaritan: "a person from Samaria", ring: "you wear it on your finger", spent: "used money",
  slips: "falls because you cannot hold it", slipped: "fell because nobody could hold it", embarrassed: "feeling shy because something went wrong", library: "a place where you can borrow books", rubbish: "things you throw away", collect: "come and take", stranger: "a person you do not know", favourite: "the one you like best",
  shopkeeper: "the person who owns or works in a shop", cupboard: "a box or small room with a door, to keep things in", altogether: "everything added up", shelf: "a long flat place to put things on",
  chemist: "a shop that sells medicine", prescription: "a paper from the doctor that says which medicine you need", pharmacist: "the person who gives you medicine and explains it", certain: "very sure", exactly: "completely right",
  noon: "twelve o'clock in the day", correct: "right; or, to make right", nervous: "a little afraid", rests: "stops working and sits or lies down",
  calendar: "it shows the days and what you will do", visit: "going to see someone", instead: "in place of that",
  porridge: "a soft, warm breakfast food", strange: "not usual", cooker: "you cook food on it", handle: "the part you hold", battery: "it gives power to a clock or a phone", calm: "not worried or angry", ready: "able to start now", lovely: "very nice",
  parcel: "a box or bag you send by post", clerk: "a person who works at a counter or in an office", weighs: "sees how heavy it is", standard: "the usual kind", express: "faster than usual", difference: "how two things are not the same", receipt: "the paper that shows you paid", circle: "a round shape",
  bill: "a paper that says how much you must pay", double: "two times as much", tap: "water comes out of it", meter: "a machine that counts water or electricity", usual: "what happens most of the time", wrongly: "not in the right way", reference: "a number that helps people find your call or letter", complained: "said that you are not happy with something",
  traffic: "all the cars on the road", bridge: "a road over water or over another road", corner: "where two roads meet", return: "to go and come back", centre: "the middle", presses: "pushes with a finger", journey: "going from one place to another",
  form: "a paper with spaces to fill in", librarian: "a person who works in a library", proof: "something that shows it is true", electricity: "power for lights and machines",
  shy: "nervous about talking to people", knock: "the sound of a hand hitting a door", knocked: "hit the door with a hand", plate: "a flat dish for food", slower: "not so fast", laughed: "made a happy sound", street: "a road with houses", understand: "know the meaning",
  market: "a place where people buy and sell", fresh: "new and good to eat", greets: "says hello to", seller: "a person who sells things", price: "how much money it costs", expensive: "it costs a lot", politely: "in a kind, respectful way", cheaper: "it costs less", agrees: "says yes", note: "paper money", counts: "checks how many", change: "money you get back", enough: "as much as you need", both: "the two of them",
  cough: "the noise from your throat when you are ill", clinic: "a place to see a doctor or nurse", chest: "the front of your body, below your neck", medicine: "something you take to get better", tablet: "a small piece of medicine you swallow", tablets: "small pieces of medicine you swallow", twice: "two times", once: "one time", guess: "say something when you are not sure", nurse: "a person who cares for sick people", explained: "made it easy to understand", finished: "used all of it, or came to the end",
  local: "near your home", book: "arrange a time or place before you go", appointment: "an agreed time to meet someone", receptionist: "the person who welcomes you and answers the phone", repeats: "says again", kindly: "in a nice way", glad: "happy", checked: "looked or asked to be sure", confident: "sure that you can do it",
  interview: "a meeting where they ask questions before giving a job", practised: "did it many times to get better", mirror: "glass where you see yourself", full: "with no space left", experience: "what you have done and learned before", manager: "the person in charge", breath: "air you take in and let out", customers: "people who buy from you", honestly: "saying what is true", quickly: "fast", start: "begin",
  evening: "the end of the day", madam: "a polite word for a woman", account: "where the bank keeps your money", pin: "your secret number", fix: "make it work again", hurry: "wanting to do it fast", branch: "one office of a bank", quiet: "saying nothing", received: "got", myself: "me, not another person",
  cousin: "the child of your aunt or uncle", station: "a place where trains or buses stop", wrong: "not right", stop: "a place where the bus stops; or, to end", cross: "go to the other side", raining: "water is falling from the sky", late: "after the right time", oven: "a hot box for cooking food",
  heating: "what keeps a home warm", flat: "a home on one floor of a building", landlord: "the person who owns the home you rent", message: "words you leave for someone", clear: "easy to understand", address: "where you live: the house, street and town", neighbour: "a person who lives near you", heaters: "machines that make a room warm", thick: "not thin", blankets: "warm covers for a bed", engineer: "a person who repairs machines", lunchtime: "the middle of the day, when people eat",
  queue: "a line of people who are waiting", busy: "with many people or a lot to do", granddaughter: "the daughter of your son or daughter", turn: "the time when you can go; or, to change direction", surprised: "feeling that you did not expect it", born: "when you came into the world", mean: "what a word says", interested: "wanting to know more", waved: "moved a hand to say hello",
  wedding: "the day two people marry", zip: "it opens and closes clothes", broken: "not working", reduce: "make smaller or lower", mended: "made it good again", secret: "something you do not tell people", counted: "checked how many", keep: "not give back", needed: "had to have", lost: "could not find",
  headache: "a pain in your head", worried: "thinking something bad may happen", glasses: "you wear them to see better", letters: "a, b, c and so on", noise: "a sound", fallen: "gone down to the ground", stairs: "steps inside a building", frightened: "afraid", ambulance: "a car that takes sick people to hospital", awake: "not sleeping", blanket: "a warm cover for a bed", warm: "a little hot",
  carefully: "slowly, without mistakes", silence: "no sound", writing: "the way you make letters by hand", order: "ask a shop to make or send something", ordered: "asked for", baked: "cooked in an oven", repeat: "say again",
  colander: "a bowl with holes, to take water out of food", pan: "a metal pot for cooking", holes: "empty spaces you can see through", whispered: "said very quietly", fridge: "a cold box that keeps food fresh", forgot: "did not remember", blame: "say it is somebody's fault", mistake: "something you did wrong", truth: "what really happened", sign: "a notice people can read", boss: "the person you work for", beating: "moving, like a heart",
  spouse: "a husband or wife", difficult: "not easy", confused: "not able to understand", desk: "a table where someone works", congratulations: "what you say when something good happens to someone", won: "got a prize", prize: "what you get when you win", excited: "very happy about something new", competition: "a game or test that people try to win", deleted: "took it off the phone", careful: "thinking about danger", free: "you do not pay", niece: "the daughter of your brother or sister", spelled: "wrote the letters of",
  suitcase: "a big bag for travelling", shock: "a sudden bad surprise", label: "a small paper with a name on it", dried: "with the water taken out", ribbon: "a thin, pretty piece of cloth", asleep: "sleeping", empty: "with nobody or nothing inside", miles: "one mile is about 1.6 kilometres", watch: "a small clock on your arm; or, to look at",
  curtains: "cloth that covers a window", screen: "the part of a phone you look at", scarf: "you wear it around your neck", snow: "soft white ice that falls when it is very cold", afraid: "feeling fear", idea: "a new thought", perfect: "with no mistakes", mistakes: "things you did wrong", problem: "something that is not right"
};
