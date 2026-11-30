/**
 * ═════════════════════════════════════════════════════════════
 *  CENTRAL CONFIGURATION — the only file you need to edit.
 *
 *  1. Set `active` to the occasion you are inviting people to.
 *  2. Edit that occasion's block below (names, date, venue, message, photos).
 *  3. Turn sections on or off in `sections`.
 *  Colours, fonts, decorations and the opening animation follow the occasion
 *  automatically (see themes.js) — override any colour with `colors`.
 *
 *  Visitors can preview other occasions with ?occasion=engagement (etc.) when
 *  `showThemeSwitcher` is true. Duplicate the app folder to run a new event.
 *  Dates: ISO with the venue's offset (+05:30 for India).
 * ═════════════════════════════════════════════════════════════
 */

const U = (id) => `https://images.unsplash.com/photo-${id}`;

export const config = {
  active: 'housewarming',
  showThemeSwitcher: true,
  timeZone: 'Asia/Kolkata',
  music: null, // '/music/song.mp3' in public/, or null for the built-in melody
  colors: {}, // e.g. { primary: '#7b2d26' } to override the theme

  sections: {
    invitation: true,
    story: true,
    gallery: true,
    details: true,
    countdown: true,
    blessings: true,
    final: true,
  },

  events: {
    housewarming: {
      eventName: 'Griha Pravesh',
      title: 'Our New Home',
      hosts: 'Neha & Rahul Sharma',
      tagline: 'Four walls, a lot of love, and a door that is always open for you.',
      families: [
        { label: 'With the blessings of', names: 'Smt. Kamla & Sri. Om Prakash Sharma' },
        { label: 'Hosted by', names: 'Neha & Rahul Sharma, with Aarav & Myra' },
      ],
      message:
        'With the blessings of the Almighty and our elders, we are delighted to invite you to the Griha Pravesh of our new home. Join us for the puja, lunch and a little house tour.',
      start: '2027-01-24T09:30:00+05:30',
      end: '2027-01-24T14:30:00+05:30',
      timeLabel: 'Puja at 9:30 AM · Lunch from 12:30 PM',
      venue: { name: 'Sharma Niwas', area: 'Flat 1203, Tower B', address: 'Prestige Lakeside Habitat, Varthur, Bengaluru, Karnataka 560087', lat: 12.9373, lng: 77.7446 },
      instructions: 'Visitor parking at Gate 2. Please share your name at the security desk.',
      hero: U('1758523671285-9ff3f4e0ff38'),
      story: [
        { title: 'The search', text: 'Forty-two house visits, one spreadsheet and a lot of patience.', photo: U('1729838809728-48566c1ef0e9') },
        { title: 'The keys', text: 'The moment the door opened, we knew we were home.', photo: U('1758523670969-dd1b1254062d') },
        { title: 'Making it ours', text: 'Boxes, paint swatches and a balcony full of plants.', photo: U('1758523671893-0ba21cf4260f') },
      ],
      gallery: [U('1758523670991-ee93bc48d81d'), U('1758523671071-4e3c43d055e6'), U('1480074568708-e7b720bb3f09'), U('1711386862777-701a41786513'), U('1758523671285-9ff3f4e0ff38'), U('1729838809728-48566c1ef0e9')],
      blessing: 'Your blessings will fill our new home with happiness for years to come.',
      closing: 'We can’t wait to welcome you home!',
    },

    engagement: {
      eventName: 'Engagement Ceremony',
      title: 'We’re Engaged!',
      hosts: 'Kavya & Nikhil',
      tagline: 'A ring, a promise, and the beginning of forever.',
      families: [
        { label: 'Daughter of', names: 'Smt. Anitha & Sri. Suresh Reddy' },
        { label: 'Son of', names: 'Smt. Padma & Sri. Mohan Rao' },
      ],
      message: 'Together with our families, we invite you to celebrate our engagement — an evening of rings, blessings and dinner.',
      start: '2027-02-14T18:30:00+05:30',
      end: '2027-02-14T22:30:00+05:30',
      timeLabel: 'Ring ceremony at 7:00 PM · Dinner follows',
      venue: { name: 'Taj Falaknuma Palace', area: 'The Jade Room', address: 'Engine Bowli, Falaknuma, Hyderabad, Telangana 500053', lat: 17.3313, lng: 78.4676 },
      instructions: 'Dress code: pastels and ivory.',
      hero: U('1776085760267-e69edc53bc1f'),
      story: [
        { title: 'Hello', text: 'A shared table at a friend’s wedding and an argument about biryani.', photo: U('1774814328175-86c1ed4949e6') },
        { title: 'The question', text: 'Sunset, a lake and a very nervous Nikhil.', photo: U('1515934751635-c81c6bc9a2d8') },
        { title: 'Yes!', text: 'Two families, one celebration. Come join us.', photo: U('1665960213508-48f07086d49c') },
      ],
      gallery: [U('1593472129865-f71f62103a47'), U('1530738668449-74a0ef8c17ff'), U('1774814328175-86c1ed4949e6'), U('1515934751635-c81c6bc9a2d8'), U('1706741921974-967b3590743c'), U('1776085760267-e69edc53bc1f')],
      blessing: 'Your blessings mean the world to us as we take this first step together.',
      closing: 'See you at the ring ceremony!',
    },

    wedding: {
      eventName: 'Wedding',
      title: 'The Wedding',
      hosts: 'Ishita & Varun',
      tagline: 'Two hearts, one beautiful journey.',
      families: [
        { label: 'Daughter of', names: 'Smt. Ritu & Sri. Alok Verma' },
        { label: 'Son of', names: 'Smt. Seema & Sri. Rakesh Gupta' },
      ],
      message: 'With the blessings of our elders, we request the pleasure of your company at our wedding.',
      start: '2027-03-20T19:00:00+05:30',
      end: '2027-03-20T23:30:00+05:30',
      timeLabel: 'Pheras at 8:15 PM',
      venue: { name: 'ITC Maurya', area: 'The Grand Lawns', address: 'Sardar Patel Marg, Diplomatic Enclave, New Delhi 110021', lat: 28.5973, lng: 77.1735 },
      instructions: 'Baraat at 7:00 PM from the main porch.',
      hero: U('1722952934708-749c22eb2e58'),
      story: [
        { title: 'Met', text: 'College library, same book, different opinions.', photo: U('1779475559689-a19f9c339352') },
        { title: 'Fell', text: 'Five years of road trips and late-night chai.', photo: U('1630526720753-aa4e71acf67d') },
        { title: 'Forever', text: 'Now, before the sacred fire, we begin our forever.', photo: U('1587271636175-90d58cdad458') },
      ],
      gallery: [U('1610173827043-9db50e0d8ef9'), U('1621801306185-8c0ccf9c8eb8'), U('1722952934661-dde241aeb591'), U('1505932794465-147d1f1b2c97'), U('1744804298431-57953e4eaba0'), U('1600685890506-593fdf55949b')],
      blessing: 'Your presence and blessings will make our special day complete.',
      closing: 'We can’t wait to celebrate with you!',
    },

    birthday: {
      eventName: 'Birthday Party',
      title: 'Aarav Turns 7!',
      hosts: 'Neha & Rahul Sharma',
      tagline: 'Cake, games, balloons and a very excited seven-year-old.',
      families: [{ label: 'Hosted by', names: 'Neha & Rahul Sharma' }],
      message: 'Join us for an afternoon of games, magic show and lots of cake as Aarav celebrates his 7th birthday!',
      start: '2027-04-10T16:00:00+05:30',
      end: '2027-04-10T19:00:00+05:30',
      timeLabel: '4:00 PM – 7:00 PM',
      venue: { name: 'Funcity Play Arena', area: 'Party Room 2', address: 'Phoenix Marketcity, Whitefield Road, Mahadevapura, Bengaluru 560048', lat: 12.9957, lng: 77.6969 },
      instructions: 'Superhero costumes encouraged!',
      hero: U('1608790672275-309c02d888ff'),
      story: [
        { title: 'Age 1', text: 'Cake in hair, frosting everywhere.', photo: U('1516668557604-c8e814fdb184') },
        { title: 'Age 4', text: 'The dinosaur phase began.', photo: U('1765530950709-67e6af4ce3ad') },
        { title: 'Age 7', text: 'Now: superheroes, Lego and big dreams.', photo: U('1583875762487-5f8f7c718d14') },
      ],
      gallery: [U('1530103862676-de8c9debad1d'), U('1513151233558-d860c5398176'), U('1578922864601-79dcc7cbcea9'), U('1765530950709-67e6af4ce3ad'), U('1583875762487-5f8f7c718d14'), U('1608790672275-309c02d888ff')],
      blessing: 'Your wishes make every birthday magical.',
      closing: 'See you at the party!',
    },

    babyshower: {
      eventName: 'Baby Shower · Godh Bharai',
      title: 'Oh Baby!',
      hosts: 'Sneha & Arjun',
      tagline: 'Something beautiful is on the way.',
      families: [{ label: 'Hosted by', names: 'The Kulkarni & Desai families' }],
      message: 'Please join us to shower Sneha with love, blessings and bangles as we await our little one.',
      start: '2027-02-28T11:00:00+05:30',
      end: '2027-02-28T14:00:00+05:30',
      timeLabel: 'Godh Bharai at 11:00 AM · Lunch follows',
      venue: { name: 'JW Marriott Pune', area: 'Salon A', address: 'Senapati Bapat Road, Pune, Maharashtra 411053', lat: 18.5326, lng: 73.8297 },
      instructions: 'Pastel attire, please!',
      hero: U('1782478971860-869c2a0b8c7d'),
      story: [
        { title: 'The news', text: 'Two pink lines and two very happy screams.', photo: U('1528218635780-5952720c9729') },
        { title: 'Growing', text: 'Kicks, cravings and countless names.', photo: U('1532706302136-347336b002ec') },
        { title: 'Almost here', text: 'Tiny shoes ready, hearts even more ready.', photo: U('1555961064-4bc7ec634bbc') },
      ],
      gallery: [U('1782786399834-71935f1175cb'), U('1688053579473-51af77337561'), U('1767070805821-60c701885151'), U('1768776183122-95c7d3adbf3e'), U('1543346242-2b8e41fb91ca'), U('1622290319146-7b63df48a635')],
      blessing: 'Your love and blessings will make this day even more special.',
      closing: 'We can’t wait to celebrate with you!',
    },

    naming: {
      eventName: 'Naming Ceremony · Namakaranam',
      title: 'Our Little Star',
      hosts: 'Meghana & Rohit',
      tagline: 'A new little star has arrived.',
      families: [
        { label: 'Grandparents', names: 'Smt. Geetha & Sri. Shankar, Smt. Rekha & Sri. Prasad' },
        { label: 'Parents', names: 'Meghana & Rohit' },
      ],
      message: 'With joy in our hearts, we invite you to the naming ceremony of our baby boy. Your blessings will make the day complete.',
      start: '2027-01-17T10:30:00+05:30',
      end: '2027-01-17T13:30:00+05:30',
      timeLabel: 'Muhurtham 10:30 AM – 11:15 AM',
      venue: { name: 'Sri Krishna Kalyana Mantapa', area: 'Main Hall', address: 'Jayanagar 4th Block, Bengaluru, Karnataka 560011', lat: 12.9279, lng: 77.5832 },
      instructions: 'Lunch will be served after the ceremony.',
      hero: U('1773243086679-20c427d28092'),
      story: [
        { title: 'Arrival', text: 'He arrived at dawn, right on time for nothing else ever again.', photo: U('1510154221590-ff63e90a136f') },
        { title: 'First days', text: 'Tiny fingers, sleepy yawns and endless cuddles.', photo: U('1470116945706-e6bf5d5a53ca') },
        { title: 'A name', text: 'Now he receives the name he will carry for life.', photo: U('1543342384-1f1350e27861') },
      ],
      gallery: [U('1770059706518-ece8f7264055'), U('1604917621956-10dfa7cce2e7'), U('1533483595632-c5f0e57a1936'), U('1773243086564-a444f7d8a61b'), U('1582486225644-aeacf6aa0b1b'), U('1770831208183-92f98cf3845b')],
      blessing: 'Your blessings will make our little one’s day even more special.',
      closing: 'Join us to celebrate our little bundle of joy!',
    },
  },
};
