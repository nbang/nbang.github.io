window.HERCULES_DATA = {
    activeLaborId: "nemean-lion",
    labors: [
        {
            id: "nemean-lion",
            title: "The Nemean Lion",
            location: "Valley of Nemea",
            beast: "Lion with impenetrable golden fur",
            summary: "Outsmart a beast no sword or arrow could pierce by trapping it inside its twin-mouthed cave.",
            mythFact: "Hercules used the lion's own razor claws to skin the golden pelt and wear it as armor.",
            status: "available"
        },
        {
            id: "lernaean-hydra",
            title: "The Lernaean Hydra",
            location: "Swamps of Lerna",
            beast: "Multi-headed swamp serpent",
            summary: "Every time a head was cut off, two grew back, forcing Hercules to team up with his nephew Iolaus and fire.",
            mythFact: "Hercules and Iolaus sealed each neck with flame so no new heads could sprout.",
            status: "upcoming"
        },
        {
            id: "ceryneian-hind",
            title: "The Ceryneian Hind",
            location: "Hills of Arcadia",
            beast: "Golden-horned deer faster than an arrow",
            summary: "Track Artemis's sacred golden deer across Greece for an entire year without harming it.",
            mythFact: "Patience mattered more than muscle on this quest because hurting the deer angered Artemis.",
            status: "upcoming"
        },
        {
            id: "erymanthian-boar",
            title: "The Erymanthian Boar",
            location: "Mount Erymanthus",
            beast: "Giant mountain boar",
            summary: "Drive a raging giant boar up into deep winter snowdrifts so it could be netted alive.",
            mythFact: "Deep snow slowed the boar's charge enough for Hercules to bind it safely.",
            status: "upcoming"
        },
        {
            id: "augean-stables",
            title: "The Augean Stables",
            location: "Kingdom of Elis",
            beast: "Thousands of immortal cattle",
            summary: "Clean thirty years of royal stable mess in a single day by rerouting two whole rivers.",
            mythFact: "Instead of grabbing a shovel, Hercules used clever engineering to wash the yards clean.",
            status: "upcoming"
        },
        {
            id: "stymphalian-birds",
            title: "The Stymphalian Birds",
            location: "Lake Stymphalia",
            beast: "Flock with bronze beaks and sharp feathers",
            summary: "Startle a dangerous flock out of thick marsh trees using bronze clappers forged by Hephaestus.",
            mythFact: "Athena gifted Hercules noisy bronze krotala castanets to flush the birds into the open sky.",
            status: "upcoming"
        },
        {
            id: "cretan-bull",
            title: "The Cretan Bull",
            location: "Island of Crete",
            beast: "Fire-breathing white bull",
            summary: "Sail to Crete and wrestle King Minos's wild bull calmly back onto a ship for Mycenae.",
            mythFact: "Hercules grabbed the bull's curved horns until the giant animal tired out.",
            status: "upcoming"
        },
        {
            id: "mares-of-diomedes",
            title: "The Mares of Diomedes",
            location: "Coast of Thrace",
            beast: "Wild, untamable war horses",
            summary: "Corral four fierce royal horses on a rocky peninsula and dig a trench to guard the herd.",
            mythFact: "Turning the coastal headland into an island bought Hercules time to calm the horses.",
            status: "upcoming"
        },
        {
            id: "belt-of-hippolyta",
            title: "The Belt of Hippolyta",
            location: "Themiscyra by the Black Sea",
            beast: "Queen Hippolyta's golden war belt",
            summary: "Voyage to the land of the Amazons to earn a royal golden belt gifted by Ares.",
            mythFact: "Queen Hippolyta respected Hercules's courage and first agreed to hand over the belt peacefully.",
            status: "upcoming"
        },
        {
            id: "cattle-of-geryon",
            title: "The Cattle of Geryon",
            location: "Western Island of Erytheia",
            beast: "Three-bodied giant and his two-headed hound",
            summary: "Cross the burning desert and borrow the Sun God's golden goblet boat to herd red cattle home.",
            mythFact: "Impressed by Hercules's grit in the desert heat, Helios lent him a golden cup to sail the sea.",
            status: "upcoming"
        },
        {
            id: "apples-of-hesperides",
            title: "The Apples of the Hesperides",
            location: "Garden at the Edge of the World",
            beast: "Sleepless dragon Ladon",
            summary: "Hold up the sky itself on strong shoulders while the Titan Atlas fetches golden apples.",
            mythFact: "Hercules tricked Atlas into taking the sky back by asking for a moment to pad his shoulders.",
            status: "upcoming"
        },
        {
            id: "guarding-cerberus",
            title: "Guarding Cerberus",
            location: "Gates of the Underworld",
            beast: "Three-headed hound of Hades",
            summary: "Journey to the Underworld with zero weapons and bring up Hades's giant watchdog.",
            mythFact: "Hades agreed to let Cerberus visit the surface only if Hercules used bare hands alone.",
            status: "upcoming"
        }
    ],
    scenes: [
        {
            id: "s1",
            slug: "cover",
            label: "Dawn Over Mycenae",
            headline: "The First Great Labor: The Nemean Lion",
            body: "Before he became a legend across Greece, a young hero had to outthink a beast no bronze blade could scratch.",
            theme: "light",
            align: "cover",
            restP: 0.0,
            readingP: 0.045,
            layers: {
                scene: "assets/layers/s1-scene.webp",
                mid: "assets/layers/s1-mid.webp",
                near: "assets/layers/s1-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.080, end: 0.112 }
        },
        {
            id: "s2",
            slug: "nursery",
            label: "The Moonlit Nursery",
            headline: "Born Stronger Than Any Mortal",
            body: "Long before his famous quests, jealous Hera sent two shadow serpents into baby Hercules's marble nursery in Thebes. Instead of crying out, the toddler laughed and squeezed both snakes harmlessly until they fled, proving he carried the strength of Zeus.",
            theme: "light",
            align: "left",
            restP: 0.150,
            layers: {
                scene: "assets/layers/s2-scene.webp",
                mid: "assets/layers/s2-mid.webp",
                near: "assets/layers/s2-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/w-column.webp", start: 0.192, end: 0.224 }
        },
        {
            id: "s3",
            slug: "eurystheus",
            label: "The Bronze Throne",
            headline: "Twelve Impossible Tasks From a Fearful King",
            body: "Years later, to make amends for a terrible mistake driven by Hera's trickery, Hercules swore to obey cowardly King Eurystheus of Mycenae. Hiding behind his bronze throne, the king mapped out twelve impossible quests, starting with the fiercest monster in the Peloponnese.",
            theme: "light",
            align: "right",
            restP: 0.264,
            layers: {
                scene: "assets/layers/s3-scene.webp",
                mid: "assets/layers/s3-mid.webp",
                near: "assets/layers/s3-near.webp"
            },
            transition: {
                type: "doors",
                left: "assets/layers/w-doors-left.webp",
                right: "assets/layers/w-doors-right.webp",
                start: 0.304,
                end: 0.336
            }
        },
        {
            id: "s4",
            slug: "valley",
            label: "The Valley of Nemea",
            headline: "No Farmers Left in the Hills",
            body: "As Hercules hiked south into the valley of Nemea, he passed abandoned vineyards, claw-scarred signposts, and empty farmhouses. Every villager had fled behind stone walls, leaving the golden hills to a giant lion with fur forged like armor.",
            theme: "dark",
            align: "upper-sky",
            restP: 0.376,
            layers: {
                scene: "assets/layers/s4-scene.webp",
                mid: "assets/layers/s4-mid.webp",
                near: "assets/layers/s4-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/w-ledge.webp", start: 0.416, end: 0.448 }
        },
        {
            id: "s5",
            slug: "olive-club",
            label: "The Olive Grove",
            headline: "Carved From a Wild Olive Tree",
            body: "Knowing ordinary spears might snap against the beast, Hercules gripped a wild olive tree growing beside the foothills and pulled it up by the roots. With steady hands, he shaped the knotted wood into a heavy club to carry alongside his bow and arrows.",
            theme: "light",
            align: "right",
            restP: 0.488,
            layers: {
                scene: "assets/layers/s5-scene.webp",
                mid: "assets/layers/s5-mid.webp",
                near: "assets/layers/s5-near.webp"
            },
            transition: { type: "wipe-lr", wipe: "assets/layers/w-trunk.webp", start: 0.528, end: 0.560 }
        },
        {
            id: "s6",
            slug: "lion-roar",
            label: "The Canyon Ridge",
            headline: "A Roar That Shook the Canyon",
            body: "At dusk, a deafening roar echoed off the limestone cliffs as the Nemean Lion stepped onto a high ridge. Twice the size of any normal lion, its golden mane shimmered like hammered bronze under the fading sun.",
            theme: "light",
            align: "left-high",
            restP: 0.600,
            layers: {
                scene: "assets/layers/s6-scene.webp",
                mid: "assets/layers/s6-mid.webp",
                near: "assets/layers/s6-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.640, end: 0.672 }
        },
        {
            id: "s7",
            slug: "arrows",
            label: "Arrows Deflected",
            headline: "Bronze Arrows Bounce Like Dry Twigs",
            body: "Hercules notched his sharpest arrows and loosed them straight at the charging beast. Every bronze point bent flat and sparked harmlessly off the lion's magical hide.",
            theme: "light",
            align: "upper-left-compact",
            restP: 0.712,
            layers: {
                scene: "assets/layers/s7-scene.webp",
                mid: "assets/layers/s7-mid.webp",
                near: "assets/layers/s7-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/w-rock.webp", start: 0.752, end: 0.784 }
        },
        {
            id: "s8",
            slug: "cave-trap",
            label: "The Twin-Mouthed Cave",
            headline: "Sealing One Door to Win by Strength",
            body: "When his olive club only stunned the creature, Hercules chased it into a mountain cave with two exits and heaved a massive boulder across one archway. Trapped inside the single passage, the hero dropped his weapons and won a fearless wrestling match by pure strength.",
            theme: "light",
            align: "right-cave",
            restP: 0.824,
            layers: {
                scene: "assets/layers/s8-scene.webp",
                mid: "assets/layers/s8-mid.webp",
                near: "assets/layers/s8-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/w-ledge.webp", start: 0.864, end: 0.896 }
        },
        {
            id: "s9",
            slug: "finale",
            label: "The Golden Cloak",
            headline: "Wearing the Armor Nothing Could Pierce",
            body: "Using the lion's own razor-sharp claws, the only tool hard enough to cut its magical fur, Hercules fashioned an invincible golden cloak. Returning toward Mycenae at sunset, he wore the trophy that would protect him through eleven more legendary labors.",
            theme: "light",
            align: "finale",
            restP: 0.955,
            layers: {
                scene: "assets/layers/s9-scene.webp",
                mid: "assets/layers/s9-mid.webp",
                near: "assets/layers/s9-near.webp"
            },
            transition: null
        }
    ],
    fieldGuide: [
        {
            title: "Why Nothing Could Cut the Pelt",
            text: "In Greek myth, the Nemean Lion's golden fur was enchanted so bronze swords, spears, and arrows bounced straight off. Only the beast's own claws were sharp enough to slice the pelt."
        },
        {
            title: "Hercules's Signature Gear",
            text: "Hercules carved his famous knobby club from a wild olive tree in Nemea. After his first victory, ancient vase painters almost always drew him wearing the golden lion-skin hood and cape."
        },
        {
            title: "Ancient Nemea Today",
            text: "Nemea is a real valley in southern Greece surrounded by rolling vineyards and limestone hills. Visitors can still explore its ancient stadium and temple ruins today."
        },
        {
            title: "Keyboard & Reading Tips",
            text: "Scroll smoothly at your own pace, or press Down Arrow, Page Down, or Space to step cleanly from scene to scene. Press Up Arrow or Home anytime to return."
        }
    ]
};
