// =========================================
// GLOBAL SITE MENU
// =========================================

const menuToggle =
    document.getElementById("menu-toggle");

const siteMenu =
    document.getElementById("site-menu");

if (menuToggle && siteMenu) {

    // OPEN / CLOSE WITH HAMBURGER

    menuToggle.addEventListener(
        "click",
        function (event) {

            event.stopPropagation();

            const isOpen =
                menuToggle.getAttribute(
                    "aria-expanded"
                ) === "true";

            siteMenu.hidden = isOpen;

            menuToggle.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Open navigation"
                    : "Close navigation"
            );

        }
    );


    // CLOSE WHEN CLICKING OUTSIDE

    document.addEventListener(
        "click",
        function (event) {

            if (
                !siteMenu.hidden &&
                !siteMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                siteMenu.hidden = true;

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

            }

        }
    );


    // CLOSE AFTER CLICKING A MENU LINK

    siteMenu
        .querySelectorAll("a")
        .forEach(function (link) {

            link.addEventListener(
                "click",
                function () {

                    siteMenu.hidden = true;

                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                    menuToggle.setAttribute(
                        "aria-label",
                        "Open navigation"
                    );

                }
            );

        });

}



// =========================================
// SEARCH DATA
// =========================================

const quizzes = [

    {
        title: "Zombie Apocalypse Quiz",

        description:
            "Test your knowledge and instincts about surviving a zombie apocalypse.",

        categories:
            "zombie apocalypse zombies undead zombie outbreak infection virus pandemic survival survival skills emergency disaster preparedness post-apocalyptic apocalypse food water shelter weapons zombies attack",

        url:
            "https://apocalypsequizzes.com/zombie-quiz/"
    },


    {
        title: "Ultimate Zombie Apocalypse Survival Test",

        description:
            "Put your survival skills, decisions, and preparation to the ultimate zombie apocalypse test.",

        categories:
            "zombie apocalypse survival test zombie survival undead outbreak infection pandemic emergency preparedness disaster survival skills shelter food water weapons first aid escape strategy post-apocalyptic survival",

        url:
            "https://apocalypsequizzes.com/ultimate-zombie-survival-test/"
    },


    {
        title: "How Prepared Are You for the Apocalypse?",

        description:
            "Find out how prepared you are for different apocalypse scenarios.",

        categories:
            "apocalypse preparedness survival preparation emergency disaster survival skills emergency kit food water shelter first aid supplies power blackout communication evacuation disaster planning zombie apocalypse nuclear apocalypse pandemic natural disaster post-apocalyptic",

        url:
            "https://apocalypsequizzes.com/apocalypse-preparedness-quiz/"
    },


    {
        title: "Nuclear Apocalypse Survival Quiz",

        description:
            "Test your knowledge of nuclear survival, fallout, shelter, and post-apocalyptic decisions.",

        categories:
            "nuclear apocalypse nuclear war nuclear bomb nuclear attack radiation fallout nuclear fallout nuclear winter radiation poisoning fallout shelter bunker EMP atomic bomb survival apocalypse disaster preparedness shelter supplies food water emergency nuclear disaster",

        url:
            "https://apocalypsequizzes.com/nuclear-apocalypse-quiz/"
    },


    {
        title: "The Walking Dead Knowledge Quiz",

        description:
            "Test your knowledge of The Walking Dead, its story, characters, and events.",

        categories:
            "The Walking Dead TWD zombie TV show zombies walkers undead apocalypse survival Rick Grimes Daryl Dixon Michonne Negan Carol Maggie Glenn Carl Shane Hershel Merle Alexandria Hilltop Kingdom Commonwealth Saviors Whisperers Governor Woodbury Atlanta prison survivors",

        url:
            "https://apocalypsequizzes.com/walking-dead-knowledge/"
    },


    {
        title: "The 100 Knowledge Quiz",

        description:
            "Test your knowledge of The 100 and its characters, story, and post-apocalyptic world.",

        categories:
            "The 100 TV show The 100 series Clarke Griffin Bellamy Blake Octavia Blake Raven Reyes Murphy Lexa Abby Kane Jaha Ark Arkadia Grounders Mount Weather Skaikru Wonkru Nightblood Praimfaya Sanctum Primes Eligius bunker apocalypse survival nuclear radiation",

        url:
            "https://apocalypsequizzes.com/the-100-knowledge/"
    },


    {
        title: "Silo Quiz",

        description:
            "Test your knowledge of Silo, its characters, secrets, factions, and major events across the series.",

        categories:
            "Silo TV show Silo series Juliette Nichols Bernard Sims Holston Allison George Lukas Walker Solo Martha underground bunker silo vault post-apocalyptic apocalypse outside cleaning relics IT department sheriff mechanical hard drive uprising survival",

        url:
            "https://apocalypsequizzes.com/silo-quiz/"
    },

    {
        title: "Resident Evil (2002) Quiz",

        description:
            "Test your knowledge of Resident Evil (2002), Alice's awakening, Umbrella Corporation, the Hive, the Red Queen, the T-virus outbreak, Spence Parks, Matt Addison, and the terrifying events inside the underground facility.",

        categories:
            "Resident Evil Resident Evil 2002 Resident Evil 2002 quiz original Resident Evil movie 2002 film Paul W S Anderson Milla Jovovich Alice Umbrella Corporation Hive Red Queen T-virus Spence Parks Matt Addison Lisa Addison Rain Ocampo Kaplan James Shade One J.D. infected Dobermans Licker laser corridor underground train Raccoon City biological outbreak horror movie quiz movie trivia survival horror science fiction sci-fi zombies mutant creature",

        url:
            "https://apocalypsequizzes.com/resident-evil-quiz/"
    },

    {
        title: "Game of Thrones Season 1 Quiz",

        description:
            "Test your knowledge of Game of Thrones Season 1, including Ned Stark, the Stark and Lannister families, Daenerys Targaryen, the Night's Watch, King's Landing, the Wall, and the major events that begin the fight for the Iron Throne.",

        categories:
            "Game of Thrones Game of Thrones Season 1 Game of Thrones Season 1 quiz HBO fantasy series season 1 trivia Ned Stark Eddard Stark Jon Snow Arya Stark Sansa Stark Bran Stark Robb Stark Catelyn Stark Tyrion Lannister Cersei Lannister Jaime Lannister Robert Baratheon Joffrey Baratheon Daenerys Targaryen Viserys Targaryen Khal Drogo Jorah Mormont House Stark House Lannister House Targaryen Night's Watch the Wall Castle Black Winterfell King's Landing Westeros Essos Dothraki Iron Throne direwolves political intrigue fantasy TV show trivia",

        url:
            "https://apocalypsequizzes.com/game-of-thrones/season-1-quiz/"
    },

    {
        title: "Love and Monsters Quiz",

        description:
            "Test your knowledge of the post-apocalyptic world, monsters, and story of Love and Monsters.",

        categories:
            "Love and Monsters movie zombie apocalypse monster apocalypse post-apocalyptic survival Joel Dawson Aimee Clyde Minnow Boy Dog monsters bunker underground colony surface survival journey creatures giant monsters frogs ants worms crabs apocalypse",

        url:
            "https://apocalypsequizzes.com/love-and-monsters-quiz/"
    },


    {
        title: "iZombie Quiz",

        description:
            "Test your knowledge of iZombie, its characters, story, zombies, and TV world.",

        categories:
            "iZombie TV show zombie series Liv Moore Olivia Moore Ravi Chakrabarti Major Lilywhite Blaine DeBeers Clive Babineaux Peyton Seattle zombies brains zombie outbreak infection Max Rager Fillmore Graves medical examiner police detective zombie cure visions",

        url:
            "https://apocalypsequizzes.com/izombie-quiz/"
    },


    {
        title: "The Walking Dead Characters Quiz",

        description:
            "How well do you know the characters of The Walking Dead?",

        categories:
            "The Walking Dead characters TWD characters Rick Grimes Daryl Dixon Michonne Negan Carol Peletier Maggie Rhee Glenn Rhee Carl Grimes Judith Shane Hershel Governor Merle Abraham Eugene Rosita Sasha Tara Ezekiel Alpha Beta Lydia Dwight Morgan Walking Dead survivors zombies walkers",

        url:
            "https://apocalypsequizzes.com/the-walking-dead-characters-quiz/"
    },

    
{
    title: "The Boys Season 1 Quiz",

    description:
        "Test your knowledge of The Boys Season 1, including Homelander, Billy Butcher, Hughie Campbell, Starlight, the Seven, Compound V, Vought International, and the shocking conspiracies behind its corrupt superheroes.",

    categories:
        "The Boys Season 1 Quiz The Boys quiz The Boys trivia The Boys season 1 trivia Homelander Billy Butcher Hughie Campbell Annie January Starlight the Seven Vought International Compound V Queen Maeve A-Train the Deep Translucent Black Noir Frenchie Mother's Milk Becca Ryan superhero quiz superhero trivia superhero TV series TV show quiz superhero satire dark comedy action drama TV series knowledge quiz character trivia Vought conspiracy superhero experiments Flight 37 disaster",

    url:
        "https://apocalypsequizzes.com/the-boys/season-1-quiz/"
},

    {
    title: "Apocalypse Z: The Beginning of the End Quiz",

    description:
        "Test your knowledge of Apocalypse Z: The Beginning of the End, Manel, the TSJ virus, Julia, Belén, the infected, the zombie outbreak, dangerous survivors, and Manel's desperate journey to find safety.",

    categories:
        "Apocalypse Z Apocalypse Z The Beginning of the End Apocalypse Z quiz The Beginning of the End quiz Manel Manel Loureiro Julia Belén Lucía Gabriela Viktor Pritchenko Ushakov Sister Cecilia TSJ virus zombie virus infected zombies zombie outbreak zombie apocalypse Spanish zombie movie Spanish horror movie Galicia Spain Arousa Estuary Carles Torrens 2024 movie zombie survival post apocalyptic world survival horror horror movie action thriller film trivia movie quiz zombie movie quiz",

    url:
        "https://apocalypsequizzes.com/apocalypse-z/the-beginning-of-the-end-quiz/"
},


{
    title: "Peninsula (2020) Quiz",

    description:
        "Test your knowledge of Peninsula, the Train to Busan sequel, Jung-seok, Min-jung, Chul-min, Joon-yi, Yu-jin, Unit 631, the money truck mission, and the zombie-infested Korean Peninsula.",

    categories:
        "Peninsula Peninsula 2020 Peninsula movie Peninsula quiz Peninsula movie quiz Train to Busan Peninsula Train to Busan sequel Train to Busan universe Korean zombie movie Korean horror movie Korean action movie Jung-seok Min-jung Chul-min Joon-yi Yu-jin Elder Kim Captain Seo Sergeant Hwang Unit 631 zombie unit zombie arena money truck cash recovery mission evacuation ship South Korea Korean Peninsula zombie outbreak zombie apocalypse infected zombies zombie survival post apocalyptic Korea Yeon Sang-ho 2020 film action horror thriller movie trivia zombie movie quiz film quiz",

    url:
        "https://apocalypsequizzes.com/train-to-busan-peninsula-quiz/"
},

{
    title: "Could You Survive The Walking Dead?",

    description:
        "Test your survival instincts in The Walking Dead universe. Face questions about walker behavior, dangerous herds, variant walkers, hostile groups, survivor communities, supply runs, safe bases, food, water, and surviving a zombie apocalypse.",

    categories:
        "The Walking Dead The Walking Dead quiz Could You Survive The Walking Dead Walking Dead survival quiz zombie survival quiz zombie apocalypse survival test survival instincts survival skills walker walkers walker behavior variant walkers zombie variants zombie herds horde Whisperers Saviors Terminus Alexandria Commonwealth Woodbury Wolves Claimers Rick Grimes Daryl Dixon Michonne Carol Negan zombie outbreak zombie attacks hostile survivors survivor communities post apocalyptic world safe base survival shelter food supply water supply supply runs emergency supplies generators fuel electricity farming scavenging resource management group survival long term survival television series TV show quiz zombie TV series horror survival drama apocalypse quiz",

    url:
        "https://apocalypsequizzes.com/the-walking-dead/zombie-survival-quiz/"
},

        {
        title: "Game of Thrones Personality Quiz",

        description:
            "Discover which Game of Thrones character matches your personality. Answer 50 difficult choices involving loyalty, honor, power, leadership, survival, morality, strategy, and betrayal to find your closest character matches from Westeros.",

        categories:
            "Game of Thrones Game of Thrones Personality Quiz Game of Thrones personality test which Game of Thrones character are you Game of Thrones character quiz character match personality quiz Jon Snow Daenerys Targaryen Tyrion Lannister Cersei Lannister Jaime Lannister Arya Stark Sansa Stark Eddard Stark Ned Stark Robb Stark Catelyn Stark Joffrey Baratheon Tywin Lannister Robert Baratheon Stannis Baratheon Theon Greyjoy Ramsay Bolton Petyr Baelish Littlefinger Varys Bronn Sandor Clegane The Hound Brienne of Tarth Samwell Tarly Tormund Giantsbane Ygritte Davos Seaworth Melisandre Jorah Mormont Oberyn Martell Westeros fictional character personality traits honor loyalty courage compassion ambition leadership intelligence strategy cunning manipulation power morality survival self-preservation fantasy TV series HBO",

        url:
            "https://apocalypsequizzes.com/game-of-thrones/personality-quiz/"
    },

    {
        title: "Plague Outbreak Survival Quiz",

        description:
            "Test your knowledge and survival decisions during a dangerous plague outbreak.",

        categories:
            "plague outbreak survival disease pandemic epidemic infection virus bacteria contagion quarantine outbreak response public health survival disaster preparedness biological outbreak plague pandemic survival skills emergency supplies medicine food water shelter hygiene infection control",

        url:
            "https://apocalypsequizzes.com/plague-survival-quiz/"
    },


    {
        title: "Westworld Quiz",

        description:
            "Test your knowledge of Westworld, its characters, hosts, story, and mysterious world.",

        categories:
            "Westworld TV show Westworld series robots androids hosts artificial intelligence AI Dolores Abernathy Bernard Lowe Maeve Millay William Man in Black Robert Ford Arnold Charlotte Hale Teddy hosts park theme park sentience consciousness Rehoboam technology robots rebellion",

        url:
            "https://apocalypsequizzes.com/westworld-quiz/"
    },

    {
        title: "Alice in Borderland Season 1 Quiz",

        description:
            "Test your knowledge of Alice in Borderland Season 1, its characters, games, story, and mysterious world.",

        categories:
            "Alice in Borderland Alice in Borderland Season 1 TV show series Arisu Ryohei Arisu Usagi Yuzuha Chishiya Shuntaro Chishiya Karube Daikichi Segawa Chota Morita Kuina Hikari Niragi Shibuki Ann Rizuna Aguni Morizono Hatter Mira Kano Last Boss games Borderland visas playing cards Beach survival dystopian survival",

        url:
            "https://apocalypsequizzes.com/alice-in-borderland-s1-trivia/"
    },

    {
        title: "The Last of Us Quiz",

        description:
            "Test your knowledge of The Last of Us, Joel, Ellie, the Fireflies, Jackson, Seattle, the WLF, and the infected.",

        categories:
            "The Last of Us TLOU zombie TV show apocalypse survival Joel Ellie Cordyceps infected Fireflies Jackson Seattle WLF Washington Liberation Front Seraphites Abby Anderson Tommy Dina Tess Bill Frank Marlene Riley David Isaac Jesse Owen FEDRA Clicker Bloater Runner Stalker outbreak pandemic fungus infection",

        url:
            "https://apocalypsequizzes.com/last-of-us-quiz/"
    },

        {
        title: "Game of Thrones Season 2 Quiz",

        description:
            "Test your knowledge of Game of Thrones Season 2, including Robb Stark's war, Tyrion Lannister in King's Landing, Arya at Harrenhal, Jon Snow beyond the Wall, Theon Greyjoy's attack on Winterfell, Daenerys in Qarth, and the Battle of the Blackwater.",

        categories:
            "Game of Thrones Game of Thrones Season 2 Game of Thrones Season 2 quiz HBO fantasy series season 2 trivia Robb Stark Tyrion Lannister Arya Stark Jon Snow Daenerys Targaryen Theon Greyjoy Stannis Baratheon Renly Baratheon Melisandre Davos Seaworth Brienne of Tarth Joffrey Baratheon Cersei Lannister Tywin Lannister House Stark House Lannister House Greyjoy House Baratheon King's Landing Winterfell Harrenhal Qarth Iron Islands the Wall Night's Watch Battle of the Blackwater War of the Five Kings A Clash of Kings Iron Throne Westeros Essos fantasy TV show trivia",

        url:
            "https://apocalypsequizzes.com/game-of-thrones/season-2-quiz/"
    },

    {
        title: "Fallout TV Show Quiz",

        description:
            "Test your knowledge of Fallout, its characters, Vaults, factions, story, and post-apocalyptic world.",

        categories:
            "Fallout TV show Fallout series Lucy MacLean Cooper Howard Ghoul Hank MacLean Maximus Moldaver Vault 33 Vault 32 Vault 31 Vaults Brotherhood of Steel NCR New California Republic Shady Sands Enclave RobCo Mr House Securitron Great War wasteland post-apocalyptic apocalypse survival radiation nuclear war cold fusion",

        url:
            "https://apocalypsequizzes.com/fallout-tv-show-quiz/"
    },


    {
        title: "The Last Ship Quiz",

        description:
            "Test your knowledge of The Last Ship, Tom Chandler, Mike Slattery, the Nathan James, Dr. Rachel Scott, the Red Flu, and major events throughout the series.",

        categories:
            "The Last Ship TV show The Last Ship series Tom Chandler Mike Slattery Nathan James Rachel Scott Red Flu virus pandemic apocalypse survival Navy naval destroyer Eric Dane Adam Baldwin Rhona Mitra Danny Green Kara Foster Tex Nolan Quincy Tophet Sean Ramsey Jeffrey Michener Allison Shaw Takehaya Wolf Taylor Azima Kandie Niels Sørensen Giorgio Vellek Gustavo Barros Halsey Dr Rachel Scott Captain Chandler U.S. Navy Russian Vyerni Immunes vaccine outbreak pandemic post-apocalyptic",

        url:
            "https://apocalypsequizzes.com/the-last-ship-quiz/"
    },


    {
        title: "Z Nation Quiz",

        description:
            "Test your knowledge of Z Nation, its characters, zombies, survivors, and post-apocalyptic story.",

        categories:
            "Z Nation Z Nation TV show zombie zombies apocalypse post-apocalyptic survival undead Murphy Warren Addy Addy Carver Doc 10K Citizen Z Cassandra Mack Garnett Vasquez Lucy Kaya Simon Escorpion George Newmerica New America Z Weed zombie virus outbreak pandemic survivors zombie apocalypse television series",

        url:
            "https://apocalypsequizzes.com/z-nation-quiz/"
    },


    {
        title: "Station Eleven Quiz",

        description:
            "Test your knowledge of Station Eleven, its characters, the Georgia Flu, the Traveling Symphony, and its post-pandemic world.",

        categories:
            "Station Eleven Station Eleven TV show series pandemic plague Georgia Flu virus outbreak pandemic apocalypse post-apocalyptic survival Kirsten Raymonde Jeevan Chaudhary Arthur Leander Miranda Carroll Tyler Leander Prophet Clark Thompson Frank Chaudhary Sarah Traveling Symphony Museum of Civilization Severn City Airport Alex Elizabeth Colton Pingtree David Cody Hamlet King Lear Station Eleven novel",

        url:
            "https://apocalypsequizzes.com/station-eleven-quiz/"
    },


    {
        title: "Jericho Quiz",

        description:
            "Test your knowledge of Jericho, Jake Green, Robert Hawkins, Johnston Green, the nuclear attacks, Ravenwood, Jennings & Rall, and the post-nuclear world.",

        categories:
            "Jericho Jericho TV show Jericho series Jake Green Robert Hawkins Johnston Green Eric Green Stanley Richmond Emily Sullivan Ravenwood Jennings Rall nuclear attacks nuclear bombs nuclear war nuclear apocalypse nuclear explosion post-nuclear America post-apocalyptic apocalypse survival Kansas town sheriff mayor military government conspiracy terrorism nuclear fallout radiation disaster",

        url:
            "https://apocalypsequizzes.com/jericho-quiz/"
    },

    {
    title: "Spartacus Season 1 Quiz",

    description:
        "Test your knowledge of Spartacus: Blood and Sand Season 1, including Spartacus, Crixus, Batiatus, Lucretia, the gladiators of Capua, the House of Batiatus, arena battles, betrayals, rivalries, and the events that shaped the season.",

    categories:
        "Spartacus Season 1 Quiz Spartacus quiz Spartacus trivia Spartacus Blood and Sand Spartacus Blood and Sand season 1 Roman gladiators gladiator quiz gladiator trivia Spartacus history Roman history historical drama TV series TV show quiz Spartacus characters Crixus Batiatus Quintus Batiatus Lucretia Oenomaus Ashur Varro Naevia Ilithyia Sura House of Batiatus Capua gladiator school arena battles Champion of Capua Shadow of Death Beast of Carthage Roman Empire ancient Rome action adventure betrayal rivalry slavery rebellion historical TV series knowledge quiz",

    url:
        "https://apocalypsequizzes.com/spartacus/season-1-quiz/"
},

        {
        title: "Game of Thrones Female Character Quiz",

        description:
            "Discover which Game of Thrones female character matches your personality. Answer 35 difficult choices involving loyalty, honor, ambition, leadership, strategy, survival, relationships, and power to find your closest character matches among 16 women from Westeros.",

        categories:
            "Game of Thrones Game of Thrones Female Character Quiz Game of Thrones Female Personality Quiz female character personality test which Game of Thrones female character are you Game of Thrones character quiz personality quiz Daenerys Targaryen Cersei Lannister Arya Stark Sansa Stark Catelyn Stark Brienne of Tarth Ygritte Melisandre Margaery Tyrell Yara Greyjoy Olenna Tyrell Ellaria Sand Missandei Meera Reed Gilly Lyanna Mormont Westeros House Stark House Lannister House Targaryen female characters fictional character match honor courage loyalty compassion morality pragmatism ruthlessness ambition leadership independence intelligence strategy manipulation charisma determination self-preservation adaptability protectiveness power survival relationships fantasy TV series HBO",

        url:
            "https://apocalypsequizzes.com/game-of-thrones/female-personality-quiz/"
    },

    {
        title: "Snowpiercer Quiz",

        description:
            "Test your knowledge of Snowpiercer, Layton, Melanie Cavill, Mr. Wilford, Snowpiercer, Big Alice, the Freeze, New Eden, and major events throughout the series.",

        categories:
            "Snowpiercer Snowpiercer TV show Snowpiercer series Layton Andre Layton Melanie Cavill Mr Wilford Wilford Alexandra Cavill Big Alice Snowpiercer train Tailies Tail Breachmen Freeze CW-7 climate change apocalypse post-apocalyptic survival New Eden Pirate Train Night Car Ag-Sec Kronole Miles Pike Ruth Zarah Liana Asha Javi Milius Gemini Silo Djibouti revolution survivors train cars Wilford Industries Train Traincar snow freez",

        url:
            "https://apocalypsequizzes.com/snowpiercer-quiz/"
    },


    {
        title: "Fear the Walking Dead Quiz",

        description:
            "Think you know the survivors, communities, factions, locations and major events of Fear the Walking Dead? Test your knowledge and see how much of the series you really remember.",

        categories:
            "Fear the Walking Dead FTWD zombie TV show zombies walkers apocalypse survival Madison Clark Travis Manawa Alicia Clark Nick Clark Strand Morgan Jones June Dorie Dwight Sherry Daniel Salazar Luciana Galvez Victor Strand Virginia Teddy PADRE ranch dam stadium hotel communities factions locations survivors",

        url:
            "https://apocalypsequizzes.com/fear-the-walking-dead-quiz/"
    },


    {
        title: "Alice in Borderland Season 2 Quiz",

        description:
            "Test your knowledge of Alice in Borderland Season 2, including the Face Card games, characters, major events, and the King of Spades.",

        categories:
            "Alice in Borderland Alice in Borderland Season 2 TV show series Arisu Ryohei Arisu Usagi Yuzuha Usagi Chishiya Shuntaro Chishiya Kuina Hikari Niragi Aguni Morita Ann Rizuna Heiya Akane Heiya Banda Yaba Mira Kano Queen of Hearts King of Spades King of Clubs King of Diamonds King of Hearts Jack of Hearts Jack of Spades Jack of Clubs Jack of Diamonds Queen of Spades Queen of Clubs games Face Cards Borderland Beach visas playing cards survival dystopian survival",

        url:
            "https://apocalypsequizzes.com/alice-in-borderland-s2-trivia/"
    },

    {
    title: "Apocalypse Z: New World Quiz",

    description:
        "Test your knowledge of Apocalypse Z: New World, Roberto, Marina, Tae, Core, Operation Ithaca, the Canary Islands, mainland Spain, the military expedition, and the dangerous infected hordes.",

    categories:
        "Apocalypse Z Apocalypse Z New World Apocalypse Z New World quiz New World movie quiz Roberto Marina Tae Core Pritchenko Major Joaquín De Luna González Escalona Lucía Operation Ithaca Canary Islands mainland Spain Madrid Cuatro Vientos Las Palmas bullring zombie apocalypse zombie outbreak infected zombies zombie hordes military expedition zombie survival post apocalyptic Spain Spanish zombie movie zombie action movie zombie thriller movie sequel apocalypse movie film trivia movie quiz zombie movie quiz",

    url:
        "https://apocalypsequizzes.com/apocalypse-z/new-world-quiz/"
},

{
    title: "The Hunger Games: Sunrise on the Reaping Quiz",

    description:
        "Test your knowledge of The Hunger Games: Sunrise on the Reaping, young Haymitch Abernathy, Lenore Dove Baird, Maysilee Donner, the Second Quarter Quell, District 12, the 50th Hunger Games, and the deadly arena.",

    categories:
        "The Hunger Games The Hunger Games Sunrise on the Reaping Sunrise on the Reaping quiz Hunger Games quiz Hunger Games movie quiz Haymitch Abernathy young Haymitch Lenore Dove Baird Maysilee Donner Ampert Latier Louella McCoy Lou Lou Plutarch Heavensbee Katniss Everdeen Panem District 12 Capitol Second Quarter Quell 50th Hunger Games 50th anniversary Hunger Games tributes tribute selection reaping deadly arena Quarter Quell arena alliances sabotage plot Snow dystopian world dystopian movie science fiction movie survival movie Suzanne Collins Hunger Games franchise film trivia movie quiz",

    url:
        "https://apocalypsequizzes.com/the-hunger-games/sunrise-on-the-reaping/"
},

    {
        title: "Alice in Borderland Season 3 Quiz",

        description:
            "Test your knowledge of Alice in Borderland Season 3, including the Joker's tournament, characters, deadly games, and major events.",

        categories:
            "Alice in Borderland Alice in Borderland Season 3 TV show series Arisu Ryohei Arisu Usagi Yuzuha Usagi Chishiya Shuntaro Chishiya Kuina Hikari Niragi Banda Yaba Mira Kano Joker Joker's tournament Borderland games playing cards face cards survival dystopian survival characters events",

        url:
            "https://apocalypsequizzes.com/alice-in-borderland-s3-trivia/"
    },

    {
    title: "House of the Dragon Season 1 Quiz",

    description:
        "Test your knowledge of House of the Dragon Season 1, including Rhaenyra, Daemon, Viserys, Alicent, the Targaryens, their dragons, royal rivalries, family secrets, and the dangerous struggle for the Iron Throne.",

    categories:
        "House of the Dragon Season 1 Quiz House of the Dragon quiz HOTD quiz House of the Dragon trivia season 1 trivia Game of Thrones universe Westeros fantasy quiz fantasy trivia fantasy TV series Targaryen dynasty Targaryens Rhaenyra Targaryen Daemon Targaryen King Viserys I Alicent Hightower Aemond Targaryen Aegon Targaryen Rhaenys Targaryen Corlys Velaryon dragons dragon riders Syrax Caraxes Vhagar Meleys Arrax Iron Throne Dance of the Dragons succession crisis Driftmark royal family political intrigue fantasy drama television series character trivia TV show knowledge quiz",

    url:
        "https://apocalypsequizzes.com/house-of-the-dragon/season-1-quiz/"
},

    {
    title: "The End of Oak Street (2026) Quiz",

    description:
        "Test your knowledge of The End of Oak Street (2026), the Platt family, Denise, Greg, Audrey, Brian, Jeannette Christiansen, Starbuck, Flowervale, Michigan, prehistoric creatures, mysterious wormholes, and the strange events that transport a suburban neighborhood out of 1982.",

    categories:
        "The End of Oak Street The End of Oak Street 2026 The End of Oak Street quiz End of Oak Street movie quiz Oak Street movie quiz sci fi apocalypse movie movie trivia Denise Platt Greg Platt Audrey Platt Brian Platt Jeannette Christiansen Starbuck Mel Jacobs Mrs Valcourt Platt family Flowervale Flowervale Michigan 1982 prehistoric creatures prehistoric world dinosaurs ancient creatures wormhole wormholes time travel time displacement neighborhood transported through time suburban neighborhood science fiction movie sci fi movie adventure movie thriller movie prehistoric adventure movie apocalypse movie movie quiz film trivia movie questions",

    url:
        "https://apocalypsequizzes.com/the-end-of-oak-street-quiz/"
},
    
        {
        title: "Game of Thrones Season 8 Quiz",

        description:
            "Test your knowledge of Game of Thrones Season 8, including the Battle of Winterfell, the Night King, Arya Stark, Daenerys Targaryen, Rhaegal, the Golden Company, the destruction of King's Landing, and the fate of the Iron Throne.",

        categories:
            "Game of Thrones Game of Thrones Season 8 Game of Thrones Season 8 quiz final season HBO fantasy series season 8 trivia Arya Stark Jon Snow Daenerys Targaryen Sansa Stark Bran Stark Jaime Lannister Cersei Lannister Tyrion Lannister Brienne of Tarth Samwell Tarly The Hound Night King White Walkers Army of the Dead Battle of Winterfell Rhaegal Drogon Viserion Golden Company Missandei Grey Worm King's Landing Dragonpit Iron Throne The Bells The Last of the Starks The Long Night Winterfell series finale Westeros fantasy TV show trivia",

        url:
            "https://apocalypsequizzes.com/game-of-thrones/season-8-quiz/"
    },

    {
        title: "Alice in Borderland Games Quiz",

        description:
            "Test your knowledge of the deadly games in Alice in Borderland, including game rules, objectives, playing cards, challenges, and survival strategies.",

        categories:
            "Alice in Borderland Alice in Borderland games games quiz TV show series Borderland deadly games game rules game objectives playing cards cards Hearts Diamonds Clubs Spades Visa visas survival challenges challenges mechanics strategies survival strategy Arisu Ryohei Arisu Usagi Yuzuha Usagi Chishiya Shuntaro Chishiya Kuina Hikari Niragi Aguni Hatter Beach King of Spades King of Clubs King of Diamonds King of Hearts Queen of Spades Queen of Clubs Queen of Diamonds Queen of Hearts Jack of Spades Jack of Clubs Jack of Diamonds Jack of Hearts Joker Face Cards games Season 1 Season 2 Season 3 dystopian survival",

        url:
            "https://apocalypsequizzes.com/alice-in-borderland-games-trivia/"
    },


    {
        title: "World War Z Quiz",

        description:
            "Test your knowledge of World War Z, its characters, zombie outbreak, survival story, and major events.",

        categories:
            "World War Z World War Z movie zombie zombies apocalypse survival Gerry Lane Brad Pitt Karin Lane Segen Rachel Tommy Constance zombie outbreak virus pandemic infection undead Jerusalem Israel Korea South Korea Philadelphia aircraft research facility WHO United Nations zombies swarm outbreak survival post-apocalyptic",

        url:
            "https://apocalypsequizzes.com/world-war-z-quiz/"
    },


    {
        title: "2012 Movie Quiz",

        description:
            "Test your knowledge of 2012, its characters, catastrophic events, arks, locations, and survival story.",

        categories:
            "2012 2012 movie movie quiz apocalypse disaster survival Jackson Curtis Kate Curtis Noah Curtis Lilly Curtis Yuri Karpov Tamara Gordon Adrian Helmsley Charlie Frost Yellowstone supervolcano earthquakes tsunami eruption arks China Tibet Himalayas Los Angeles Washington DC Yellowstone National Park post-apocalyptic survival disaster movie",

        url:
            "https://apocalypsequizzes.com/2012-quiz/"
    },


    {
        title: "Train to Busan Quiz",

        description:
            "Test your knowledge of Train to Busan, its characters, zombie outbreak, survival journey, and major events.",

        categories:
            "Train to Busan Train to Busan movie zombie zombies apocalypse survival Seok-woo Su-an Sang-hwa Seong-kyeong Yong-suk Jin-hee Yong-guk Jin-seok infected outbreak Korea South Korea Seoul Busan KTX train railway station zombie outbreak infection undead passengers survival horror Korean movie post-apocalyptic",

        url:
            "https://apocalypsequizzes.com/train-to-busan-quiz/"
    },


    {
        title: "I Am Legend Quiz",

        description:
            "Test your knowledge of I Am Legend, Robert Neville, Sam, the Darkseekers, the Krippin Virus, and the survival story.",

        categories:
            "I Am Legend I Am Legend movie movie quiz Robert Neville Sam Darkseekers Krippin Virus Alice Krippin Anna Ethan Will Smith New York Washington Square Park South Street Seaport Times Square Fred virologist military outbreak virus infection infected cure laboratory survival apocalypse post-apocalyptic zombie movie",

        url:
            "https://apocalypsequizzes.com/i-am-legend-quiz/"
    },


    {
        title: "Edge of Tomorrow Quiz",

        description:
            "Test your knowledge of Edge of Tomorrow, Major William Cage, Rita Vrataski, the Mimics, the Omega, and the time-loop battle.",

        categories:
            "Edge of Tomorrow Edge of Tomorrow movie movie quiz Tom Cruise Emily Blunt Major William Cage Rita Vrataski Mimics Omega Alpha Operation Downfall United Defense Force UDF time loop alien invasion science fiction action movie survival apocalypse",

        url:
            "https://apocalypsequizzes.com/edge-of-tomorrow-quiz/"
    },

    { 
        title: "Resident Evil (2026) Quiz", 
        
        description: 
            "Test your knowledge of Resident Evil (2026), Bryan, Umbrella Corporation, Raccoon City, the hospital outbreak, terrifying mutations, and hidden video-game references.", 
        
        categories: 
            "Resident Evil Resident Evil 2026 Resident Evil movie Resident Evil 2026 quiz horror movie quiz Bryan Umbrella Corporation Raccoon City hospital outbreak zombies infected creatures mutations bioweapons survival horror apocalypse video game references science fiction action horror film", 
             
        url: 
            "https://apocalypsequizzes.com/resident-evil/2026/" 
    },

    {
        title: "The Tomorrow War Quiz",

        description:
            "Test your knowledge of The Tomorrow War, Dan Forester, Muri, the White Spikes, the future war, and the fight to save humanity.",

        categories:
            "The Tomorrow War The Tomorrow War movie movie quiz Chris Pratt Dan Forester Muri White Spikes aliens alien invasion future war time travel military survival apocalypse science fiction action movie humanity",

        url:
            "https://apocalypsequizzes.com/tomorrow-war-quiz/"
    },


    {
        title: "A Quiet Place Quiz",

        description:
            "Test your knowledge of A Quiet Place, its characters, creatures, survival rules, and major events.",

        categories:
            "A Quiet Place A Quiet Place movie movie quiz horror survival apocalypse John Krasinski Emily Blunt Lee Abbott Evelyn Abbott Regan Abbott Marcus Abbott Beau Abbott creatures monsters aliens sound hearing silence survival family Abbott family farm creatures invasion",

        url:
            "https://apocalypsequizzes.com/a-quiet-place-quiz/"
    },


    {
        title: "A Quiet Place Part II Quiz",

        description:
            "Test your knowledge of A Quiet Place Part II, its characters, creatures, survival story, and major events.",

        categories:
            "A Quiet Place Part II A Quiet Place Part 2 movie movie quiz horror survival apocalypse Emily Blunt Regan Abbott Marcus Abbott Evelyn Abbott Emmett Cillian Murphy Millicent Simmonds Noah Jupe Djimon Hounsou creatures monsters aliens sound hearing silence island survivors train marina radio survival family",

        url:
            "https://apocalypsequizzes.com/a-quiet-place-part-II-quiz/"
    },


        {
        title: "War of the Worlds Quiz",

        description:
            "Test your knowledge of War of the Worlds, Ray Ferrier, Rachel, Robbie, the Tripods, the alien invasion, and the fight for survival.",

        categories:
            "War of the Worlds War of the Worlds movie movie quiz Steven Spielberg Tom Cruise Ray Ferrier Rachel Ferrier Robbie Ferrier Dakota Fanning Tripods aliens alien invasion extraterrestrial invasion Boston New York New Jersey ferry red weed blood human tissue survival apocalypse science fiction",

        url:
            "https://apocalypsequizzes.com/war-of-the-worlds-quiz/"
    },


    {
        title: "Mad Max: Fury Road Quiz",

        description:
            "Test your knowledge of Mad Max: Fury Road, Max, Furiosa, Immortan Joe, the War Rig, the Citadel, and the fight for survival in the Wasteland.",

        categories:
            "Mad Max Fury Road Mad Max Fury Road movie movie quiz Mad Max Max Rockatansky Furiosa Imperator Furiosa Immortan Joe War Rig Citadel Wasteland Five Wives Nux Capable Toast Cheedo Dag Angharad Splendid Rictus Erectus Corpus Colossus People Eater Bullet Farmer War Boys Vuvalini Green Place Gastown Bullet Farm Doof Warrior survival apocalypse post-apocalyptic action movie",

        url:
            "https://apocalypsequizzes.com/mad-max-fury-road-quiz/"
    },


    {
        title: "Furiosa: A Mad Max Saga Quiz",

        description:
            "Test your knowledge of Furiosa: A Mad Max Saga, Furiosa, Dementus, Praetorian Jack, the Citadel, and the major events of the Wasteland.",

        categories:
            "Furiosa Furiosa A Mad Max Saga Furiosa movie movie quiz Mad Max Anya Taylor-Joy Chris Hemsworth Furiosa Imperator Furiosa Dementus Praetorian Jack Immortan Joe Citadel Biker Horde Dr Dementus History Man Mary Jabassa Valkyrie Octoboss Gastown Bullet Farm Green Place Wasteland Forty Day Wasteland War War Rig War Boys survival apocalypse post-apocalyptic action movie",

        url:
            "https://apocalypsequizzes.com/furiosa-a-mad-max-saga-quiz/"
    },


    {
        title: "The Maze Runner Quiz",

        description:
            "Test your knowledge of The Maze Runner, Thomas, the Glade, the Maze, the Grievers, Teresa, WCKD, and the fight to escape.",

        categories:
            "The Maze Runner The Maze Runner movie movie quiz Thomas Thomas Glader Glade Alby Newt Gally Minho Teresa Chuck Jeff Winston Frypan Ben Grievers Maze Runners Changing Pit WCKD World Catastrophe Killzone Department Flare virus Griever sting serum Maze sections Box Gladers experiment escape survival dystopian post-apocalyptic science fiction",

        url:
            "https://apocalypsequizzes.com/the-maze-runner-quiz/"
    },


    {
        title: "The Maze Runner: The Scorch Trials Quiz",

        description:
            "Test your knowledge of The Scorch Trials, Thomas, Teresa, the Scorch, WCKD, the Cranks, the Right Arm, and the fight for survival.",

        categories:
            "The Maze Runner The Scorch Trials Scorch Trials movie movie quiz Thomas Teresa Newt Minho Brenda Jorge Aris Winston Frypan WCKD Wicked World Catastrophe Killzone Department Scorch Cranks infected Flare virus Right Arm resistance survivors Janson Rat Man Ava Paige Marcus safe haven desert abandoned city tunnels mountains zombie infected post-apocalyptic dystopian survival",

        url:
            "https://apocalypsequizzes.com/maze-runner-the-scorch-trials-quiz/"
    },


    {
        title: "The Maze Runner: The Death Cure Quiz",

        description:
            "Test your knowledge of The Death Cure, Thomas, Newt, Teresa, WCKD, the Last City, the Right Arm, and the fight to save humanity.",

        categories:
            "The Maze Runner The Death Cure Death Cure movie movie quiz Thomas Newt Teresa Minho Brenda Jorge Gally WCKD Wicked World Catastrophe Killzone Department Janson Ava Paige Rat Man Right Arm Last City Dylan Frypan Lawrence virus Flare cure immune Cranks rescue train Berg Citadel Teresa betrayal sacrifice survival dystopian post-apocalyptic",

        url:
            "https://apocalypsequizzes.com/maze-runner-the-death-cure-quiz/"
    },


        {
        title: "The Hunger Games Quiz",

        description:
            "Test your knowledge of The Hunger Games, Katniss, Peeta, Gale, District 12, the Capitol, and the 74th Hunger Games.",

        categories:
            "The Hunger Games Hunger Games movie movie quiz Katniss Everdeen Peeta Mellark Gale Hawthorne Primrose Everdeen Haymitch Abernathy Effie Trinket Cinna Caesar Flickerman Seneca Crane District 12 Capitol Panem 74th Hunger Games tributes Career tributes Cato Clove Thresh Rue Marvel Glimmer Foxface tracker jackers nightlock berries Cornucopia Careers Gamemakers sponsors arena Mockingjay Girl on Fire survival dystopian apocalypse",

        url:
            "https://apocalypsequizzes.com/the-hunger-games-quiz/"
    },


    {
        title: "The Hunger Games: Catching Fire Quiz",

        description:
            "Test your knowledge of The Hunger Games: Catching Fire, Katniss, Peeta, the Quarter Quell, the Capitol, and the major events of the movie.",

        categories:
            "The Hunger Games Catching Fire Catching Fire movie movie quiz Katniss Everdeen Peeta Mellark Gale Hawthorne Haymitch Abernathy Effie Trinket Cinna Caesar Flickerman President Snow Finnick Odair Johanna Mason Beetee Wiress Mags Plutarch Heavensbee District 12 Capitol Panem Quarter Quell 75th Hunger Games tributes victors Career tributes arena Cornucopia Jabberjays tracker jackers mockingjay rebellion District 13 force field survival dystopian apocalypse",

        url:
            "https://apocalypsequizzes.com/the-hunger-games-catching-fire-quiz/"
    },


    {
        title: "The Hunger Games: Mockingjay – Part 1 Quiz",

        description:
            "Test your knowledge of The Hunger Games: Mockingjay – Part 1, Katniss, District 13, Peeta, the rebellion, and the major events of the movie.",

        categories:
            "The Hunger Games Mockingjay Part 1 Mockingjay Part 1 movie movie quiz Katniss Everdeen Peeta Mellark Gale Hawthorne Haymitch Abernathy Effie Trinket Plutarch Heavensbee President Snow Coin Alma Coin Boggs Finnick Odair Johanna Mason Beetee Cressida Castor Pollux Messalla District 13 Capitol rebellion resistance rebels propaganda propos Quarter Quell District 12 District 8 District 2 hospital bombing rescue Peeta hijacking tracker jacker Mockingjay survival dystopian apocalypse",

        url:
            "https://apocalypsequizzes.com/the-hunger-games-mockingjay-part-1-quiz/"
    },


    {
        title: "The Hunger Games: Mockingjay – Part 2 Quiz",

        description:
            "Test your knowledge of The Hunger Games: Mockingjay – Part 2, Katniss, the Capitol mission, District 13, Snow, Coin, the rebellion, and the final events.",

        categories:
            "The Hunger Games Mockingjay Part 2 Mockingjay Part 2 movie movie quiz Katniss Everdeen Peeta Mellark Gale Hawthorne President Snow Alma Coin Haymitch Abernathy Effie Trinket Plutarch Heavensbee Finnick Odair Johanna Mason Beetee Boggs Cressida Gale Hawthorne Capitol District 13 rebellion rebels Star Squad pods muttations sewer tunnels Capitol citizens Primrose Everdeen bombing District 12 execution arrow bow Hunger Games Panem survival dystopian apocalypse",

        url:
            "https://apocalypsequizzes.com/the-hunger-games-mockingjay-part-2-quiz/"
    },


        {
        title: "The Cloverfield Paradox Quiz",

        description:
            "Test your knowledge of The Cloverfield Paradox, the Shepard accelerator, Cloverfield Station, its crew, alternate realities, strange events, and the major events of the movie.",

        categories:
            "The Cloverfield Paradox Cloverfield Paradox movie movie quiz Ava Hamilton Ernst Schmidt Monk Acosta Kiel Mundy Volkov Tam Mina Jensen Mark Stambler Michael Hamilton Shepard particle accelerator Cloverfield Station alternate universe parallel universe dimensional anomaly gyroscope Earth energy crisis monsters demons beasts Russia Germany war children power cell reentry capsule Cloverfield monster science fiction horror space station survival apocalypse",

        url:
            "https://apocalypsequizzes.com/the-cloverfield-paradox-quiz/"
    },


    {
        title: "Zombieland Quiz",

        description:
            "Test your knowledge of Zombieland, its characters, rules, zombies, survival story, and major events.",

        categories:
            "Zombieland Zombieland movie movie quiz Columbus Tallahassee Wichita Little Rock Rule 1 Rule 2 Rule 3 Rule 17 Rule 18 Rule 22 Rule 31 Rule 32 zombies zombie apocalypse survival Pacific Playland Bill Murray 406 Winchester Twinkies zombie outbreak undead post-apocalyptic comedy horror",

        url:
            "https://apocalypsequizzes.com/zombieland-quiz/"
    },


    {
        title: "Zombieland: Double Tap Quiz",

        description:
            "Test your knowledge of Zombieland: Double Tap, its characters, rules, zombies, new survivors, and major events.",

        categories:
            "Zombieland Double Tap Zombieland 2 movie movie quiz Columbus Tallahassee Wichita Little Rock Madison Albuquerque Flagstaff Berkeley Nevada Rule 1 Rule 2 Rule 3 Rule 17 Rule 18 Rule 22 Rule 31 Rule 32 zombies zombie apocalypse survival Pacific Playland White House mall zombie outbreak undead post-apocalyptic comedy horror",

        url:
            "https://apocalypsequizzes.com/zombieland-double-tap-quiz/"
    },

    {
        title: "Dawn of the Planet of the Apes Quiz",

        description:
            "Test your knowledge of Dawn of the Planet of the Apes, Caesar, Koba, Malcolm, the ape colony, and the conflict between apes and humans.",

        categories:
            "Dawn of the Planet of the Apes Dawn Planet of the Apes movie movie quiz Planet of the Apes Caesar Koba Malcolm Dreyfus Ellie Alexander Blue Eyes Cornelia Maurice Rocket Luca Ash Grey Simone Carver Foster McCullough ape colony apes chimpanzees gorillas orangutans humans survivors San Francisco Muir Woods dam power plant San Francisco Zoo Golden Gate Bridge ALZ-113 Simian Flu virus outbreak pandemic survival apocalypse post-apocalyptic science fiction",

        url:
            "https://apocalypsequizzes.com/dawn-of-the-planet-of-the-apes-quiz/"
    },

{
    title: "Travelers – Season 1 Quiz",

    description:
        "Test your knowledge of Travelers Season 1, Grant MacLaren, Marcy Warton, Philip Pearson, Carly Shannon, Trevor Holden, the Director, Traveler protocols, consciousness transfers, the antimatter operation, Helios-685, the Quantum Frame, T.E.L.L. system, Grace Day, and the first season's major missions and events.",

    categories:
        "Travelers Travelers Season 1 Travelers Season 1 quiz Travelers season 1 trivia sci fi TV series science fiction television show Netflix series Grant MacLaren Marcy Warton Philip Pearson Carly Shannon Trevor Holden David Mailer Grace Day Director Traveler protocols consciousness transfer time travel future Travelers missions antimatter operation Helios-685 Quantum Frame T.E.L.L. TELL system Traveler teams host bodies historical deaths changing the future artificial intelligence AI science fiction TV trivia TV quiz series quiz",

    url:
        "https://apocalypsequizzes.com/travelers/season-1-quiz/"
},

    {
        title: "War for the Planet of the Apes Quiz",

        description:
            "Test your knowledge of War for the Planet of the Apes, Caesar, the Colonel, Koba's legacy, the apes, and the final conflict.",

        categories:
            "War for the Planet of the Apes War Planet of the Apes movie movie quiz Planet of the Apes Caesar Colonel McCullough Woody Harrelson Maurice Rocket Luca Cornelius Blue Eyes Cornelia Nova Bad Ape Donkey Winter Red Echo Winter ape colony apes chimpanzees gorillas orangutans humans soldiers Alpha Omega Koba San Francisco Redwood forest military prison dam border survival war apocalypse post-apocalyptic science fiction",

        url:
            "https://apocalypsequizzes.com/war-for-the-planet-of-the-apes-quiz/"
    },


    {
        title: "Kingdom of the Planet of the Apes Quiz",

        description:
            "Test your knowledge of Kingdom of the Planet of the Apes, Noa, Mae, Raka, Proximus Caesar, the Eagle Clan, and the ape kingdoms.",

        categories:
            "Kingdom of the Planet of the Apes Kingdom Planet of the Apes movie movie quiz Planet of the Apes Noa Mae Raka Proximus Caesar Sylva Trevathan Soona Anaya Koro Eagle Clan ape clan apes chimpanzees gorillas orangutans humans Caesar legacy Caesar religion Eagle Clan Proximus Kingdom vaults human survivors coastal village dam Forbidden Zone archives technology staff eagles eagle eggs survival apocalypse post-apocalyptic science fiction",

        url:
            "https://apocalypsequizzes.com/kingdom-of-the-planet-of-the-apes-quiz/"
    },


    {
        title: "Daybreak Quiz",

        description:
            "Test your knowledge of Daybreak, Josh, Sam, Angelica, Wesley, Turbo, Ms. Crumble, the tribes, and the post-apocalyptic world.",

        categories:
            "Daybreak Daybreak TV show Daybreak series Netflix Josh Wheeler Sam Dean Angelica Green Wesley Fists Turbo Ms Crumble Principal Burr Eli Cardashyan Mona Lisa Eli Cardashyan Cheermazons Jocks Game Overs STEM Punks Ghoulies tribes survivors Glendale California post-apocalyptic apocalypse zombies nuclear explosion survival teenagers high school apocalypse comedy drama",

        url:
            "https://apocalypsequizzes.com/daybreak-quiz/"
    },


    {
        title: "Oblivion Quiz",

        description:
            "Test your knowledge of Oblivion, its characters, the mysterious post-apocalyptic world, advanced technology, and the secrets behind humanity's survival.",

        categories:
            "Oblivion Oblivion movie Oblivion quiz movie quiz science fiction sci-fi post-apocalyptic apocalypse futuristic world survival humanity technology mysteries action adventure film",

        url:
            "https://apocalypsequizzes.com/oblivion-quiz/"
    },

    {
        title: "Moonfall Quiz",

        description:
            "Test your knowledge of Moonfall, the mysterious lunar disaster, the Moon's hidden secrets, the threat to Earth, and humanity's fight for survival.",

        categories:
            "Moonfall Moonfall movie Moonfall quiz movie quiz Roland Emmerich Halle Berry Patrick Wilson John Bradley K C Houseman Jo Fowler Brian Harper conspiracy Moon disaster falling Moon lunar anomaly Earth destruction space NASA astronauts aliens artificial intelligence apocalypse survival science fiction sci-fi action adventure film",

        url:
            "https://apocalypsequizzes.com/moonfall-quiz/"
    },

    {
    title: "Travelers – Season 3 Quiz",

    description:
        "Test your knowledge of Travelers Season 3, Grant MacLaren, Marcy Warton, Philip Pearson, Trevor Holden, David Mailer, Ilsa, Traveler 001, the Faction, the Historians, the destruction of the Archives, David's final mission, and Protocol Omega.",

    categories:
        "Travelers Travelers Season 3 Travelers Season 3 quiz Travelers season 3 trivia sci fi TV series science fiction television show Netflix series Grant MacLaren Marcy Warton Philip Pearson Trevor Holden Carly Shannon David Mailer Joanne Yates Grace Day Ilsa Traveler 001 Faction Historians Archives Protocol Omega Aleksander Travelers missions Traveler identity consciousness transfer time travel future Director Travelers finale season 3 episodes TV trivia TV quiz science fiction quiz series quiz",

    url:
        "https://apocalypsequizzes.com/travelers/season-3-quiz/"
},
    
    {
        title: "Elysium Quiz",

        description:
            "Test your knowledge of Elysium, Max Da Costa, the space station, the dystopian Earth, advanced medical technology, and the fight for equality.",

        categories:
            "Elysium Elysium movie Elysium quiz movie quiz Neill Blomkamp Matt Damon Max Da Costa Jodie Foster Jessica Delacourt Sharlto Copley Kruger Alice Braga Frey Diego Luna Spider Elysium space station dystopian Earth futuristic society class inequality medical technology Med-Bays exoskeletons robots Armadyne John Carlyle dystopia survival science fiction sci-fi action thriller film",

        url:
            "https://apocalypsequizzes.com/elysium-quiz/"
    },


    {
        title: "Battleship Quiz",

        description:
            "Test your knowledge of Battleship, Alex Hopper, the RIMPAC exercise, the alien invasion, the U.S. Navy ships, and the battle for Earth.",

        categories:
            "Battleship Battleship movie movie quiz Alex Hopper Stone Hopper Sam Shane Admiral Shane Yugi Nagata Mick Canales Cal Zapata Walter Lynch Nathan Nagata USS John Paul Jones USS Sampson USS Missouri JDS Myoko RIMPAC Pacific Rim Rim of the Pacific Exercise Navy US Navy Japanese Navy NOAA buoys aliens extraterrestrial invasion Planet G Shredders alien ships alien technology Oahu Hawaii Pearl Harbor Honolulu naval battle ocean military survival apocalypse science fiction action movie",

        url:
            "https://apocalypsequizzes.com/battleship-quiz/"
    },

    {
        title: "Dexter: Resurrection Season 1 Quiz",

        description:
            "Test your knowledge of Dexter: Resurrection Season 1, Dexter Morgan's return, Harrison Morgan, New York City, dangerous killers, and the latest chapter in Dexter's story.",

        categories:
            "Dexter Dexter Resurrection Dexter Resurrection Season 1 Dexter Resurrection quiz Dexter season 1 quiz TV show quiz television series crime drama Michael C Hall Dexter Morgan Harrison Morgan Jack Alcott David Zayas Angel Batista James Remar Harry Morgan New York City serial killer forensic blood spatter analyst Dark Passenger Trinity Killer crime thriller murder investigation characters episodes plot Showtime Paramount Plus",

        url:
            "https://apocalypsequizzes.com/dexter/resurrection-season-1-quiz/"
    },


    {
        title: "FROM Season 1 Quiz",

        description:
            "Test your knowledge of FROM Season 1, the mysterious town that traps its visitors, the Matthews family, Boyd Stevens, terrifying creatures, and the secrets of survival.",

        categories:
            "FROM FROM TV series FROM Season 1 FROM season 1 quiz FROM quiz TV show quiz horror series mystery thriller Harold Perrineau Boyd Stevens Catalina Sandino Moreno Tabitha Matthews Eion Bailey Jim Matthews David Alpay Jade Elizabeth Saunders Donna Scott McCord Colony House town residents monsters creatures forest talismans RV Matthews family night creatures mysterious town trapped travelers survival horror supernatural mystery episodes characters MGM Plus",

        url:
            "https://apocalypsequizzes.com/from/season-1-quiz/"
    },


    {
        title: "FROM Season 4 Quiz",

        description:
            "Test your knowledge of FROM Season 4, the town's growing mysteries, its trapped residents, terrifying creatures, hidden clues, and the struggle to find a way home.",

        categories:
            "FROM FROM TV series FROM Season 4 FROM season 4 quiz FROM quiz TV show quiz horror mystery thriller Boyd Stevens Tabitha Matthews Jim Matthews Jade Donna Victor Ethan Matthews Julie Matthews Randall Sara Ellis Kenny Kristi Fatima Colony House town monsters creatures talismans mysterious symbols forest supernatural secrets survival horror episodes characters MGM Plus",

        url:
            "https://apocalypsequizzes.com/from/season-4-quiz/"
    },


    {
        title: "Game of Thrones Season 4 Quiz",

        description:
            "Test your knowledge of Game of Thrones Season 4, the Purple Wedding, Tyrion's trial, Arya and the Hound, the battle at the Wall, and the power struggles across Westeros.",

        categories:
            "Game of Thrones Game of Thrones Season 4 Game of Thrones season 4 quiz GOT quiz fantasy TV show George R R Martin Westeros Essos King's Landing Tyrion Lannister Cersei Lannister Jaime Lannister Joffrey Baratheon Margaery Tyrell Olenna Tyrell Oberyn Martell Ellaria Sand Arya Stark Sandor Clegane the Hound Sansa Stark Jon Snow Daenerys Targaryen Stannis Baratheon Night's Watch Wildlings Castle Black Purple Wedding Red Viper Mountain trial by combat Battle of Castle Black White Walkers dragons Lannisters Starks Tyrells Martells episodes characters fantasy drama",

        url:
            "https://apocalypsequizzes.com/game-of-thrones/season-4-quiz/"
    },


    {
        title: "Game of Thrones Male Personality Quiz",

        description:
            "Which Game of Thrones man matches your personality? Answer fun questions inspired by Westeros, its rival houses, legendary warriors, clever schemers, and unforgettable characters.",

        categories:
            "Game of Thrones Game of Thrones personality quiz Game of Thrones male personality quiz GOT personality quiz character personality quiz Westeros fantasy personality quiz Jon Snow Tyrion Lannister Jaime Lannister Ned Stark Robb Stark Bran Stark Sandor Clegane the Hound Oberyn Martell Khal Drogo Daario Naharis Jorah Mormont Samwell Tarly Bronn Petyr Baelish Littlefinger Varys Stannis Baratheon Tormund Giantsbane fantasy characters TV series character match personality test",

        url:
            "https://apocalypsequizzes.com/game-of-thrones/male-personality-quiz/"
    },


    {
        title: "The Witcher Season 1 Quiz",

        description:
            "Test your knowledge of The Witcher Season 1, Geralt of Rivia, Princess Ciri, Yennefer of Vengerberg, monster hunting, magic, and the tangled destinies of the Continent.",

        categories:
            "The Witcher The Witcher Season 1 The Witcher season 1 quiz Witcher quiz Netflix series fantasy TV show Henry Cavill Geralt of Rivia Freya Allan Ciri Anya Chalotra Yennefer of Vengerberg Jaskier Joey Batey Renfri Stregobor Tissaia de Vries Vilgefortz Calanthe Cintra Nilfgaard Continent Law of Surprise witchers monsters magic sorcerers mages elves Blaviken Battle of Sodden Timeline episodes characters fantasy adventure sword and sorcery",

        url:
            "https://apocalypsequizzes.com/the-witcher/season-1-quiz/"
    },


    {
        title: "AI and Robot Apocalypse Survival Quiz",

        description:
            "Could you survive an AI and robot uprising? Test your survival instincts as intelligent machines take control, systems collapse, and humanity fights to stay alive.",

        categories:
            "AI and Robot Apocalypse Survival Quiz AI apocalypse robot apocalypse survival quiz artificial intelligence robots machine uprising rogue AI killer robots autonomous machines technology collapse humanity survival post-apocalyptic quiz apocalypse quiz survival test survival skills decision making morality ethics resource management shelter supplies teamwork resistance drones androids automation machine intelligence doomsday end of the world futuristic survival science fiction sci-fi",

        url:
            "https://apocalypsequizzes.com/ai-and-robot-apocalypse-survival-quiz/"
    },


    {
        title: "Alien Invasion Survival Quiz",

        description:
            "Earth is under attack. Test your survival instincts as aliens invade, cities fall, resources disappear, and every decision could determine whether you survive.",

        categories:
            "Alien Invasion Survival Quiz alien invasion quiz alien apocalypse survival quiz extraterrestrial invasion aliens UFOs extraterrestrials first contact alien attack invasion of Earth apocalypse quiz survival test survival instincts decision making morality ethics resource management emergency shelter food water weapons evacuation teamwork military resistance humanity end of the world post-apocalyptic survival science fiction sci-fi hostile aliens alien technology doomsday disaster preparedness",

        url:
            "https://apocalypsequizzes.com/alien-invasion-survival-quiz/"
    },

    {
    title: "Travelers – Season 2 Quiz",

    description:
        "Test your knowledge of Travelers Season 2, Grant MacLaren and his team, Marcy Warton, Philip Pearson, Carly Shannon, Trevor Holden, the Director, the Faction, Vincent Ingram, Grace Day, the Quantum Frame, Traveler protocols, the Fraser meteorite, and the major events of the second season.",

    categories:
        "Travelers Travelers Season 2 Travelers Season 2 quiz Travelers season 2 trivia sci fi TV series science fiction television show Netflix series Grant MacLaren Marcy Warton Philip Pearson Carly Shannon Trevor Holden David Mailer Kat MacLaren Vincent Ingram Grace Day Director Faction Quantum Frame Fraser meteorite engineered virus antimatter consciousness transfer Traveler protocols Travelers missions time travel future Grand Plan kidnappings Travelers season 2 finale TV trivia TV quiz science fiction quiz series quiz",

    url:
        "https://apocalypsequizzes.com/travelers/season-2-quiz/"
},

    {
        title: "Nuclear Winter Survival Quiz",

        description:
            "Survive the aftermath of nuclear devastation in a frozen wasteland. Test your decisions about shelter, extreme cold, scarce food, radiation risks, and protecting your group.",

        categories:
            "Nuclear Winter Survival Quiz nuclear winter quiz nuclear apocalypse survival nuclear war nuclear fallout radiation radioactive fallout nuclear winter freezing temperatures extreme cold blizzards snow frozen wasteland survival quiz apocalypse quiz post-apocalyptic world shelter insulation warmth food water supplies emergency preparedness survival instincts morality difficult decisions group survival contamination radiation protection resource management fallout shelter disaster survival doomsday science fiction",

        url:
            "https://apocalypsequizzes.com/nuclear-winter-survival-quiz/"
    },


    {
        title: "Extreme Cold Survival Quiz",

        description:
            "Can you survive brutal freezing temperatures? Test your survival instincts as you face blizzards, hypothermia risks, dangerous exposure, limited supplies, and desperate decisions.",

        categories:
            "Extreme Cold Survival Quiz extreme cold quiz cold weather survival winter survival survival quiz freezing temperatures hypothermia frostbite wind chill blizzards snowstorms winter storms ice exposure cold injuries shelter insulation fire warmth clothing layering emergency blankets food water supplies wilderness survival emergency preparedness survival skills survival instincts decision making morality group survival apocalypse quiz harsh weather frozen wilderness disaster survival",

        url:
            "https://apocalypsequizzes.com/extreme-cold-survival-quiz/"
    }

];

// =========================================
// SEARCH ELEMENTS
// =========================================

const searchInput =
    document.getElementById(
        "quiz-search-input"
    );

const searchForm =
    document.getElementById(
        "quiz-search"
    );

const searchGrid =
    document.getElementById(
        "search-grid"
    );

const resultsHeader =
    document.getElementById(
        "search-results-header"
    );

const noResults =
    document.getElementById(
        "no-results"
    );



// =========================================
// PAGINATION SETTINGS
// =========================================

const RESULTS_PER_PAGE = 20;



// =========================================
// GET URL PARAMETERS
// =========================================

const urlParams =
    new URLSearchParams(
        window.location.search
    );



function getSearchQuery() {

    return (
        urlParams.get("q") || ""
    )
        .toLowerCase()
        .trim();

}



function getCurrentPage() {

    const page =
        parseInt(
            urlParams.get("page"),
            10
        );

    if (
        isNaN(page) ||
        page < 1
    ) {

        return 1;

    }

    return page;

}



// =========================================
// CREATE SEARCH URL
// =========================================

function createSearchURL(
    query,
    page
) {

    const params =
        new URLSearchParams();


    if (query !== "") {

        params.set(
            "q",
            query
        );

    }


    if (page > 1) {

        params.set(
            "page",
            page
        );

    }


    const queryString =
        params.toString();


    return queryString
        ? "/search/?" + queryString
        : "/search/";

}



// =========================================
// DISPLAY PAGINATION
// =========================================

function displayPagination(
    totalResults,
    currentPage,
    query
) {

    const totalPages =
        Math.ceil(
            totalResults /
            RESULTS_PER_PAGE
        );


    // REMOVE OLD PAGINATION

    const oldPagination =
        document.querySelector(
            ".search-pagination-wrapper"
        );

    if (oldPagination) {

        oldPagination.remove();

    }


    // NO PAGINATION NEEDED

    if (totalPages <= 1) {

        return;

    }


    const wrapper =
        document.createElement("div");

    wrapper.className =
        "pagination-wrapper search-pagination-wrapper";


    const pagination =
        document.createElement("div");

    pagination.className =
        "pagination";


    // FIRST PAGE

    if (currentPage === 1) {

        const first =
            document.createElement("span");

        first.className =
            "pagination-btn disabled";

        first.textContent =
            "First Page";

        pagination.appendChild(first);

    } else {

        const first =
            document.createElement("a");

        first.className =
            "pagination-btn";

        first.href =
            createSearchURL(
                query,
                1
            );

        first.textContent =
            "First Page";

        pagination.appendChild(first);

    }


    // BACK

    if (currentPage === 1) {

        const back =
            document.createElement("span");

        back.className =
            "pagination-btn disabled";

        back.textContent =
            "Back";

        pagination.appendChild(back);

    } else {

        const back =
            document.createElement("a");

        back.className =
            "pagination-btn";

        back.href =
            createSearchURL(
                query,
                currentPage - 1
            );

        back.textContent =
            "Back";

        pagination.appendChild(back);

    }


    // PAGE NUMBERS

    for (
        let page = 1;
        page <= totalPages;
        page++
    ) {

        if (page === currentPage) {

            const current =
                document.createElement("span");

            current.className =
                "pagination-btn active";

            current.textContent =
                page;

            pagination.appendChild(
                current
            );

        } else {

            const pageLink =
                document.createElement("a");

            pageLink.className =
                "pagination-btn";

            pageLink.href =
                createSearchURL(
                    query,
                    page
                );

            pageLink.textContent =
                page;

            pagination.appendChild(
                pageLink
            );

        }

    }


    // NEXT

    if (
        currentPage >= totalPages
    ) {

        const next =
            document.createElement("span");

        next.className =
            "pagination-btn disabled";

        next.textContent =
            "Next";

        pagination.appendChild(next);

    } else {

        const next =
            document.createElement("a");

        next.className =
            "pagination-btn";

        next.href =
            createSearchURL(
                query,
                currentPage + 1
            );

        next.textContent =
            "Next";

        pagination.appendChild(next);

    }


    // LAST PAGE

    if (
        currentPage >= totalPages
    ) {

        const last =
            document.createElement("span");

        last.className =
            "pagination-btn disabled";

        last.textContent =
            "Last Page";

        pagination.appendChild(last);

    } else {

        const last =
            document.createElement("a");

        last.className =
            "pagination-btn";

        last.href =
            createSearchURL(
                query,
                totalPages
            );

        last.textContent =
            "Last Page";

        pagination.appendChild(last);

    }


    wrapper.appendChild(
        pagination
    );


    searchGrid.parentNode.appendChild(
        wrapper
    );

}



// =========================================
// DISPLAY QUIZZES
// =========================================

function displayQuizzes(
    results,
    query
) {

    searchGrid.innerHTML = "";


    // NO RESULTS

    if (results.length === 0) {

        noResults.hidden = false;

        resultsHeader.textContent =
            "No quizzes found";

        displayPagination(
            0,
            1,
            query
        );

        return;

    }


    noResults.hidden = true;


    const totalResults =
        results.length;


    const totalPages =
        Math.ceil(
            totalResults /
            RESULTS_PER_PAGE
        );


    let currentPage =
        getCurrentPage();


    // PREVENT INVALID PAGE NUMBERS

    if (
        currentPage > totalPages
    ) {

        currentPage =
            totalPages;

    }


    const startIndex =
        (
            currentPage - 1
        ) *
        RESULTS_PER_PAGE;


    const endIndex =
        startIndex +
        RESULTS_PER_PAGE;


    const pageResults =
        results.slice(
            startIndex,
            endIndex
        );


    // RESULTS HEADER

    resultsHeader.textContent =
        "Showing " +
        (
            startIndex + 1
        ) +
        "–" +
        (
            startIndex +
            pageResults.length
        ) +
        " of " +
        totalResults +
        " quizzes";


    // CREATE CARDS

    pageResults.forEach(
        function (quiz) {

            const card =
                document.createElement("a");

            card.className =
                "search-card";

            card.href =
                quiz.url;


            card.innerHTML = `

                <div class="search-card-content">

                    <h2>
                        ${quiz.title}
                    </h2>

                </div>

            `;


            searchGrid.appendChild(
                card
            );

        }
    );


    // PAGINATION

    displayPagination(
        totalResults,
        currentPage,
        query
    );

}



// =========================================
// PERFORM SEARCH
// =========================================

function performSearch(
    updateURL = true
) {

    const query =
        searchInput.value
            .toLowerCase()
            .trim();


    // UPDATE URL WHEN SEARCHING

    if (updateURL) {

        const newURL =
            createSearchURL(
                query,
                1
            );

        window.history.pushState(
            {},
            "",
            newURL
        );

    }


    // SEARCH ALL QUIZZES

    let results;


    if (query === "") {

        results =
            quizzes;

    } else {

        results =
            quizzes.filter(
                function (quiz) {

                    const searchableText =
                        (
                            quiz.title +
                            " " +
                            quiz.description +
                            " " +
                            quiz.categories
                        ).toLowerCase();


                    return searchableText.includes(
                        query
                    );

                }
            );

    }


    displayQuizzes(
        results,
        query
    );

}



// =========================================
// SEARCH FORM
// =========================================

searchForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        performSearch(true);

    }
);



// =========================================
// LIVE SEARCH
// =========================================

searchInput.addEventListener(
    "input",
    function () {

        performSearch(true);

    }
);



// =========================================
// BROWSER BACK / FORWARD
// =========================================

window.addEventListener(
    "popstate",
    function () {

        const query =
            getSearchQuery();

        searchInput.value =
            query;


        let results;


        if (query === "") {

            results =
                quizzes;

        } else {

            results =
                quizzes.filter(
                    function (quiz) {

                        const searchableText =
                            (
                                quiz.title +
                                " " +
                                quiz.description +
                                " " +
                                quiz.categories
                            ).toLowerCase();


                        return searchableText.includes(
                            query
                        );

                    }
                );

        }


        displayQuizzes(
            results,
            query
        );

    }
);



// =========================================
// INITIAL PAGE LOAD
// =========================================

const initialQuery =
    getSearchQuery();

searchInput.value =
    initialQuery;


let initialResults;


if (initialQuery === "") {

    initialResults =
        quizzes;

} else {

    initialResults =
        quizzes.filter(
            function (quiz) {

                const searchableText =
                    (
                        quiz.title +
                        " " +
                        quiz.description +
                        " " +
                        quiz.categories
                    ).toLowerCase();


                return searchableText.includes(
                    initialQuery
                );

            }
        );

}


displayQuizzes(
    initialResults,
    initialQuery
);
