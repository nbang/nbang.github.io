window.HERCULES_LABOR = {
    id: "nemean-lion",
    prevLaborId: null,
    nextLaborId: "lernaean-hydra",
    meta: {
        en: {
            pageTitle: "Hercules: The Nemean Lion",
            pageDescription: "An interactive 2.5D parallax adventure through Hercules's first great labor: The Nemean Lion, in English and Vietnamese.",
            coverTitle: "HERCULES",
            laborTitle: "The Nemean Lion"
        },
        vi: {
            pageTitle: "Hercules: Sư Tử Nemea",
            pageDescription: "Hành trình 2.5D tương tác kể về chiến công đầu tiên của Hercules: Sư Tử Nemea, dành cho độc giả nhỏ tuổi 10-13.",
            coverTitle: "HERCULES",
            laborTitle: "Sư Tử Nemea"
        }
    },
    scenes: [
        {
            id: "s1",
            slug: "cover",
            theme: "light",
            align: "cover",
            restP: 0.0,
            readingP: 0.045,
            layers: {
                scene: "assets/layers/s1-scene.webp",
                mid: "assets/layers/s1-mid.webp",
                near: "assets/layers/s1-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.080, end: 0.112 },
            en: {
                label: "Dawn Over Mycenae",
                headline: "The First Great Labor: The Nemean Lion",
                body: "Before he became a legend across Greece, a young hero had to outthink a beast no bronze blade could scratch."
            },
            vi: {
                label: "Bình Minh Trên Mycenae",
                headline: "Chiến Công Đầu Tiên: Sư Tử Nemea",
                body: "Trước khi trở thành huyền thoại khắp Hy Lạp, người anh hùng trẻ tuổi phải dùng trí khôn đánh bại con mãnh thú mà không lưỡi đồng nào chém thủng được."
            }
        },
        {
            id: "s2",
            slug: "nursery",
            theme: "light",
            align: "left",
            restP: 0.150,
            layers: {
                scene: "assets/layers/s2-scene.webp",
                mid: "assets/layers/s2-mid.webp",
                near: "assets/layers/s2-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/w-column.webp", start: 0.192, end: 0.224 },
            en: {
                label: "The Moonlit Nursery",
                headline: "Born Stronger Than Any Mortal",
                body: "Long before his famous quests, jealous Hera sent two shadow serpents into baby Hercules's marble nursery in Thebes. Instead of crying out, the toddler laughed and squeezed both snakes harmlessly until they fled, proving he carried the strength of Zeus."
            },
            vi: {
                label: "Nhà Trẻ Dưới Ánh Trăng",
                headline: "Sức Mạnh Vượt Xa Người Thường",
                body: "Từ thuở ấu thơ tại Thebes, nữ thần Hera ghen tức đã thả hai con rắn bóng đêm vào phòng ngủ của Hercules. Thay vì khóc thét, cậu bé bật cười rồi bóp chặt khiến cả hai con rắn bỏ chạy, chứng tỏ dòng máu sức mạnh của Zeus."
            }
        },
        {
            id: "s3",
            slug: "eurystheus",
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
            },
            en: {
                label: "The Bronze Throne",
                headline: "Twelve Impossible Tasks From a Fearful King",
                body: "Years later, to make amends for a terrible mistake driven by Hera's trickery, Hercules swore to obey cowardly King Eurystheus of Mycenae. Hiding behind his bronze throne, the king mapped out twelve impossible quests, starting with the fiercest monster in the Peloponnese."
            },
            vi: {
                label: "Ngai Vàng Đồng Thau",
                headline: "Mười Hai Thử Thách Từ Vị Vua Nhút Nhát",
                body: "Nhiều năm sau, để chuộc lại sai lầm do bị Hera đánh lừa, Hercules thề phục tùng vị vua hèn nhát Eurystheus xứ Mycenae. Núp sau ngai đồng thau, nhà vua vạch ra mười hai nhiệm vụ bất khả thi, mở đầu bằng quái thú đáng sợ nhất vùng Peloponnese."
            }
        },
        {
            id: "s4",
            slug: "valley",
            theme: "dark",
            align: "upper-sky",
            restP: 0.376,
            layers: {
                scene: "assets/layers/s4-scene.webp",
                mid: "assets/layers/s4-mid.webp",
                near: "assets/layers/s4-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/w-ledge.webp", start: 0.416, end: 0.448 },
            en: {
                label: "The Valley of Nemea",
                headline: "No Farmers Left in the Hills",
                body: "As Hercules hiked south into the valley of Nemea, he passed abandoned vineyards, claw-scarred signposts, and empty farmhouses. Every villager had fled behind stone walls, leaving the golden hills to a giant lion with fur forged like armor."
            },
            vi: {
                label: "Thung Lũng Nemea Vắng Lặng",
                headline: "Không Còn Người Nông Dân Nào Trên Đồi",
                body: "Khi tiến vào thung lũng Nemea ở phương nam, Hercules đi qua những vườn nho bỏ hoang, biển chỉ đường hằn vết vuốt sâu hoắm và nhà cửa trống không. Mọi dân làng đã rút vào sau tường đá, nhường cả ngọn đồi vàng cho con sư tử có bộ lông cứng như áo giáp."
            }
        },
        {
            id: "s5",
            slug: "olive-club",
            theme: "light",
            align: "right",
            restP: 0.488,
            layers: {
                scene: "assets/layers/s5-scene.webp",
                mid: "assets/layers/s5-mid.webp",
                near: "assets/layers/s5-near.webp"
            },
            transition: { type: "wipe-lr", wipe: "assets/layers/w-trunk.webp", start: 0.528, end: 0.560 },
            en: {
                label: "The Olive Grove",
                headline: "Carved From a Wild Olive Tree",
                body: "Knowing ordinary spears might snap against the beast, Hercules gripped a wild olive tree growing beside the foothills and pulled it up by the roots. With steady hands, he shaped the knotted wood into a heavy club to carry alongside his bow and arrows."
            },
            vi: {
                label: "Rừng Ô-Liu Hoang",
                headline: "Đẽo Chùy Từ Cây Ô-Liu Rừng",
                body: "Biết rằng giáo mác thường sẽ gãy vụn trước con mãnh thú, Hercules nắm lấy một cây ô-liu dại mọc bên sườn đồi và nhổ bật cả gốc. Bằng đôi tay vững vàng, chàng đẽo thân gỗ sần sùi thành chiếc chùy nặng trịch mang theo bên cung tên."
            }
        },
        {
            id: "s6",
            slug: "lion-roar",
            theme: "light",
            align: "left-high",
            restP: 0.600,
            layers: {
                scene: "assets/layers/s6-scene.webp",
                mid: "assets/layers/s6-mid.webp",
                near: "assets/layers/s6-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.640, end: 0.672 },
            en: {
                label: "The Canyon Ridge",
                headline: "A Roar That Shook the Canyon",
                body: "At dusk, a deafening roar echoed off the limestone cliffs as the Nemean Lion stepped onto a high ridge. Twice the size of any normal lion, its golden mane shimmered like hammered bronze under the fading sun."
            },
            vi: {
                label: "Sườn Núi Đá Vôi",
                headline: "Tiếng Gầm Rung Chuyển Hẻm Núi",
                body: "Lúc hoàng hôn buông xuống, một tiếng gầm vang dội dội vào vách đá vôi khi Sư Tử Nemea bước ra trên mỏm núi cao. To lớn gấp đôi sư tử thường, bờm vàng của nó lấp lánh như đồng thau rèn dưới ánh nắng tà."
            }
        },
        {
            id: "s7",
            slug: "arrows",
            theme: "light",
            align: "upper-left-compact",
            restP: 0.712,
            layers: {
                scene: "assets/layers/s7-scene.webp",
                mid: "assets/layers/s7-mid.webp",
                near: "assets/layers/s7-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/w-rock.webp", start: 0.752, end: 0.784 },
            en: {
                label: "Arrows Deflected",
                headline: "Bronze Arrows Bounce Like Dry Twigs",
                body: "Hercules notched his sharpest arrows and loosed them straight at the charging beast. Every bronze point bent flat and sparked harmlessly off the lion's magical hide."
            },
            vi: {
                label: "Mưa Tên Bật Ngược",
                headline: "Mũi Tên Đồng Gãy Như Cành Khô",
                body: "Hercules kéo căng cung, bắn những mũi tên sắc nhất thẳng vào con thú đang lao tới. Mọi đầu tên đồng đều bị bẻ cong và tóe lửa vô hại trên lớp lông phép thuật."
            }
        },
        {
            id: "s8",
            slug: "cave-trap",
            theme: "light",
            align: "right-cave",
            restP: 0.824,
            layers: {
                scene: "assets/layers/s8-scene.webp",
                mid: "assets/layers/s8-mid.webp",
                near: "assets/layers/s8-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/w-ledge.webp", start: 0.864, end: 0.896 },
            en: {
                label: "The Twin-Mouthed Cave",
                headline: "Sealing One Door to Win by Strength",
                body: "When his olive club only stunned the creature, Hercules chased it into a mountain cave with two exits and heaved a massive boulder across one archway. Trapped inside the single passage, the hero dropped his weapons and won a fearless wrestling match by pure strength."
            },
            vi: {
                label: "Hang Núi Hai Cửa",
                headline: "Bịt Một Cửa Hang Để Đấu Sức",
                body: "Khi cây chùy gỗ chỉ làm con thú choáng váng, Hercules dồn nó vào hang núi hai lối ra và vác tảng đá lớn lấp kín một cửa. Bị kẹt trong lối đi độc đạo, chàng buông vũ khí và dùng đôi tay trần quật ngã mãnh thú bằng sức mạnh thuần túy."
            }
        },
        {
            id: "s9",
            slug: "finale",
            theme: "light",
            align: "finale",
            restP: 0.955,
            layers: {
                scene: "assets/layers/s9-scene.webp",
                mid: "assets/layers/s9-mid.webp",
                near: "assets/layers/s9-near.webp"
            },
            transition: null,
            en: {
                label: "The Golden Cloak",
                headline: "Wearing the Armor Nothing Could Pierce",
                body: "Using the lion's own razor-sharp claws, the only tool hard enough to cut its magical fur, Hercules fashioned an invincible golden cloak. Returning toward Mycenae at sunset, he wore the trophy that would protect him through eleven more legendary labors."
            },
            vi: {
                label: "Áo Choàng Bất Hoại",
                headline: "Khoác Tấm Giáp Không Gì Xuyên Thủng",
                body: "Dùng chính bộ móng vuốt sắc lẹm của con sư tử, thứ duy nhất đủ cứng để cắt lớp lông thần kỳ, Hercules may thành chiếc áo choàng vàng bất khả xâm phạm. Trên đường trở về Mycenae lúc hoàng hôn, chàng khoác chiến lợi phẩm sẽ bảo vệ mình qua mười một chiến công tiếp theo."
            }
        }
    ],
    fieldGuide: {
        en: [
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
        ],
        vi: [
            {
                title: "Vì Sao Không Vũ Khí Nào Cắt Được Bộ Lông",
                text: "Trong thần thoại Hy Lạp, bộ lông vàng của Sư Tử Nemea được yểm phép khiến kiếm đồng, giáo và mũi tên đều bật ngược lại. Chỉ chính móng vuốt của nó mới đủ sắc để rạch tấm da này."
            },
            {
                title: "Trang Bị Đặc Trưng Của Hercules",
                text: "Hercules tự đẽo cây chùy gỗ nổi tiếng từ một cây ô-liu hoang tại Nemea. Sau chiến thắng đầu tiên này, họa sĩ gốm Hy Lạp cổ đại hầu như luôn vẽ chàng khoác mũ và áo choàng lông sư tử vàng."
            },
            {
                title: "Thung Lũng Nemea Ngày Nay",
                text: "Nemea là một thung lũng có thật ở miền nam Hy Lạp, bao quanh bởi những đồi đá vôi và vườn nho trải dài. Du khách ngày nay vẫn có thể tham quan sân vận động và phế tích đền cổ tại đây."
            },
            {
                title: "Mẹo Điều Khiển Bằng Bàn Phím",
                text: "Cuộn chuột nhẹ nhàng theo tốc độ của bạn, hoặc nhấn Phím Xuống, Page Down hay Phím Cách để chuyển từng cảnh. Nhấn Phím Lên hoặc Home bất kỳ lúc nào để quay lại."
            }
        ]
    }
};
