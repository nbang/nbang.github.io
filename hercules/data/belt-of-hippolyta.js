window.HERCULES_LABOR = {
    id: "belt-of-hippolyta",
    prevLaborId: "mares-of-diomedes",
    nextLaborId: "cattle-of-geryon",
    meta: {
        en: {
            pageTitle: "Hercules: The Belt of Hippolyta",
            pageDescription: "An interactive 2.5D parallax adventure through Hercules's ninth great labor: The Belt of Hippolyta, in English and Vietnamese.",
            coverTitle: "HERCULES",
            laborTitle: "The Belt of Hippolyta"
        },
        vi: {
            pageTitle: "Hercules: Thắt Lưng Vàng Của Hippolyta",
            pageDescription: "Hành trình 2.5D tương tác kể về chiến công thứ chín của Hercules: Thắt Lưng Vàng Của Hippolyta, dành cho độc giả nhỏ tuổi 10-13.",
            coverTitle: "HERCULES",
            laborTitle: "Thắt Lưng Vàng Của Hippolyta"
        }
    },
    scenes: [
        {
            id: "g1",
            slug: "cover",
            theme: "light",
            align: "cover-hind",
            restP: 0.0,
            readingP: 0.045,
            layers: {
                scene: "assets/layers/hippolyta/g1-scene.webp",
                mid: "assets/layers/hippolyta/g1-mid.webp",
                near: "assets/layers/hippolyta/g1-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.080, end: 0.112 },
            en: {
                label: "Themiscyra Citadel",
                headline: "The Ninth Great Labor: The Belt of Hippolyta",
                body: "A gleaming golden belt won at first through honest friendship—until a jealous goddess spread rumors and tested true honor."
            },
            vi: {
                label: "Thành Citadel Themiscyra",
                headline: "Chiến Công Thứ Chín: Thắt Lưng Vàng Của Hippolyta",
                body: "Chiếc thắt lưng vàng rực rỡ ban đầu được trao bằng tình hữu nghị chân thành—trước khi lời đồn thổi của nữ thần Hera thử thách danh dự đôi bên."
            }
        },
        {
            id: "g2",
            slug: "admete-wish",
            theme: "light",
            align: "left-narrow",
            restP: 0.150,
            layers: {
                scene: "assets/layers/hippolyta/g2-scene.webp",
                mid: "assets/layers/hippolyta/g2-mid.webp",
                near: "assets/layers/hippolyta/g2-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/hippolyta/w-cedar-column.webp", start: 0.192, end: 0.224 },
            en: {
                label: "A Royal Request",
                headline: "Princess Admete Desires a Legendary Sash",
                body: "Back in Mycenae's breezy gallery, young Princess Admete pointed to a painted jar showing Queen Hippolyta's radiant golden war belt. King Eurystheus ordered Hercules to sail all the way to the Black Sea coast and bring the royal treasure home."
            },
            vi: {
                label: "Yêu Cầu Hoàng Gia",
                headline: "Công Chúa Admete Ao Ước Báu Vật Phương Xa",
                body: "Tại hành lang cung điện Mycenae, công chúa Admete chỉ vào hình vẽ chiếc thắt lưng vàng lấp lánh của nữ hoàng Hippolyta trên chiếc bình gốm cổ. Vua Eurystheus liền ra lệnh cho Hercules vượt Biển Đen mang báu vật ấy về."
            }
        },
        {
            id: "g3",
            slug: "sea-straits",
            theme: "light",
            align: "right-cave",
            restP: 0.264,
            layers: {
                scene: "assets/layers/hippolyta/g3-scene.webp",
                mid: "assets/layers/hippolyta/g3-mid.webp",
                near: "assets/layers/hippolyta/g3-near.webp"
            },
            transition: {
                type: "doors",
                left: "assets/layers/hippolyta/w-shields-left.webp",
                right: "assets/layers/hippolyta/w-shields-right.webp",
                start: 0.304,
                end: 0.336
            },
            en: {
                label: "Voyage to the Black Sea",
                headline: "Through Narrow Straits With Courageous Friends",
                body: "Unlike his lone forest hunts, Hercules gathered loyal shipmates for the long journey past tall basalt straits into the Azure Black Sea. Together they steered steadily eastward toward Themiscyra, city of the fearless Amazon riders."
            },
            vi: {
                label: "Vượt Eo Biển Đen",
                headline: "Cùng Bạn Bè Vượt Sóng Tới Vương Quốc Amazon",
                body: "Khác với những chuyến đi đơn độc trước đây, Hercules tụ họp các thủy thủ quả cảm vượt qua eo biển đá dựng tiến vào Biển Đen xanh thẳm, hướng thẳng về thành phố Themiscyra của các nữ chiến binh Amazon."
            }
        },
        {
            id: "g4",
            slug: "peaceful-harbor",
            theme: "light",
            align: "left-narrow",
            restP: 0.376,
            layers: {
                scene: "assets/layers/hippolyta/g4-scene.webp",
                mid: "assets/layers/hippolyta/g4-mid.webp",
                near: "assets/layers/hippolyta/g4-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/hippolyta/w-sea-wall.webp", start: 0.416, end: 0.448 },
            en: {
                label: "Harbor of Themiscyra",
                headline: "A Peaceful Greeting Instead of Battle",
                body: "Stepping onto Themiscyra's sunlit marble quay, Hercules kept his heavy club lowered calmly by his side and spoke honestly of his quest. Impressed by his openness, proud Amazon riders guided the hero politely up toward Queen Hippolyta's cedar terrace."
            },
            vi: {
                label: "Bến Cảng Themiscyra",
                headline: "Lời Chào Hòa Bình Thay Cho Gươm Đao",
                body: "Bước xuống cầu cảng đá cẩm thạch ngập nắng, Hercules hạ nhẹ cây chùy gỗ và chân thành bày tỏ mục đích chuyến đi. Cảm mến thái độ ngay thẳng ấy, các nữ kỵ sĩ Amazon lịch thiệp dẫn chàng lên gặp nữ hoàng Hippolyta."
            }
        },
        {
            id: "g5",
            slug: "gift-of-honor",
            theme: "light",
            align: "left-narrow",
            restP: 0.488,
            layers: {
                scene: "assets/layers/hippolyta/g5-scene.webp",
                mid: "assets/layers/hippolyta/g5-mid.webp",
                near: "assets/layers/hippolyta/g5-near.webp"
            },
            transition: { type: "wipe-lr", wipe: "assets/layers/hippolyta/w-citadel-pillar.webp", start: 0.528, end: 0.560 },
            en: {
                label: "Respect Shared",
                headline: "A Queen Gladly Offers Her Golden Belt",
                body: "Queen Hippolyta admired Hercules's courage and honesty—qualities every Amazon prized above gold. Smiling warmly in the cedar garden, she unclasped her sun-medallion war belt willingly as a true token of peace between two kingdoms."
            },
            vi: {
                label: "Trọng Nhau Bằng Danh Dự",
                headline: "Nữ Hoàng Vui Lòng Tặng Chiếc Thắt Lưng Vàng",
                body: "Nữ hoàng Hippolyta khâm phục sự dũng cảm và thật thà của Hercules—những phẩm chất được người Amazon trân quý hơn vàng bạc. Nàng mỉm cười tháo chiếc thắt lưng mặt trời trao tặng làm biểu tượng tình bạn giữa hai vương quốc."
            }
        },
        {
            id: "g6",
            slug: "rumor-whisper",
            theme: "light",
            align: "upper-left-compact",
            restP: 0.600,
            layers: {
                scene: "assets/layers/hippolyta/g6-scene.webp",
                mid: "assets/layers/hippolyta/g6-mid.webp",
                near: "assets/layers/hippolyta/g6-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.640, end: 0.672 },
            en: {
                label: "A Trick of Rumor",
                headline: "Disguised Hera Whispers False Alarm",
                body: "Not wanting an easy peaceful victory, jealous goddess Hera disguised herself as an Amazon sentry and whispered false rumors that the visitors were stealing the queen. Startled guards blew bronze horns and rushed toward the harbor steps."
            },
            vi: {
                label: "Lời Đồn Hiểu Lầm",
                headline: "Nữ Thần Hera Gieo Rắc Tin Giả Gây Náo Loạn",
                body: "Không muốn Hercules chiến thắng quá êm đẹp, nữ thần Hera cải trang thành lính gác rồi phao tin giả rằng đoàn khách đang định bắt giữ nữ hoàng. Tiếng tù và đồng vang lên khiến đội cận vệ hốt hoảng ùa xuống bến cảng."
            }
        },
        {
            id: "g7",
            slug: "clean-escape",
            theme: "light",
            align: "right-cliff",
            restP: 0.712,
            layers: {
                scene: "assets/layers/hippolyta/g7-scene.webp",
                mid: "assets/layers/hippolyta/g7-mid.webp",
                near: "assets/layers/hippolyta/g7-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/hippolyta/w-cedar-column.webp", start: 0.752, end: 0.784 },
            en: {
                label: "Harbor Skirmish",
                headline: "Defending the Pier Without Harming Friends",
                body: "Caught in the sudden misunderstanding, Hercules tucked the shining golden belt safely in his hand and used his olive club solely to parry wooden spears cleanly aside—protecting his shipmates cleanly back onto the waiting galley."
            },
            vi: {
                label: "Rút Lui Trong Danh Dự",
                headline: "Gạt Ngọn Giáo Mà Không Làm Hại Ai",
                body: "Giữa cơn hiểu lầm bất ngờ, Hercules giữ chặt chiếc thắt lưng vàng một bên tay và chỉ dùng cây chùy gỗ khéo léo gạt đỡ những mũi giáo lao tới, mở đường an toàn đưa toàn bộ thủy thủ đoàn trở lại mạn thuyền."
            }
        },
        {
            id: "g8",
            slug: "salute-sea",
            theme: "light",
            align: "left-narrow",
            restP: 0.824,
            layers: {
                scene: "assets/layers/hippolyta/g8-scene.webp",
                mid: "assets/layers/hippolyta/g8-mid.webp",
                near: "assets/layers/hippolyta/g8-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/hippolyta/w-sea-wall.webp", start: 0.864, end: 0.896 },
            en: {
                label: "Peaceful Salute",
                headline: "Honor Kept Across the Open Waves",
                body: "Once morning wind caught the sails across azure swells, Hercules raised the golden belt gently toward the receding white cliffs of Themiscyra in silent farewell—never forgetting that Queen Hippolyta had chosen trust first."
            },
            vi: {
                label: "Lời Chào Trên Sóng Biếc",
                headline: "Giữ Trọn Lòng Kính Trọng Giữa Trùng Khơi",
                body: "Khi gió sớm căng buồm đưa con thuyền ra biển lớn, Hercules nâng nhẹ chiếc thắt lưng vàng hướng về vách đá Themiscyra xa dần như lời tạ từ đầy trân trọng—luôn nhớ tấm lòng hào hiệp của nữ hoàng Hippolyta."
            }
        },
        {
            id: "g9",
            slug: "finale",
            theme: "light",
            align: "finale-hind",
            restP: 0.955,
            layers: {
                scene: "assets/layers/hippolyta/g9-scene.webp",
                mid: "assets/layers/hippolyta/g9-mid.webp",
                near: "assets/layers/hippolyta/g9-near.webp"
            },
            transition: null,
            en: {
                label: "Nine Seals Complete",
                headline: "Three Legendary Adventures Still Remain",
                body: "Back at Mycenae's sunlit courtyard, Princess Admete beamed as Hercules placed the radiant belt into her hands while King Eurystheus counted nine stamped royal seals along his scroll—three great trials left at the very ends of the world!"
            },
            vi: {
                label: "Chín Dấu Triện Hoàn Thành",
                headline: "Ba Thử Thách Huyền Thoại Cuối Cùng Đang Chờ",
                body: "Trở về sân điện Mycenae rực nắng, công chúa Admete rạng rỡ đón nhận chiếc thắt lưng vàng óng ánh trong lúc vua Eurystheus đếm đủ chín dấu triện trên cuộn giấy—chỉ còn ba kỳ công cuối cùng nơi tận cùng thế giới!"
            }
        }
    ],
    fieldGuide: {
        en: [
            {
                title: "Words First, Courage Always",
                text: "Hercules showed diplomacy could earn an impossible prize peacefully—and Hera's disguised whisper reminds young readers how fast false rumors cause trouble."
            },
            {
                title: "The Amazons of the Black Sea",
                text: "Greek storytellers placed the Amazon homeland of Themiscyra along the southern Black Sea coast (near modern northern Turkey), celebrated for skilled horseback archers."
            },
            {
                title: "What Was a War Belt (Zoster)?",
                text: "In ancient Greece, a royal golden zoster wasn't just jewelry—it was a bronze-or-gold-plated ceremonial belt symbolizing leadership, courage, and honor."
            },
            {
                title: "Keyboard & Language Tips",
                text: "Use the EN / VI button at the top right anytime to switch languages without losing your place, or press Down Arrow, Page Down, or Space to step between chapters."
            }
        ],
        vi: [
            {
                title: "Đối Thoại Trước, Dũng Cảm Luôn Còn",
                text: "Hercules cho thấy sự chân thành giúp giành được báu vật trong hòa bình—và tin đồn giả của Hera là lời nhắc nhở đừng vội tin lời đồn khi chưa kiểm chứng."
            },
            {
                title: "Vương Quốc Amazon Bên Biển Đen",
                text: "Các sử thi Hy Lạp đặt kinh đô Themiscyra của người Amazon dọc bờ nam Biển Đen (nay thuộc miền bắc Thổ Nhĩ Kỳ), nơi nổi tiếng với những nữ kỵ sĩ bắn cung tài ba."
            },
            {
                title: "Chiếc Thắt Lưng Hoàng Gia Zoster",
                text: "Thời Hy Lạp cổ, chiếc thắt lưng vàng (zoster) không chỉ là trang sức mà còn là biểu tượng cao quý của bản lĩnh lãnh đạo và danh dự."
            },
            {
                title: "Mẹo Đọc Song Ngữ & Phím Tắt",
                text: "Nhấn nút EN / VI ở góc trên bên phải bất kỳ lúc nào để đổi ngôn ngữ ngay tại trang đang đọc, hoặc nhấn Phím Xuống, Page Down hay Phím Cách để sang cảnh tiếp theo."
            }
        ]
    }
};
