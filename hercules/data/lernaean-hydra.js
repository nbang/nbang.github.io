window.HERCULES_LABOR = {
    id: "lernaean-hydra",
    prevLaborId: "nemean-lion",
    nextLaborId: "ceryneian-hind",
    meta: {
        en: {
            pageTitle: "Hercules: The Lernaean Hydra",
            pageDescription: "An interactive 2.5D parallax adventure through Hercules's second great labor: The Lernaean Hydra, in English and Vietnamese.",
            coverTitle: "HERCULES",
            laborTitle: "The Lernaean Hydra"
        },
        vi: {
            pageTitle: "Hercules: Quái Thú Hydra Lerna",
            pageDescription: "Hành trình 2.5D tương tác kể về chiến công thứ hai của Hercules: Quái Thú Hydra Lerna, dành cho độc giả nhỏ tuổi 10-13.",
            coverTitle: "HERCULES",
            laborTitle: "Quái Thú Hydra Lerna"
        }
    },
    scenes: [
        {
            id: "h1",
            slug: "cover",
            theme: "light",
            align: "cover-hydra",
            restP: 0.0,
            readingP: 0.045,
            layers: {
                scene: "assets/layers/hydra/h1-scene.webp",
                mid: "assets/layers/hydra/h1-mid.webp",
                near: "assets/layers/hydra/h1-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.080, end: 0.112 },
            en: {
                label: "Marshes of Lerna",
                headline: "The Second Great Labor: The Lernaean Hydra",
                body: "Beneath the misty reeds of Lerna lurked a nine-headed serpent whose very breath poisoned the air."
            },
            vi: {
                label: "Đầm Lầy Lerna",
                headline: "Chiến Công Thứ Hai: Quái Thú Hydra Lerna",
                body: "Dưới làn sương đầm lầy Lerna ẩn náu con rắn chín đầu với hơi thở mang đầy độc khí."
            }
        },
        {
            id: "h2",
            slug: "springs",
            theme: "light",
            align: "left",
            restP: 0.150,
            layers: {
                scene: "assets/layers/hydra/h2-scene.webp",
                mid: "assets/layers/hydra/h2-mid.webp",
                near: "assets/layers/hydra/h2-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/hydra/w-marsh-pillar.webp", start: 0.192, end: 0.224 },
            en: {
                label: "The Poisoned Springs",
                headline: "A Swamp Guarded by Nine Hissing Heads",
                body: "Years earlier, Hera raised the giant water serpent inside the springs of Lerna just to test Hercules. Crops withered along the marsh edge, and villagers warned travelers never to step near the bubbling reeds after sunset."
            },
            vi: {
                label: "Suối Nguồn Nhiễm Độc",
                headline: "Đầm Lầy Bị Canh Giữ Bởi Rắn Chín Đầu",
                body: "Nhiều năm trước, nữ thần Hera đã nuôi lớn con thủy xà khổng lồ tại vùng suối Lerna để thử thách Hercules. Mùa màng ven đầm héo úa, còn dân làng luôn dặn khách qua đường tránh xa vùng lau sậy sau khi mặt trời lặn."
            }
        },
        {
            id: "h3",
            slug: "chariot",
            theme: "light",
            align: "right-cliff",
            restP: 0.264,
            layers: {
                scene: "assets/layers/hydra/h3-scene.webp",
                mid: "assets/layers/hydra/h3-mid.webp",
                near: "assets/layers/hydra/h3-near.webp"
            },
            transition: {
                type: "doors",
                left: "assets/layers/hydra/w-reeds-left.webp",
                right: "assets/layers/hydra/w-reeds-right.webp",
                start: 0.304,
                end: 0.336
            },
            en: {
                label: "The Bronze Chariot",
                headline: "A Loyal Nephew Takes the Reins",
                body: "Hercules knew he could not enter the dark swamp unprepared. He rode south in a bronze chariot driven by his clever young nephew Iolaus, packing blazing pine torches beside his bow and olive club."
            },
            vi: {
                label: "Chiến Xa Đồng Thau",
                headline: "Người Cháu Trung Thành Cầm Cương",
                body: "Hercules biết mình không thể bước vào đầm lầy tối tăm mà thiếu chuẩn bị. Chàng đánh xe đồng tiến về phương nam cùng người cháu nhanh trí Iolaus, mang theo những bó đuốc thông bên cung tên và cây chùy gỗ."
            }
        },
        {
            id: "h4",
            slug: "arrows",
            theme: "light",
            align: "upper-left-compact",
            restP: 0.376,
            layers: {
                scene: "assets/layers/hydra/h4-scene.webp",
                mid: "assets/layers/hydra/h4-mid.webp",
                near: "assets/layers/hydra/h4-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/hydra/w-marsh-ledge.webp", start: 0.416, end: 0.448 },
            en: {
                label: "Flaming Arrows",
                headline: "Nine Heads Rise From the Mist",
                body: "Wrapping a cloth over his nose and mouth to block the toxic fumes, Hercules loosed flaming arrows straight into the Hydra's rocky spring. Hissing like nine storm winds at once, the giant beast surged out of the dark water."
            },
            vi: {
                label: "Mũi Tên Lửa",
                headline: "Hydra Chín Đầu Trỗi Dậy Từ Sương Mù",
                body: "Buộc khăn che mũi miệng để tránh luồng khí độc, Hercules bắn những mũi tên lửa thẳng vào hang đá dưới suối. Rít lên như chín cơn cuồng phong cùng lúc, con quái vật khổng lồ lao vọt ra khỏi mặt nước tối."
            }
        },
        {
            id: "h5",
            slug: "regrowth",
            theme: "light",
            align: "upper-left-compact",
            restP: 0.488,
            layers: {
                scene: "assets/layers/hydra/h5-scene.webp",
                mid: "assets/layers/hydra/h5-mid.webp",
                near: "assets/layers/hydra/h5-near.webp"
            },
            transition: { type: "wipe-lr", wipe: "assets/layers/hydra/w-cypress-trunk.webp", start: 0.528, end: 0.560 },
            en: {
                label: "Magic Regrowth",
                headline: "Cut One Down, Two Sprout Back",
                body: "Hercules swung his heavy olive club and shattered one surging serpent neck, only to watch two gleaming new heads sprout back instantly. Fighting faster only made the monster twice as strong."
            },
            vi: {
                label: "Phép Tái Sinh",
                headline: "Chặt Một Đầu, Hai Đầu Mới Mọc Lên",
                body: "Hercules vung chùy đánh gục một cái đầu rắn, nhưng rồi kinh ngạc nhìn hai cái đầu mới lấp lánh lập tức mọc ra ngay chỗ cũ. Càng đánh hăng, con quái vật càng mạnh gấp bội."
            }
        },
        {
            id: "h6",
            slug: "karkinos",
            theme: "light",
            align: "left",
            restP: 0.600,
            layers: {
                scene: "assets/layers/hydra/h6-scene.webp",
                mid: "assets/layers/hydra/h6-mid.webp",
                near: "assets/layers/hydra/h6-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.640, end: 0.672 },
            en: {
                label: "The Giant Crab",
                headline: "Ambush Beneath the Dark Water",
                body: "Just as the hero balanced on a slick boulder, Hera sent Karkinos, an enormous bronze-shelled marsh crab, bursting through the foam. Its giant pincer clamped onto Hercules's heel before he shattered the shell with one mighty stomp."
            },
            vi: {
                label: "Cua Khổng Lồ Karkinos",
                headline: "Phục Kích Dưới Làn Nước Tối",
                body: "Đúng lúc người anh hùng giữ thăng bằng trên tảng đá trơn, Hera thả con cua khổng lồ Karkinos mang vỏ đồng lao lên khỏi bọt nước. Chiếc càng to kẹp chặt gót chân Hercules trước khi chàng giậm một cú dứt khoát đánh tan lớp mai cứng."
            }
        },
        {
            id: "h7",
            slug: "fire-teamwork",
            theme: "light",
            align: "right-cave",
            restP: 0.712,
            layers: {
                scene: "assets/layers/hydra/h7-scene.webp",
                mid: "assets/layers/hydra/h7-mid.webp",
                near: "assets/layers/hydra/h7-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/hydra/w-marsh-pillar.webp", start: 0.752, end: 0.784 },
            en: {
                label: "Fire and Teamwork",
                headline: "Two Heroes Outthink a Magic Curse",
                body: "Realizing raw strength alone could never stop the magic regrowth, Hercules shouted for Iolaus to bring fire from the trees. Each time Hercules knocked a serpent head down, brave Iolaus raced in with a blazing torch to seal the neck so nothing could grow back."
            },
            vi: {
                label: "Ngọn Lửa Đồng Đội",
                headline: "Hai Chú Cháu Phá Giải Lời Nguyền",
                body: "Nhận ra sức mạnh đơn thuần không thể chặn phép tái sinh, Hercules gọi lớn bảo Iolaus mang lửa vào. Mỗi lần chú đánh gục một đầu rắn, cậu cháu dũng cảm lập tức lao tới dí đuốc khóa kín vết cắt khiến đầu mới không thể mọc thêm."
            }
        },
        {
            id: "h8",
            slug: "immortal-head",
            theme: "light",
            align: "left",
            restP: 0.824,
            layers: {
                scene: "assets/layers/hydra/h8-scene.webp",
                mid: "assets/layers/hydra/h8-mid.webp",
                near: "assets/layers/hydra/h8-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/hydra/w-marsh-ledge.webp", start: 0.864, end: 0.896 },
            en: {
                label: "The Immortal Head",
                headline: "Buried Deep Beneath a Cliff Boulder",
                body: "Soon only the Hydra's glowing golden center head remained, and myth said that one head could never die. Using every ounce of might, Hercules rolled a colossal mountain boulder straight over the golden crest, trapping it forever under solid rock."
            },
            vi: {
                label: "Cái Đầu Bất Tử",
                headline: "Chôn Chặt Dưới Tảng Đá Khổng Lồ",
                body: "Chẳng bao lâu chỉ còn lại cái đầu vàng rực ở giữa, cái đầu duy nhất bất tử theo truyền thuyết. Dồn toàn bộ sức lực, Hercules lăn một tảng đá núi khổng lồ đè chặt lên chiếc mào vàng, giam giữ nó vĩnh viễn dưới lòng đất."
            }
        },
        {
            id: "h9",
            slug: "finale",
            theme: "light",
            align: "finale",
            restP: 0.955,
            layers: {
                scene: "assets/layers/hydra/h9-scene.webp",
                mid: "assets/layers/hydra/h9-mid.webp",
                near: "assets/layers/hydra/h9-near.webp"
            },
            transition: null,
            en: {
                label: "Sunrise Over Lerna",
                headline: "Victory Won by Courage and Teamwork",
                body: "At sunrise over the clearing bay, Hercules dipped his arrows into the Hydra's dark venom to aid future quests, then stepped beside Iolaus on the chariot. Even when jealous King Eurystheus refused to count the win because he had help, all of Greece cheered the hero who trusted a partner."
            },
            vi: {
                label: "Bình Minh Trên Vịnh Lerna",
                headline: "Chiến Thắng Của Lòng Dũng Cảm Và Đồng Đội",
                body: "Lúc bình minh trên vịnh Lerna, Hercules nhúng đầu tên vào nọc độc của Hydra để phòng cho những trận sau rồi bước lên xe cùng Iolaus. Dù vua Eurystheus nhỏ nhen từ chối tính chiến công vì có người giúp sức, cả Hy Lạp vẫn tung hô người anh hùng biết tin tưởng đồng đội."
            }
        }
    ],
    fieldGuide: {
        en: [
            {
                title: "Why Two Heads Grew From One",
                text: "In Greek myth, the Lernaean Hydra's regenerating necks symbolized a problem that gets worse when you attack it carelessly. Only heat from Iolaus's torch stopped the magic regrowth."
            },
            {
                title: "Meet Iolaus, the Clever Charioteer",
                text: "Iolaus was Hercules's young nephew and lifelong friend from Thebes. Alongside Hercules, he guarded the chariot and proved quick thinking is just as heroic as strength."
            },
            {
                title: "The Crab in the Stars",
                text: "According to myth, Hera placed the giant crab Karkinos into the night sky after the battle. That is where the constellation Cancer comes from today."
            },
            {
                title: "Keyboard & Language Tips",
                text: "Use the EN / VI button at the top right anytime to switch languages without losing your place, or press Down Arrow, Page Down, or Space to step between chapters."
            }
        ],
        vi: [
            {
                title: "Vì Sao Chặt Một Đầu Lại Mọc Hai",
                text: "Trong thần thoại Hy Lạp, chiếc cổ tự mọc lại của Hydra tượng trưng cho rắc rối càng đánh bừa càng lớn. Chỉ sức nóng từ ngọn đuốc của Iolaus mới ngăn được phép tái sinh."
            },
            {
                title: "Iolaus: Người Đánh Xe Nhanh Trí",
                text: "Iolaus là cháu trai và người bạn đồng hành thân thiết của Hercules từ thành Thebes. Cậu chứng minh rằng sự lanh lợi và tinh thần đồng đội cũng anh hùng không kém sức mạnh cơ bắp."
            },
            {
                title: "Chòm Sao Con Cua Trên Bầu Trời",
                text: "Truyền thuyết kể rằng sau trận chiến, nữ thần Hera đã đưa con cua khổng lồ Karkinos lên bầu trời đêm. Đó chính là nguồn gốc tên gọi chòm sao Cự Giải (Cancer) ngày nay."
            },
            {
                title: "Mẹo Đọc Song Ngữ & Phím Tắt",
                text: "Nhấn nút EN / VI ở góc trên bên phải bất kỳ lúc nào để đổi ngôn ngữ ngay tại trang đang đọc, hoặc nhấn Phím Xuống, Page Down hay Phím Cách để sang cảnh tiếp theo."
            }
        ]
    }
};
