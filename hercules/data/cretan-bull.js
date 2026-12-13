window.HERCULES_LABOR = {
    id: "cretan-bull",
    prevLaborId: "stymphalian-birds",
    nextLaborId: "mares-of-diomedes",
    meta: {
        en: {
            pageTitle: "Hercules: The Cretan Bull",
            pageDescription: "An interactive 2.5D parallax adventure through Hercules's seventh great labor: The Cretan Bull, in English and Vietnamese.",
            coverTitle: "HERCULES",
            laborTitle: "The Cretan Bull"
        },
        vi: {
            pageTitle: "Hercules: Bò Tót Đảo Crete",
            pageDescription: "Hành trình 2.5D tương tác kể về chiến công thứ bảy của Hercules: Bò Tót Đảo Crete, dành cho độc giả nhỏ tuổi 10-13.",
            coverTitle: "HERCULES",
            laborTitle: "Bò Tót Đảo Crete"
        }
    },
    scenes: [
        {
            id: "k1",
            slug: "cover",
            theme: "light",
            align: "cover-hind",
            restP: 0.0,
            readingP: 0.045,
            layers: {
                scene: "assets/layers/bull/k1-scene.webp",
                mid: "assets/layers/bull/k1-mid.webp",
                near: "assets/layers/bull/k1-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.080, end: 0.112 },
            en: {
                label: "Island of Crete",
                headline: "The Seventh Great Labor: The Cretan Bull",
                body: "Across bright Aegean waves waited a wild white bull breathing golden sparks—yet calm strength tamed it without harm."
            },
            vi: {
                label: "Đảo Crete",
                headline: "Chiến Công Thứ Bảy: Bò Tót Đảo Crete",
                body: "Bên kia biển Aegean xanh biếc có con bò trắng hung dữ thở ra tia lửa—nhưng lòng bình tĩnh và sức mạnh tay không đã khuất phục nó."
            }
        },
        {
            id: "k2",
            slug: "aegean-voyage",
            theme: "light",
            align: "left-narrow",
            restP: 0.150,
            layers: {
                scene: "assets/layers/bull/k2-scene.webp",
                mid: "assets/layers/bull/k2-mid.webp",
                near: "assets/layers/bull/k2-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/bull/w-minoan-pillar.webp", start: 0.192, end: 0.224 },
            en: {
                label: "Crossing the Sapphire Sea",
                headline: "Setting Sail Toward Southern Crete",
                body: "For his seventh task, Hercules boarded a sturdy wooden galley bound far south across the Aegean Sea. As white chalk cliffs rose out of morning mist, sailors pointed toward the island kingdom of Crete and its famous palace of Knossos."
            },
            vi: {
                label: "Vượt Biển Xanh Thẳm",
                headline: "Giương Buồm Tới Đảo Crete Phương Nam",
                body: "Cho thử thách thứ bảy, Hercules bước lên con thuyền gỗ vững chãi xuôi về phương nam qua vùng biển Aegean. Khi vách đá trắng hiện ra trong nắng sớm, thủy thủ đoàn chỉ về kinh thành Knossos trứ danh của đảo Crete."
            }
        },
        {
            id: "k3",
            slug: "king-minos",
            theme: "light",
            align: "right-cave",
            restP: 0.264,
            layers: {
                scene: "assets/layers/bull/k3-scene.webp",
                mid: "assets/layers/bull/k3-mid.webp",
                near: "assets/layers/bull/k3-near.webp"
            },
            transition: {
                type: "doors",
                left: "assets/layers/bull/w-palace-left.webp",
                right: "assets/layers/bull/w-palace-right.webp",
                start: 0.304,
                end: 0.336
            },
            en: {
                label: "Palace of Knossos",
                headline: "King Minos Welcomes Help—Alive",
                body: "Beside towering red-painted palace pillars, King Minos explained why the snow-white bull roamed wild across olive terraces: a sacred gift from Poseidon had grown restless when kept from the sea. Minos gladly let Hercules catch the creature, provided he did so gently."
            },
            vi: {
                label: "Cung Điện Knossos",
                headline: "Vua Minos Ủng Hộ Việc Bắt Sống",
                body: "Bên những hàng cột đỏ rực của cung điện Knossos, vua Minos kể rằng con bò trắng vốn là món quà thiêng của thần biển Poseidon nhưng giờ trở nên hung hăng. Nhà vua đồng ý để Hercules đưa nó rời đảo, miễn sao không làm hại con vật."
            }
        },
        {
            id: "k4",
            slug: "olive-tracks",
            theme: "light",
            align: "left-narrow",
            restP: 0.376,
            layers: {
                scene: "assets/layers/bull/k4-scene.webp",
                mid: "assets/layers/bull/k4-mid.webp",
                near: "assets/layers/bull/k4-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/bull/w-wave-wall.webp", start: 0.416, end: 0.448 },
            en: {
                label: "Cretan Terraces",
                headline: "Sparks Glowing Through Twilight Oaks",
                body: "Following scattered orchard walls up into Crete's rocky highlands, Hercules knelt beside warm hoofprints ringed with dry scorched grass. Across the dusk valley ahead, amber sparks flickered each time the white giant stamped its hooves and tossed its golden horns."
            },
            vi: {
                label: "Triền Đồi Ô Liu",
                headline: "Tia Lửa Lấp Lánh Giữa Rừng Chiều",
                body: "Men theo những bức tường đá vỡ lên vùng đồi Crete, Hercules quỳ xuống bên dấu móng còn ấm trên cỏ khô. Phía bên kia thung lũng hoàng hôn, từng chùm tia lửa vàng óng lóe lên mỗi khi con bò trắng húc sừng xuống đất."
            }
        },
        {
            id: "k5",
            slug: "laying-aside-club",
            theme: "light",
            align: "left-narrow",
            restP: 0.488,
            layers: {
                scene: "assets/layers/bull/k5-scene.webp",
                mid: "assets/layers/bull/k5-mid.webp",
                near: "assets/layers/bull/k5-near.webp"
            },
            transition: { type: "wipe-lr", wipe: "assets/layers/bull/w-olive-trunk.webp", start: 0.528, end: 0.560 },
            en: {
                label: "Facing the Charge",
                headline: "Clubs Leave Bruises; Patience Earns Trust",
                body: "Remembering King Minos's wish, Hercules set his heavy olive club and bow peacefully beside a boulder. Stepping onto the open pasture empty-handed, he braced both feet cleanly as the gleaming white bull snorted glowing embers and charged straight forward."
            },
            vi: {
                label: "Đón Đầu Cú Húc",
                headline: "Đặt Vũ Khí Xuống Để Không Làm Đau Nó",
                body: "Giữ đúng lời hứa với vua Minos, Hercules nhẹ nhàng đặt cây chùy gỗ và cung tên sang bên tảng đá. Chàng bước ra bãi cỏ bằng đôi tay không, trụ vững đôi chân khi con bò trắng phun hoa lửa lao thẳng tới."
            }
        },
        {
            id: "k6",
            slug: "golden-horns",
            theme: "light",
            align: "upper-left-compact",
            restP: 0.600,
            layers: {
                scene: "assets/layers/bull/k6-scene.webp",
                mid: "assets/layers/bull/k6-mid.webp",
                near: "assets/layers/bull/k6-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.640, end: 0.672 },
            en: {
                label: "Holding the Horns",
                headline: "Turning Fierce Speed Into Stillness",
                body: "Moving with split-second balance, Hercules caught both curved golden horns in strong hands and pivoted softly aside with the bull's rush. Swirling warm dust settled around them as steady pressure brought the breathless beast calmly to rest without a scratch."
            },
            vi: {
                label: "Nắm Giữ Đôi Sừng Vàng",
                headline: "Chuyển Hóa Đà Lao Thành Tĩnh Lặng",
                body: "Nhanh nhẹn giữ thăng bằng trong tích tắc, Hercules nắm chắc cặp sừng vàng cong vút rồi nương theo đà xoay nhẹ người sang bên. Bụi đất lắng xuống khi sức mạnh điềm tĩnh ghìm con bò dừng lại an toàn không một vết trầy."
            }
        },
        {
            id: "k7",
            slug: "dusk-halter",
            theme: "light",
            align: "right-cliff",
            restP: 0.712,
            layers: {
                scene: "assets/layers/bull/k7-scene.webp",
                mid: "assets/layers/bull/k7-mid.webp",
                near: "assets/layers/bull/k7-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/bull/w-minoan-pillar.webp", start: 0.752, end: 0.784 },
            en: {
                label: "Calmed at Sunset",
                headline: "Gentle Hands Replace Anger With Peace",
                body: "Once the Cretan Bull realized Hercules meant it no harm, the fiery sparks faded completely from its breath. Under twilight sea breezes, the hero looped a soft braided hemp halter neatly around its broad neck like an old farm companion."
            },
            vi: {
                label: "Bình Yên Lúc Hoàng Hôn",
                headline: "Sự Dịu Dàng Xua Tan Cơn Giận Dữ",
                body: "Khi nhận ra Hercules không hề muốn làm hại mình, những tia lửa nóng bỏng trên mũi con bò liền tắt hẳn. Dưới làn gió biển dịu êm lúc chạng vạng, người anh hùng khéo léo quàng sợi dây thừng mềm lên cổ nó."
            }
        },
        {
            id: "k8",
            slug: "crete-harbor",
            theme: "light",
            align: "left-narrow",
            restP: 0.824,
            layers: {
                scene: "assets/layers/bull/k8-scene.webp",
                mid: "assets/layers/bull/k8-mid.webp",
                near: "assets/layers/bull/k8-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/bull/w-wave-wall.webp", start: 0.864, end: 0.896 },
            en: {
                label: "Homeward Bound",
                headline: "Walking Steadily Up the Wooden Plank",
                body: "Down at the sunlit Cretan harbor next morning, amazed dockworkers cheered as Hercules walked calmly ahead holding one loose rope. The once-feared white giant followed quietly aboard ship for the smooth sea journey back to Greece."
            },
            vi: {
                label: "Lên Đường Trở Về",
                headline: "Ung Dung Bước Lên Cầu Thuyền Gỗ",
                body: "Sáng hôm sau tại bến cảng Crete rực nắng, dân chài reo hò kinh ngạc khi thấy Hercules chỉ cầm nhẹ sợi dây thừng dẫn đường. Con bò trắng oai vệ từng khiến cả đảo khiếp sợ nay ngoan ngoãn bước theo chàng lên thuyền về Hy Lạp."
            }
        },
        {
            id: "k9",
            slug: "finale",
            theme: "light",
            align: "finale-hind",
            restP: 0.955,
            layers: {
                scene: "assets/layers/bull/k9-scene.webp",
                mid: "assets/layers/bull/k9-mid.webp",
                near: "assets/layers/bull/k9-near.webp"
            },
            transition: null,
            en: {
                label: "Free on the Plains",
                headline: "A Peaceful Victory Across Two Seas",
                body: "King Eurystheus peeked cautiously behind palace pillars when Hercules presented the massive bull unharmed—then quickly ordered it set loose upon the green plains of Marathon, where this bright hero's seventh challenge came to a proud close."
            },
            vi: {
                label: "Tự Do Trên Thảo Nguyên",
                headline: "Chiến Thắng Êm Đẹp Vượt Trùng Dương",
                body: "Vua Eurystheus thập thò sau hàng cột đá khi thấy Hercules dắt nguyên chú bò khổng lồ trở về—rồi vội cho thả nó ra đồng cỏ xanh vùng Marathon, khép lại chiến công thứ bảy đầy tự hào."
            }
        }
    ],
    fieldGuide: {
        en: [
            {
                title: "Minoan Crete and Bull Myths",
                text: "Ancient Knossos on the island of Crete had colorful red-tapered palace columns and famous wall paintings of acrobatic bull-leaping—turning real island culture into unforgettable legend."
            },
            {
                title: "Strength Without Weapons",
                text: "For the Cretan Bull, Hercules proved bare-handed balance and patience could solve a danger just as cleanly as his club or bow—showing kids that restraint takes real strength."
            },
            {
                title: "From Crete to Marathon",
                text: "Later Greek stories tell how the freed Cretan Bull wandered onto the plain of Marathon near Athens, where another young hero named Theseus later met it again."
            },
            {
                title: "Keyboard & Language Tips",
                text: "Use the EN / VI button at the top right anytime to switch languages without losing your place, or press Down Arrow, Page Down, or Space to step between chapters."
            }
        ],
        vi: [
            {
                title: "Nền Văn Minh Minoa Và Truyền Thuyết Bò Tót",
                text: "Cung điện Knossos có thật trên đảo Crete nổi tiếng với những cột gỗ sơn đỏ và bức bích họa nhảy qua lưng bò—nét văn hóa cổ đại thổi hồn vào câu chuyện thần thoại."
            },
            {
                title: "Sức Mạnh Khi Không Dùng Vũ Khí",
                text: "Ở chiến công này, Hercules chứng minh sự điềm tĩnh và thăng bằng đôi tay còn quý hơn cả gươm giáo—bài học về lòng kiềm chế và tôn trọng sinh linh."
            },
            {
                title: "Hành Trình Tới Vùng Marathon",
                text: "Truyền thuyết kể tiếp rằng sau khi được thả tự do, con bò trắng sống trên cánh đồng Marathon gần Athens và về sau gặp lại vị anh hùng trẻ tuổi Theseus."
            },
            {
                title: "Mẹo Đọc Song Ngữ & Phím Tắt",
                text: "Nhấn nút EN / VI ở góc trên bên phải bất kỳ lúc nào để đổi ngôn ngữ ngay tại trang đang đọc, hoặc nhấn Phím Xuống, Page Down hay Phím Cách để sang cảnh tiếp theo."
            }
        ]
    }
};
