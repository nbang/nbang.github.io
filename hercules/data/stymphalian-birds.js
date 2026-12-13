window.HERCULES_LABOR = {
    id: "stymphalian-birds",
    prevLaborId: "augean-stables",
    nextLaborId: "cretan-bull",
    meta: {
        en: {
            pageTitle: "Hercules: The Stymphalian Birds",
            pageDescription: "An interactive 2.5D parallax adventure through Hercules's sixth great labor: The Stymphalian Birds, in English and Vietnamese.",
            coverTitle: "HERCULES",
            laborTitle: "The Stymphalian Birds"
        },
        vi: {
            pageTitle: "Hercules: Đàn Chim Mỏ Đồng Stymphalia",
            pageDescription: "Hành trình 2.5D tương tác kể về chiến công thứ sáu của Hercules: Đàn Chim Mỏ Đồng Stymphalia, dành cho độc giả nhỏ tuổi 10-13.",
            coverTitle: "HERCULES",
            laborTitle: "Đàn Chim Mỏ Đồng Stymphalia"
        }
    },
    scenes: [
        {
            id: "f1",
            slug: "cover",
            theme: "light",
            align: "cover-hind",
            restP: 0.0,
            readingP: 0.045,
            layers: {
                scene: "assets/layers/birds/f1-scene.webp",
                mid: "assets/layers/birds/f1-mid.webp",
                near: "assets/layers/birds/f1-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.080, end: 0.112 },
            en: {
                label: "Lake Stymphalia",
                headline: "The Sixth Great Labor: The Stymphalian Birds",
                body: "Hidden deep inside a sinking foggy marsh waited a bronze-beaked flock—requiring wisdom, sound, and the help of Athena."
            },
            vi: {
                label: "Hồ Stymphalia",
                headline: "Chiến Công Thứ Sáu: Đàn Chim Mỏ Đồng Stymphalia",
                body: "Ẩn sâu trong đầm lầy mù sương là đàn chim mỏ đồng hung dữ—đòi hỏi sự khéo léo, âm vang và món quà của nữ thần Athena."
            }
        },
        {
            id: "f2",
            slug: "swallowed-marsh",
            theme: "light",
            align: "left-narrow",
            restP: 0.150,
            layers: {
                scene: "assets/layers/birds/f2-scene.webp",
                mid: "assets/layers/birds/f2-mid.webp",
                near: "assets/layers/birds/f2-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/birds/w-cypress-trunk.webp", start: 0.192, end: 0.224 },
            en: {
                label: "The Sinking Bog",
                headline: "Too Deep to Walk, Too Thick to Row",
                body: "Reaching misty Lake Stymphalia in northern Arcadia, Hercules tested the shore with his olive club and watched both mud and skiff sink straight in. Neither dry enough for boots nor deep enough for oars, the dark cypress tangle hid thousands of shimmering wings."
            },
            vi: {
                label: "Đầm Lầy Ngập Bước",
                headline: "Đi Bộ Thì Lún, Chèo Thuyền Cũng Kẹt",
                body: "Tới hồ Stymphalia phủ sương ở vùng Arcadia, Hercules thử chạm cây chùy xuống bờ bùn và thấy ngay cả thuyền gỗ cũng lún sâu. Đầm lầy chẳng đủ cứng để bước chân, cũng chẳng đủ sâu để chèo lái giữa rừng cây rậm rạp."
            }
        },
        {
            id: "f3",
            slug: "bronze-feathers",
            theme: "light",
            align: "right-cave",
            restP: 0.264,
            layers: {
                scene: "assets/layers/birds/f3-scene.webp",
                mid: "assets/layers/birds/f3-mid.webp",
                near: "assets/layers/birds/f3-near.webp"
            },
            transition: {
                type: "doors",
                left: "assets/layers/birds/w-reeds-left.webp",
                right: "assets/layers/birds/w-reeds-right.webp",
                start: 0.304,
                end: 0.336
            },
            en: {
                label: "Feathers Like Arrows",
                headline: "Shielded Beneath the Nemean Lion Pelt",
                body: "Whenever rustling boughs shook overhead, gleaming bronze flight feathers drifted down and buried themselves like copper darts in mossy logs. Ducking beneath an overhang, Hercules raised his golden lion cloak—even metal feathers bounced harmlessly off the Nemean hide."
            },
            vi: {
                label: "Lông Vũ Như Mưa Tên",
                headline: "Tấm Khiên Từ Da Sư Tử Nemea",
                body: "Mỗi khi tán cây rùng chuyển phía trên, những chiếc lông đồng sắc bén bay xuống găm thẳng vào gốc mục quanh đầm. Hercules nép dưới mỏm đá và giơ cao chiếc áo choàng da sư tử—ngay cả lông đồng cũng bật ra không thể xuyên thủng."
            }
        },
        {
            id: "f4",
            slug: "athena-gift",
            theme: "light",
            align: "left-narrow",
            restP: 0.376,
            layers: {
                scene: "assets/layers/birds/f4-scene.webp",
                mid: "assets/layers/birds/f4-mid.webp",
                near: "assets/layers/birds/f4-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/birds/w-mist-wall.webp", start: 0.416, end: 0.448 },
            en: {
                label: "Gift From the Goddess",
                headline: "Athena Brings Clappers Forged by Hephaestus",
                body: "Before Hercules could plan a clumsy trap, wise goddess Athena appeared in warm morning light beside her quiet owl. She handed him gleaming engraved bronze krotala castanets forged in Mount Olympus's smithy—made not to strike, but to ring louder than thunder."
            },
            vi: {
                label: "Món Quà Của Trí Tuệ",
                headline: "Cặp Phách Đồng Do Thần Hephaestus Rèn",
                body: "Khi Hercules còn suy tính cách tiếp cận đầm lầy, nữ thần trí tuệ Athena hiện ra trong ánh nắng sớm cùng chú cú nhỏ. Nàng trao cho chàng cặp phách đồng krotala sáng lấp lánh do thần thợ rèn Hephaestus đúc nên—không phải để đánh, mà để tạo tiếng vang chấn động."
            }
        },
        {
            id: "f5",
            slug: "high-crag",
            theme: "light",
            align: "left-narrow",
            restP: 0.488,
            layers: {
                scene: "assets/layers/birds/f5-scene.webp",
                mid: "assets/layers/birds/f5-mid.webp",
                near: "assets/layers/birds/f5-near.webp"
            },
            transition: { type: "wipe-lr", wipe: "assets/layers/birds/w-crag-pillar.webp", start: 0.528, end: 0.560 },
            en: {
                label: "The Limestone Overlook",
                headline: "Climbing Above the Tangled Canopy",
                body: "Rather than wading blindly into the mire, Hercules slung his bow over his shoulder and climbed the steep grey limestone cliff towering over the lake. Up on solid stone above the treetops, his footing was sure and the entire sky lay open before him."
            },
            vi: {
                label: "Vách Đá Trên Cao",
                headline: "Tìm Thế Đứng Vững Trên Rừng Sương",
                body: "Thay vì mạo hiểm lội xuống bãi lầy tối, Hercules khoác cung tên lên vai và leo lên mỏm đá vôi cao sừng sững bên hồ. Đứng vững trên đỉnh đá nhìn xuống tán cây xanh thẳm, chàng có cả bầu trời quang đãng làm lợi thế."
            }
        },
        {
            id: "f6",
            slug: "bronze-thunder",
            theme: "light",
            align: "upper-left-compact",
            restP: 0.600,
            layers: {
                scene: "assets/layers/birds/f6-scene.webp",
                mid: "assets/layers/birds/f6-mid.webp",
                near: "assets/layers/birds/f6-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.640, end: 0.672 },
            en: {
                label: "Ringing Echoes",
                headline: "Bronze Thunder Shakes the Flock Skyward",
                body: "Raising both gleaming clappers overhead, Hercules struck them together with all his strength. A shimmering golden shockwave of ringing bronze echoed off every cliff wall around the basin, startling the entire noisy flock out of hiding into the open air."
            },
            vi: {
                label: "Âm Vang Sấm Đồng",
                headline: "Tiếng Phách Khiến Cả Đàn Chim Vút Bay",
                body: "Vung cao cặp phách đồng trên đỉnh đầu, Hercules gõ mạnh một tiếng vang dội như sấm rền. Sóng âm ánh vàng lan khắp vách núi quanh hồ khiến toàn bộ đàn chim mỏ đồng giật mình bay túa lên bầu trời thoáng đãng."
            }
        },
        {
            id: "f7",
            slug: "clearing-sky",
            theme: "light",
            align: "right-cliff",
            restP: 0.712,
            layers: {
                scene: "assets/layers/birds/f7-scene.webp",
                mid: "assets/layers/birds/f7-mid.webp",
                near: "assets/layers/birds/f7-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/birds/w-cypress-trunk.webp", start: 0.752, end: 0.784 },
            en: {
                label: "Out of the Hiding Trees",
                headline: "Driving the Flock Across Open Sky",
                body: "With the flock circling high above their tangled shelter, Hercules traded clappers for his curved bow. Steady whistling arrows streaked upward in bright arcs, turning the panicked birds away from Arcadia's villages and sending them flying far out past the mountains."
            },
            vi: {
                label: "Bầu Trời Quang Đãng",
                headline: "Xua Đàn Chim Rời Khỏi Vùng Làng Mạc",
                body: "Khi đàn chim mất nơi ẩn nấp giữa tán cây, Hercules chuyển sang cây cung gỗ vững chãi. Từng mũi tên vút lên vẽ vệt sáng trên nền trời xanh khiến cả đàn hoảng sợ chuyển hướng bay xa tít qua bên kia rặng núi."
            }
        },
        {
            id: "f8",
            slug: "quiet-water",
            theme: "light",
            align: "left-narrow",
            restP: 0.824,
            layers: {
                scene: "assets/layers/birds/f8-scene.webp",
                mid: "assets/layers/birds/f8-mid.webp",
                near: "assets/layers/birds/f8-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/birds/w-mist-wall.webp", start: 0.864, end: 0.896 },
            en: {
                label: "A Calm Horizon",
                headline: "Golden Sunbeams Return to Lake Stymphalia",
                body: "At last the echoing clatter faded into quiet breeze, and the last gleaming silhouettes vanished over distant seas forever. Golden afternoon light shimmered smoothly over peaceful reeds as Athena's owl swept calmly across the mirror-bright lake."
            },
            vi: {
                label: "Mặt Hồ Bình Yên",
                headline: "Ánh Nắng Ấm Trở Lại Hồ Stymphalia",
                body: "Chẳng bao lâu tiếng vỗ cánh ầm ĩ tan biến theo làn gió nhẹ, bóng dáng đàn chim nhỏ dần rồi khuất hẳn phía biển khơi. Ánh nắng chiều vàng óng trải dài trên mặt hồ xanh biếc trong lành trở lại."
            }
        },
        {
            id: "f9",
            slug: "finale",
            theme: "light",
            align: "finale-hind",
            restP: 0.955,
            layers: {
                scene: "assets/layers/birds/f9-scene.webp",
                mid: "assets/layers/birds/f9-mid.webp",
                near: "assets/layers/birds/f9-near.webp"
            },
            transition: null,
            en: {
                label: "Wisdom Shared",
                headline: "When Asking for Help Wins the Day",
                body: "On the hillside terrace at sunset, Hercules gratefully returned the shining bronze krotala to Athena as valley farmers waved happily from safe green orchards below. Even the strongest hero shines brightest when paired with good counsel."
            },
            vi: {
                label: "Sức Mạnh Và Trí Tuệ",
                headline: "Lắng Nghe Lời Khuyên Tạo Nên Chiến Thắng",
                body: "Trên bậc thềm đền thờ ngập nắng hoàng hôn, Hercules trân trọng trao lại cặp phách đồng cho nữ thần Athena giữa tiếng vẫy chào vui sướng của dân làng bên dưới. Ngay cả người anh hùng khỏe nhất cũng luôn cần trí tuệ soi đường."
            }
        }
    ],
    fieldGuide: {
        en: [
            {
                title: "What Were Krotala Clappers?",
                text: "In ancient Greece, krotala were hinged bronze or wooden hand castanets used in music, dance, and temple festivals. Athena turned a musical instrument into an unexpected problem-solving tool."
            },
            {
                title: "Why Sound Worked Better Than Swords",
                text: "Deep marsh mud kept Hercules out and dense trees hid the flock overhead. Loud ringing sound traveled right through leaves where neither hands nor boots could reach."
            },
            {
                title: "Lake Stymphalia Today",
                text: "Stymfalia is a real mountain-ringed wetland in Greece's Peloponnese famous for migrating songbirds and eagles—no wonder ancient travelers imagined mythical bronze birds nesting there."
            },
            {
                title: "Keyboard & Language Tips",
                text: "Use the EN / VI button at the top right anytime to switch languages without losing your place, or press Down Arrow, Page Down, or Space to step between chapters."
            }
        ],
        vi: [
            {
                title: "Phách Đồng Krotala Là Gì?",
                text: "Thời Hy Lạp cổ đại, krotala là loại nhạc cụ gõ hai mảnh bằng đồng hoặc gỗ dùng trong lễ hội và âm nhạc. Nữ thần Athena đã biến một nhạc cụ thành công cụ phá giải tình thế hiểm nghèo."
            },
            {
                title: "Vì Sao Âm Thanh Thắng Gươm Đao?",
                text: "Bùn lầy ngăn bước chân và tán lá che khuất tầm nhìn, nhưng sóng âm vang dội có thể xuyên qua rừng rậm đến tận nơi gươm giáo không thể chạm tới."
            },
            {
                title: "Hồ Stymphalia Ngoài Đời Thực",
                text: "Hồ Stymfalia là một đầm lầy núi tuyệt đẹp có thật ở Peloponnese, Hy Lạp, nơi dừng chân của nhiều loài chim di cư—nguồn cảm hứng cho truyền thuyết đàn chim đồng."
            },
            {
                title: "Mẹo Đọc Song Ngữ & Phím Tắt",
                text: "Nhấn nút EN / VI ở góc trên bên phải bất kỳ lúc nào để đổi ngôn ngữ ngay tại trang đang đọc, hoặc nhấn Phím Xuống, Page Down hay Phím Cách để sang cảnh tiếp theo."
            }
        ]
    }
};
