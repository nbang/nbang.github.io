window.HERCULES_LABOR = {
    id: "ceryneian-hind",
    prevLaborId: "lernaean-hydra",
    nextLaborId: "erymanthian-boar",
    meta: {
        en: {
            pageTitle: "Hercules: The Ceryneian Hind",
            pageDescription: "An interactive 2.5D parallax adventure through Hercules's third great labor: The Ceryneian Hind, in English and Vietnamese.",
            coverTitle: "HERCULES",
            laborTitle: "The Ceryneian Hind"
        },
        vi: {
            pageTitle: "Hercules: Hươu Sừng Vàng Ceryneia",
            pageDescription: "Hành trình 2.5D tương tác kể về chiến công thứ ba của Hercules: Hươu Sừng Vàng Ceryneia, dành cho độc giả nhỏ tuổi 10-13.",
            coverTitle: "HERCULES",
            laborTitle: "Hươu Sừng Vàng Ceryneia"
        }
    },
    scenes: [
        {
            id: "c1",
            slug: "cover",
            theme: "light",
            align: "cover-hind",
            restP: 0.0,
            readingP: 0.045,
            layers: {
                scene: "assets/layers/hind/c1-scene.webp",
                mid: "assets/layers/hind/c1-mid.webp",
                near: "assets/layers/hind/c1-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.080, end: 0.112 },
            en: {
                label: "Dawn in Arcadia",
                headline: "The Third Great Labor: The Ceryneian Hind",
                body: "Faster than any arrow in flight, the golden-antlered deer of Artemis could never be harmed."
            },
            vi: {
                label: "Bình Minh Arcadia",
                headline: "Chiến Công Thứ Ba: Hươu Sừng Vàng Ceryneia",
                body: "Nhanh hơn cả mũi tên lao đi trong gió, con hươu sừng vàng của nữ thần Artemis không bao giờ được phép bị thương."
            }
        },
        {
            id: "c2",
            slug: "order",
            theme: "light",
            align: "left",
            restP: 0.150,
            layers: {
                scene: "assets/layers/hind/c2-scene.webp",
                mid: "assets/layers/hind/c2-mid.webp",
                near: "assets/layers/hind/c2-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/hind/w-pine-trunk.webp", start: 0.192, end: 0.224 },
            en: {
                label: "The Clever Trap",
                headline: "An Impossible Prize Ordered Alive",
                body: "King Eurystheus wanted Hercules in trouble with the gods. He ordered the hero to bring back the sacred golden-antlered hind of Artemis alive and completely unharmed, hoping the huntress goddess would grow furious."
            },
            vi: {
                label: "Cái Bẫy Thâm Độc",
                headline: "Mệnh Lệnh Bắt Sống Đầy Gian Nan",
                body: "Vua Eurystheus muốn đẩy Hercules vào thế đối đầu với các vị thần. Ông ta ra lệnh phải mang sống con hươu sừng vàng linh thiêng của nữ thần Artemis về thành mà không làm trầy xước một sợi lông."
            }
        },
        {
            id: "c3",
            slug: "grove",
            theme: "light",
            align: "right",
            restP: 0.264,
            layers: {
                scene: "assets/layers/hind/c3-scene.webp",
                mid: "assets/layers/hind/c3-mid.webp",
                near: "assets/layers/hind/c3-near.webp"
            },
            transition: {
                type: "doors",
                left: "assets/layers/hind/w-birch-left.webp",
                right: "assets/layers/hind/w-birch-right.webp",
                start: 0.304,
                end: 0.336
            },
            en: {
                label: "The Sacred Grove",
                headline: "Silent Footsteps Among Silver Birches",
                body: "Tracking through dappled oaks on Mount Ceryneia, Hercules finally spotted golden antlers glinting beside a clear forest brook. He slung his bow cleanly behind his back so not even one stray arrow could graze the gentle creature."
            },
            vi: {
                label: "Khu Rừng Thiêng",
                headline: "Bước Chân Lặng Lẽ Giữa Rừng Bạch Dương",
                body: "Lần dấu qua rặng sồi núi Ceryneia, cuối cùng Hercules cũng thấy cặp sừng vàng óng ánh bên dòng suối trong. Chàng cất gọn cung tên ra sau lưng để không một mũi tên lạc nào có thể chạm vào con vật hiền lành."
            }
        },
        {
            id: "c4",
            slug: "pursuit",
            theme: "light",
            align: "left-high",
            restP: 0.376,
            layers: {
                scene: "assets/layers/hind/c4-scene.webp",
                mid: "assets/layers/hind/c4-mid.webp",
                near: "assets/layers/hind/c4-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/hind/w-snow-ridge.webp", start: 0.416, end: 0.448 },
            en: {
                label: "The Endless Chase",
                headline: "Swift Bronze Hooves Across High Cliffs",
                body: "At the snap of a single twig, the hind vanished across the ridge like golden lightning. Day after day through swirling autumn leaves, Hercules ran behind her tireless bronze hooves, never losing sight of her trail."
            },
            vi: {
                label: "Cuộc Rượt Đuổi Bất Tận",
                headline: "Móng Đồng Bay Lướt Qua Vách Đá",
                body: "Chỉ từ tiếng gãy của một cành khô, con hươu vút qua sườn núi nhanh tựa tia chớp vàng. Ngày qua ngày giữa cơn lốc lá thu, Hercules bền bỉ chạy theo những dấu vó đồng không biết mỏi."
            }
        },
        {
            id: "c5",
            slug: "seasons",
            theme: "light",
            align: "left-high",
            restP: 0.488,
            layers: {
                scene: "assets/layers/hind/c5-scene.webp",
                mid: "assets/layers/hind/c5-mid.webp",
                near: "assets/layers/hind/c5-near.webp"
            },
            transition: { type: "wipe-lr", wipe: "assets/layers/hind/w-ice-crag.webp", start: 0.528, end: 0.560 },
            en: {
                label: "Through Four Seasons",
                headline: "A Whole Year of Patience and Grit",
                body: "Spring rains turned to summer heat, autumn winds, and biting northern winter snows across distant peaks. Frost stiffened Hercules's lion cloak, yet he matched the hind stride for stride without ever using force."
            },
            vi: {
                label: "Vượt Qua Bốn Mùa",
                headline: "Trọn Một Năm Kiên Trì Bền Bỉ",
                body: "Mưa xuân chuyển sang nắng hạ, gió thu rồi tuyết trắng phủ đầy những đỉnh núi phương Bắc lạnh giá. Sương muối phủ trắng áo lông sư tử, nhưng Hercules vẫn bền bỉ bám sát từng bước mà không dùng đến vũ lực."
            }
        },
        {
            id: "c6",
            slug: "ladon",
            theme: "light",
            align: "upper-left-compact",
            restP: 0.600,
            layers: {
                scene: "assets/layers/hind/c6-scene.webp",
                mid: "assets/layers/hind/c6-mid.webp",
                near: "assets/layers/hind/c6-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.640, end: 0.672 },
            en: {
                label: "By the River Ladon",
                headline: "Resting Beside Cool Moonlit Water",
                body: "After twelve whole months on the run, even the tireless deer slowed along the silver banks of the River Ladon. Under hanging willows she dipped her golden muzzle to sip cool water while Hercules waited quietly behind riverside stones."
            },
            vi: {
                label: "Bên Dòng Sông Ladon",
                headline: "Giây Phút Dừng Chân Dưới Ánh Trăng",
                body: "Sau trọn mười hai tháng ròng rã, ngay cả con hươu phi thường cũng thấm mệt bên bờ sông Ladon lấp lánh ánh bạc. Dưới rặng liễu rủ, nó cúi xuống uống dòng nước mát trong khi Hercules lặng lẽ chờ sau tảng đá ven bờ."
            }
        },
        {
            id: "c7",
            slug: "capture",
            theme: "light",
            align: "right-cliff",
            restP: 0.712,
            layers: {
                scene: "assets/layers/hind/c7-scene.webp",
                mid: "assets/layers/hind/c7-mid.webp",
                near: "assets/layers/hind/c7-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/hind/w-pine-trunk.webp", start: 0.752, end: 0.784 },
            en: {
                label: "The Gentle Capture",
                headline: "Carried Safely Without a Single Scratch",
                body: "Moving as softly as river mist, Hercules scooped the weary hind smoothly onto his broad shoulders before she could bolt again. Resting calm and unharmed across his lion cloak, she let him carry her home through the woods."
            },
            vi: {
                label: "Cú Bắt Nhẹ Nhàng",
                headline: "Ôm Trọn Trên Vai Không Một Vết Xước",
                body: "Nhẹ nhàng như làn sương đêm, Hercules khẽ bế con hươu đang mỏi mệt vắt lên đôi vai vững chãi trước khi nó kịp phóng đi. Nằm yên lành trên tấm áo lông sư tử, con hươu để chàng cõng băng qua rừng thẳm trở về."
            }
        },
        {
            id: "c8",
            slug: "goddess",
            theme: "light",
            align: "left-narrow",
            restP: 0.824,
            layers: {
                scene: "assets/layers/hind/c8-scene.webp",
                mid: "assets/layers/hind/c8-mid.webp",
                near: "assets/layers/hind/c8-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/hind/w-snow-ridge.webp", start: 0.864, end: 0.896 },
            en: {
                label: "Artemis and Apollo",
                headline: "A Hero Who Kept His Word",
                body: "Silver moonlight and golden sunbeams lit the glade as Artemis and Apollo stepped across the path. Hercules bowed low and explained the king's unfair test. Seeing not one scratch on her beloved deer, Artemis smiled and let them pass."
            },
            vi: {
                label: "Thần Artemis Và Apollo",
                headline: "Lời Hứa Được Giữ Trọn",
                body: "Ánh trăng bạc và tia nắng vàng bừng sáng khoảng rừng khi nữ thần Artemis và thần Apollo bước ra chắn lối. Hercules cúi đầu kể rõ giao kèo ép buộc của nhà vua. Thấy con vật cưng bình an vô sự, Artemis mỉm cười cho qua."
            }
        },
        {
            id: "c9",
            slug: "finale",
            theme: "light",
            align: "finale-hind",
            restP: 0.955,
            layers: {
                scene: "assets/layers/hind/c9-scene.webp",
                mid: "assets/layers/hind/c9-mid.webp",
                near: "assets/layers/hind/c9-near.webp"
            },
            transition: null,
            en: {
                label: "Promise Fulfilled",
                headline: "Home Free Across the Hills",
                body: "Back at Mycenae's gates, Hercules knelt gently as Eurystheus stepped forward to claim the prize. Before the king could touch her, the hind leaped free and bounded straight back to Artemis in the sunlit hills of Arcadia."
            },
            vi: {
                label: "Giữ Trọn Lời Hứa",
                headline: "Tung Tăng Trở Về Núi Đồi Tự Do",
                body: "Trước cổng thành Mycenae, Hercules khẽ quỳ xuống khi vua Eurystheus bước tới đòi giữ phần thưởng. Nhưng trước khi nhà vua kịp chạm tay, con hươu sừng vàng đã tung vó bay vọt về với nữ thần Artemis nơi đồi nắng Arcadia."
            }
        }
    ],
    fieldGuide: {
        en: [
            {
                title: "Artemis and the Golden Hind",
                text: "Artemis, twin sister of Apollo and goddess of the wilderness, protected five enchanted deer with antlers of pure gold and hooves of bronze. Harming one would bring her wrath, which is why Eurystheus chose this quest as a trap."
            },
            {
                title: "Why Patience Beat Speed",
                text: "Unlike the lion and the hydra, Hercules could not solve this challenge by hitting harder. A full year of calm persistence let him keep every promise to both the king and the goddess."
            },
            {
                title: "Real Geography: Mount Ceryneia to Ladon",
                text: "Mount Ceryneia and the crystal-clear River Ladon lie in the Peloponnese hills of southern Greece, while ancient poets imagined the hero chasing her all the way north into icy Hyperborea."
            },
            {
                title: "Keyboard & Language Tips",
                text: "Use the EN / VI button at the top right anytime to switch languages without losing your place, or press Down Arrow, Page Down, or Space to step between chapters."
            }
        ],
        vi: [
            {
                title: "Nữ Thần Artemis Và Hươu Sừng Vàng",
                text: "Artemis, em gái song sinh của thần Apollo và là nữ thần săn bắn bảo hộ rừng núi, nuôi năm con hươu cái thần kỳ có sừng vàng ròng và móng đồng. Vua Eurystheus cố tình chọn nhiệm vụ này để gài bẫy Hercules chọc giận nữ thần."
            },
            {
                title: "Khi Sự Kiên Nhẫn Thắng Tốc Độ",
                text: "Khác với sư tử Nemea hay rắn chín đầu Hydra, thử thách lần này không thể giải quyết bằng sức mạnh cơ bắp. Trọn một năm bền bỉ giúp Hercules hoàn thành nhiệm vụ mà vẫn bảo vệ trọn vẹn sinh linh thiêng liêng."
            },
            {
                title: "Địa Danh Thực Tế Ở Hy Lạp",
                text: "Núi Ceryneia và dòng sông Ladon xanh biếc có thật tại vùng đồi núi Peloponnese ở miền nam Hy Lạp, còn các thi sĩ cổ đại kể rằng cuộc rượt đuổi đã vươn xa tận vùng đất tuyết trắng Hyperborea."
            },
            {
                title: "Mẹo Đọc Song Ngữ & Phím Tắt",
                text: "Nhấn nút EN / VI ở góc trên bên phải bất kỳ lúc nào để đổi ngôn ngữ ngay tại trang đang đọc, hoặc nhấn Phím Xuống, Page Down hay Phím Cách để sang cảnh tiếp theo."
            }
        ]
    }
};
