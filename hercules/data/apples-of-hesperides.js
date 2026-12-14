window.HERCULES_LABOR = {
    id: "apples-of-hesperides",
    prevLaborId: "cattle-of-geryon",
    nextLaborId: "guarding-cerberus",
    meta: {
        en: {
            pageTitle: "Hercules: The Apples of the Hesperides",
            pageDescription: "An interactive 2.5D parallax adventure through Hercules's eleventh great labor: The Apples of the Hesperides, in English and Vietnamese.",
            coverTitle: "HERCULES",
            laborTitle: "The Apples of the Hesperides"
        },
        vi: {
            pageTitle: "Hercules: Những Quả Táo Vàng Hesperides",
            pageDescription: "Hành trình 2.5D tương tác kể về chiến công thứ mười một của Hercules: Những Quả Táo Vàng Hesperides, dành cho độc giả nhỏ tuổi 10-13.",
            coverTitle: "HERCULES",
            laborTitle: "Những Quả Táo Vàng Hesperides"
        }
    },
    scenes: [
        {
            id: "p1",
            slug: "cover",
            theme: "light",
            align: "cover-hind",
            restP: 0.0,
            readingP: 0.045,
            layers: {
                scene: "assets/layers/apples/p1-scene.webp",
                mid: "assets/layers/apples/p1-mid.webp",
                near: "assets/layers/apples/p1-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.080, end: 0.112 },
            en: {
                label: "Garden Beyond the World",
                headline: "The Eleventh Great Labor: The Apples of the Hesperides",
                body: "Hidden beside twilight cliffs grew a tree of gleaming golden apples—watched over by a sleepless dragon and the Titan Atlas."
            },
            vi: {
                label: "Khu Vườn Nơi Tận Cùng",
                headline: "Chiến Công Thứ Mười Một: Táo Vàng Hesperides",
                body: "Ẩn mình sau vách đá sao đêm là cây táo vàng tỏa nắng—được canh giữ bởi rồng Ladon không ngủ và người khổng lồ Atlas nâng cả bầu trời."
            }
        },
        {
            id: "p2",
            slug: "nereus-riddle",
            theme: "light",
            align: "left-narrow",
            restP: 0.150,
            layers: {
                scene: "assets/layers/apples/p2-scene.webp",
                mid: "assets/layers/apples/p2-mid.webp",
                near: "assets/layers/apples/p2-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/apples/w-star-pillar.webp", start: 0.192, end: 0.224 },
            en: {
                label: "Asking the Wise Sea",
                headline: "Holding Steady Until Old Man Nereus Answers",
                body: "No mortal map showed where the Hesperides Garden lay. Guided by friendly river nymphs, Hercules held kindly sea-prophet Nereus firmly as the wise elder shimmered from lion mist to rolling surf—before smiling and sharing the hidden route."
            },
            vi: {
                label: "Hỏi Đường Biển Cả",
                headline: "Kiên Nhẫn Đợi Tiên Biển Nereus Chỉ Lối",
                body: "Không tấm bản đồ nào ghi vị trí khu vườn Hesperides. Nhờ các tiên sông mách bảo, Hercules giữ chặt tiên biển Nereus lúc ông biến hình thành bọt sóng và sương mù cho đến khi ông mỉm cười chỉ rõ đường đi."
            }
        },
        {
            id: "p3",
            slug: "edge-of-earth",
            theme: "light",
            align: "right-cave",
            restP: 0.264,
            layers: {
                scene: "assets/layers/apples/p3-scene.webp",
                mid: "assets/layers/apples/p3-mid.webp",
                near: "assets/layers/apples/p3-near.webp"
            },
            transition: {
                type: "doors",
                left: "assets/layers/apples/w-garden-left.webp",
                right: "assets/layers/apples/w-garden-right.webp",
                start: 0.304,
                end: 0.336
            },
            en: {
                label: "Northwestern Peaks",
                headline: "Climbing Above the Rim of Clouds and Stars",
                body: "Journeying past snowy crags and glowing auroras to the farthest mountain ridge of ancient myth, Hercules looked upward through drifting silver clouds toward the shimmering golden leaves of Atlas's distant domain."
            },
            vi: {
                label: "Đỉnh Núi Tận Cùng",
                headline: "Vượt Tầng Mây Bạc Tới Chân Trời Sao Đêm",
                body: "Vượt qua những đỉnh núi tuyết phủ và dải cực quang rực sáng, Hercules ngước nhìn xuyên qua màn mây bạc, hướng về khu vườn táo vàng lấp lánh dưới vòm sao phương Bắc."
            }
        },
        {
            id: "p4",
            slug: "meeting-atlas",
            theme: "light",
            align: "left-narrow",
            restP: 0.376,
            layers: {
                scene: "assets/layers/apples/p4-scene.webp",
                mid: "assets/layers/apples/p4-mid.webp",
                near: "assets/layers/apples/p4-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/apples/w-cloud-wall.webp", start: 0.416, end: 0.448 },
            en: {
                label: "The Giant Burden",
                headline: "A Clever Trade Beneath the Starry Dome",
                body: "At the mountain summit stood colossal Titan Atlas, holding the swirling star-filled dome of heaven on weary stone shoulders. Remembering wise advice, Hercules offered to carry the sky briefly if Atlas plucked three golden apples from his daughters' safe grove."
            },
            vi: {
                label: "Gánh Nặng Của Bầu Trời",
                headline: "Lời Đề Nghị Thông Minh Dưới Vòm Sao",
                body: "Trên đỉnh núi cao, người khổng lồ Atlas đang gồng vai đỡ cả vòm trời đầy tinh tú. Nhớ lời khuyên khôn ngoan, Hercules ngỏ ý gánh giúp bầu trời một lát để Atlas vào vườn hái ba quả táo vàng."
            }
        },
        {
            id: "p5",
            slug: "holding-the-sky",
            theme: "light",
            align: "left-narrow",
            restP: 0.488,
            layers: {
                scene: "assets/layers/apples/p5-scene.webp",
                mid: "assets/layers/apples/p5-mid.webp",
                near: "assets/layers/apples/p5-near.webp"
            },
            transition: { type: "wipe-lr", wipe: "assets/layers/apples/w-golden-bough.webp", start: 0.528, end: 0.560 },
            en: {
                label: "Unbelievable Strength",
                headline: "Every Constellation Rests Upon One Hero's Shoulders",
                body: "Bracing his boots firmly against deep granite rock and padding his back with the golden Nemean lion pelt, Hercules lifted the immense spinning starry vault smoothly—while Ladon the green garden dragon watched peacefully from below."
            },
            vi: {
                label: "Sức Mạnh Phi Thường",
                headline: "Cả Vòm Sao Đêm Nặng Trĩu Trên Đôi Vai",
                body: "Trụ vững hai chân trên đá hoa cương và lót lớp da sư tử vàng trên vai, Hercules nâng bổng cả bầu trời đầy các chòm sao quay chậm—trong lúc rồng xanh Ladon yên lặng ngước nhìn từ khu vườn dưới thung."
            }
        },
        {
            id: "p6",
            slug: "orchard-return",
            theme: "light",
            align: "upper-left-compact",
            restP: 0.600,
            layers: {
                scene: "assets/layers/apples/p6-scene.webp",
                mid: "assets/layers/apples/p6-mid.webp",
                near: "assets/layers/apples/p6-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.640, end: 0.672 },
            en: {
                label: "Temptation to Wander",
                headline: "Atlas Returns With Three Glowing Golden Apples",
                body: "Strolling back beneath the starlit ridge carrying three radiant golden apples in a woven basket, delighted Atlas stretched his arms freely and joked about delivering the treasure to Mycenae himself—leaving Hercules holding heaven forever!"
            },
            vi: {
                label: "Phép Thử Của Trí Tuệ",
                headline: "Atlas Mang Về Ba Quả Táo Vàng Óng Ánh",
                body: "Bước trở lại đỉnh núi với giỏ ba quả táo vàng rực rỡ, Atlas vươn vai sảng khoái và định tự mình mang táo về Mycenae—để Hercules đứng gánh bầu trời mãi mãi!"
            }
        },
        {
            id: "p7",
            slug: "quick-wits",
            theme: "light",
            align: "right-cliff",
            restP: 0.712,
            layers: {
                scene: "assets/layers/apples/p7-scene.webp",
                mid: "assets/layers/apples/p7-mid.webp",
                near: "assets/layers/apples/p7-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/apples/w-star-pillar.webp", start: 0.752, end: 0.784 },
            en: {
                label: "Thinking Under Pressure",
                headline: "One Calm Question Saves the Day",
                body: "Keeping a friendly, unhurried smile even under the whole sky's weight, Hercules kindly asked Atlas to hold the starry sphere just one moment while he rolled his folded cloak into a soft shoulder pad—and obliging Atlas stepped right back underneath."
            },
            vi: {
                label: "Ứng Biến Đầy Điềm Tĩnh",
                headline: "Một Câu Hỏi Khéo Léo Xoay Chuyển Tình Thế",
                body: "Vẫn giữ nụ cười điềm đạm dưới sức nặng cả bầu trời, Hercules khéo léo nhờ Atlas đỡ giúp đúng một tích tắc để chàng cuộn áo choàng làm đệm vai—và Atlas thật thà bước ngay vào thay chỗ."
            }
        },
        {
            id: "p8",
            slug: "taking-the-prize",
            theme: "light",
            align: "left-narrow",
            restP: 0.824,
            layers: {
                scene: "assets/layers/apples/p8-scene.webp",
                mid: "assets/layers/apples/p8-mid.webp",
                near: "assets/layers/apples/p8-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/apples/w-cloud-wall.webp", start: 0.864, end: 0.896 },
            en: {
                label: "Farewell With a Grin",
                headline: "Stepping Away With Golden Fruit in Hand",
                body: "The instant heaven rested squarely back upon Atlas's wide shoulders, Hercules scooped up the three warm glowing apples, gave the puzzled Titan a cheerful wave of thanks, and bounded swiftly back down the sunlit mountain trail."
            },
            vi: {
                label: "Lời Chào Vui Vẻ",
                headline: "Mang Theo Ba Quả Táo Vàng Xuôi Núi",
                body: "Ngay khi vòm trời yên vị lại trên vai người khổng lồ, Hercules nhặt lấy ba quả táo vàng rực rỡ, vẫy tay chào cảm ơn Atlas đầy hóm hỉnh rồi sải bước xuống triền núi ngập nắng."
            }
        },
        {
            id: "p9",
            slug: "finale",
            theme: "light",
            align: "finale-hind",
            restP: 0.955,
            layers: {
                scene: "assets/layers/apples/p9-scene.webp",
                mid: "assets/layers/apples/p9-mid.webp",
                near: "assets/layers/apples/p9-near.webp"
            },
            transition: null,
            en: {
                label: "Eleven Seals Complete",
                headline: "Wisdom Matches Strength Across the Cosmos",
                body: "Back in Mycenae's sunlit throne courtyard, Goddess Athena beamed proudly beside Eurystheus as three immortal golden apples shimmered—and soon Athena returned them gently home to the sacred garden while only ONE final task remained!"
            },
            vi: {
                label: "Mười Một Dấu Triện Hoàn Thành",
                headline: "Trí Tuệ Sánh Vai Cùng Sức Mạnh Phi Thường",
                body: "Tại sân điện Mycenae ngập nắng, nữ thần Athena mỉm cười chứng kiến ba quả táo vàng lấp lánh bên vua Eurystheus—rồi dịu dàng đưa táo trở về khu vườn thiêng, chỉ còn ĐÚNG MỘT kỳ công cuối cùng!"
            }
        }
    ],
    fieldGuide: {
        en: [
            {
                title: "Who Held Up the Sky?",
                text: "In Greek myth, Atlas was a giant Titan brother of Prometheus who stood near the Atlas Mountains of Northwest Africa holding up the celestial dome of constellations."
            },
            {
                title: "Athena's Lesson in Cleverness",
                text: "Because mortal hands couldn't safely get past sleepless dragon Ladon alone, asking Atlas—then using a friendly bluff—shows quick thinking solving an impossible task."
            },
            {
                title: "Why Were the Apples Returned?",
                text: "Since sacred golden fruit belonged to the gods' western orchard rather than a king's cupboard, Athena lovingly restored them to the Hesperides after Eurystheus inspected them."
            },
            {
                title: "Keyboard & Language Tips",
                text: "Use the EN / VI button at the top right anytime to switch languages without losing your place, or press Down Arrow, Page Down, or Space to step between chapters."
            }
        ],
        vi: [
            {
                title: "Người Khổng Lồ Đỡ Bầu Trời",
                text: "Trong thần thoại Hy Lạp, Atlas là Titan đứng gần dãy núi Atlas ở Tây Bắc châu Phi, gánh vòm trời đầy các chòm sao trên đôi vai vĩ đại."
            },
            {
                title: "Trí Thông Minh Không Cần Giao Tranh",
                text: "Thay vì chiến đấu với rồng Ladon không ngủ, Hercules hợp tác với Atlas rồi dùng mẹo cuộn áo lót vai để hóa giải tình huống bất khả thi."
            },
            {
                title: "Vì Sao Táo Vàng Được Trả Lại Khu Vườn?",
                text: "Ba quả táo bất tử vốn thuộc về khu vườn thần thánh nơi chân trời, nên sau khi hoàn tất nghi thức kiểm chứng, nữ thần Athena nhẹ nhàng trả chúng về chốn cũ."
            },
            {
                title: "Mẹo Đọc Song Ngữ & Phím Tắt",
                text: "Nhấn nút EN / VI ở góc trên bên phải bất kỳ lúc nào để đổi ngôn ngữ ngay tại trang đang đọc, hoặc nhấn Phím Xuống, Page Down hay Phím Cách để sang cảnh tiếp theo."
            }
        ]
    }
};
