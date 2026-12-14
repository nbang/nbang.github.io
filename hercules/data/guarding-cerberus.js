window.HERCULES_LABOR = {
    id: "guarding-cerberus",
    prevLaborId: "apples-of-hesperides",
    nextLaborId: null,
    meta: {
        en: {
            pageTitle: "Hercules: Guarding Cerberus",
            pageDescription: "An interactive 2.5D parallax adventure through Hercules's twelfth and final great labor: Guarding Cerberus, in English and Vietnamese.",
            coverTitle: "HERCULES",
            laborTitle: "Guarding Cerberus"
        },
        vi: {
            pageTitle: "Hercules: Thuần Phục Chó Ba Đầu Cerberus",
            pageDescription: "Hành trình 2.5D tương tác kể về chiến công thứ mười hai—kỳ công cuối cùng của Hercules: Thuần Phục Chó Ba Đầu Cerberus, dành cho độc giả nhỏ tuổi 10-13.",
            coverTitle: "HERCULES",
            laborTitle: "Thuần Phục Chó Ba Đầu Cerberus"
        }
    },
    scenes: [
        {
            id: "d1",
            slug: "cover",
            theme: "light",
            align: "cover-hind",
            restP: 0.0,
            readingP: 0.045,
            layers: {
                scene: "assets/layers/cerberus/d1-scene.webp",
                mid: "assets/layers/cerberus/d1-mid.webp",
                near: "assets/layers/cerberus/d1-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.080, end: 0.112 },
            en: {
                label: "Gates of the Underworld",
                headline: "The Twelfth Great Labor: Guarding Cerberus",
                body: "King Eurystheus saved the hardest challenge for last: walk unarmed into Hades's misty kingdom and lead out his giant three-headed hound."
            },
            vi: {
                label: "Cổng Thành Địa Phủ",
                headline: "Chiến Công Thứ Mười Hai: Chó Ba Đầu Cerberus",
                body: "Vua Eurystheus giữ thử thách khó nhất cho chặng cuối: bước xuống vương quốc sương mù tay không tấc sắt để dắt chú chó khổng lồ ba đầu trở lên mặt đất."
            }
        },
        {
            id: "d2",
            slug: "taenarum-descent",
            theme: "light",
            align: "left-narrow",
            restP: 0.150,
            layers: {
                scene: "assets/layers/cerberus/d2-scene.webp",
                mid: "assets/layers/cerberus/d2-mid.webp",
                near: "assets/layers/cerberus/d2-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/cerberus/w-obsidian-pillar.webp", start: 0.192, end: 0.224 },
            en: {
                label: "Guides Through the Mist",
                headline: "Athena and Hermes Light the Cave Path",
                body: "Hercules didn't walk into the dark caverns of Cape Taenarum alone. Swift Hermes lifted his golden winged staff while Athena's wise owl glided ahead through cool blue mist, lighting crystal steps downward."
            },
            vi: {
                label: "Những Người Dẫn Đường",
                headline: "Thần Hermes Và Cú Của Athena Soi Lối Hang Sâu",
                body: "Hercules không bước xuống hang sâu Taenarum một mình. Thần Hermes giơ cao cây trượng vàng có cánh cùng chú cú thông thái của nữ thần Athena bay dẫn đường qua làn sương lam dịu."
            }
        },
        {
            id: "d3",
            slug: "crossing-styx",
            theme: "light",
            align: "right-cave",
            restP: 0.264,
            layers: {
                scene: "assets/layers/cerberus/d3-scene.webp",
                mid: "assets/layers/cerberus/d3-mid.webp",
                near: "assets/layers/cerberus/d3-near.webp"
            },
            transition: {
                type: "doors",
                left: "assets/layers/cerberus/w-hades-left.webp",
                right: "assets/layers/cerberus/w-hades-right.webp",
                start: 0.304,
                end: 0.336
            },
            en: {
                label: "The Lantern River",
                headline: "Ferryman Charon Rows Across Calm Silver Waters",
                body: "Waiting quietly beside glowing cavern lanterns at the River Styx, tall hooded ferryman Charon leaned upon his long oak oar. Recognizing the steady resolve in Hercules's eyes, he ferried the living hero smoothly toward Hades's distant obsidian palace."
            },
            vi: {
                label: "Dòng Sông Đèn Lồng",
                headline: "Người Chèo Đò Charon Đưa Chàng Sang Sông",
                body: "Bên bờ sông Styx phản chiếu ánh đèn hang lấp lánh, người lái đò Charon nhận ra bản lĩnh chân thành của Hercules liền nhẹ nhàng khua mái chèo đưa chàng tiến về lâu đài đá đen phương xa."
            }
        },
        {
            id: "d4",
            slug: "hades-audience",
            theme: "light",
            align: "left-narrow",
            restP: 0.376,
            layers: {
                scene: "assets/layers/cerberus/d4-scene.webp",
                mid: "assets/layers/cerberus/d4-mid.webp",
                near: "assets/layers/cerberus/d4-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/cerberus/w-mist-wall.webp", start: 0.416, end: 0.448 },
            en: {
                label: "Asking Permission",
                headline: "King Hades Sets One Fair Condition",
                body: "Instead of sneaking around the jewel-lit obsidian throne room, Hercules bowed politely to King Hades and Queen Persephone. Hades agreed to let his loyal three-headed hound go—only if Hercules tamed Cerberus cleanly using bare hands alone."
            },
            vi: {
                label: "Lời Xin Phép Đường Hoàng",
                headline: "Thần Hades Đưa Ra Một Điều Kiện Công Bằng",
                body: "Thay vì lén lút, Hercules trang trọng cúi chào vua Hades và hoàng hậu Persephone giữa cung điện ngọc thạch. Thần Hades gật đầu đồng ý—với điều kiện chàng chỉ được khuất phục Cerberus bằng tay không, không gây thương tích."
            }
        },
        {
            id: "d5",
            slug: "empty-hands",
            theme: "light",
            align: "left-narrow",
            restP: 0.488,
            layers: {
                scene: "assets/layers/cerberus/d5-scene.webp",
                mid: "assets/layers/cerberus/d5-mid.webp",
                near: "assets/layers/cerberus/d5-near.webp"
            },
            transition: { type: "wipe-lr", wipe: "assets/layers/cerberus/w-cavern-arch.webp", start: 0.528, end: 0.560 },
            en: {
                label: "True Courage Unarmed",
                headline: "Setting Aside Club and Bow Beside the Pillar",
                body: "True to his word, Hercules leaned his gnarled olive club and wooden quiver gently against an obsidian stone plinth. Clad only in his golden lion-pelt armor, he stepped onto the torchlit courtyard facing towering Cerberus calmly."
            },
            vi: {
                label: "Dũng Khí Tay Không",
                headline: "Gác Chùy Gỗ Và Cung Tên Bên Cột Đá",
                body: "Giữ trọn lời hứa, Hercules đặt cây chùy gỗ và bao tên dựa gọn vào cột đá. Chỉ khoác tấm da sư tử vàng quen thuộc, chàng bình tĩnh bước ra khoảng sân ánh đuốc đối diện chú chó khổng lồ ba đầu."
            }
        },
        {
            id: "d6",
            slug: "gentle-hold",
            theme: "light",
            align: "upper-left-compact",
            restP: 0.600,
            layers: {
                scene: "assets/layers/cerberus/d6-scene.webp",
                mid: "assets/layers/cerberus/d6-mid.webp",
                near: "assets/layers/cerberus/d6-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.640, end: 0.672 },
            en: {
                label: "Steady Embrace",
                headline: "Holding Three Playful Heads Calmly Without Harm",
                body: "Ducking deftly beneath three booming barks, Hercules wrapped both strong arms smoothly around the giant hound's furry shoulders and locked his hands—holding steady with gentle strength until Cerberus realized his lion-cloak friend meant zero harm."
            },
            vi: {
                label: "Cái Ôm Kiên Định",
                headline: "Ôm Chặt Đầy Dịu Dàng Mà Không Làm Đau Chú Chó",
                body: "Nhanh nhẹn lách qua tiếng sủa vang rền của cả ba chiếc đầu, Hercules vòng đôi tay vững chãi ôm gọn bờ vai rậm lông của Cerberus và giữ yên thế cân bằng cho đến khi chú chó khổng lồ thôi vùng vẫy."
            }
        },
        {
            id: "d7",
            slug: "tamed-giant",
            theme: "light",
            align: "right-cliff",
            restP: 0.712,
            layers: {
                scene: "assets/layers/cerberus/d7-scene.webp",
                mid: "assets/layers/cerberus/d7-mid.webp",
                near: "assets/layers/cerberus/d7-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/cerberus/w-obsidian-pillar.webp", start: 0.752, end: 0.784 },
            en: {
                label: "Respect Between Legends",
                headline: "Three Tails, Three Heads—One Quiet Walk Upward",
                body: "Even mythical watchdogs respect fairness! Sitting obediently beside the hero as all three heads tilted curiously together, giant Cerberus accepted a sturdy woven leather lead and trotted peacefully behind Hercules toward the stairways of dawn."
            },
            vi: {
                label: "Tình Bạn Giữa Hai Huyền Thoại",
                headline: "Ba Chiếc Đầu Nghiêng Nghe Lời Dẫn Đường",
                body: "Ngay cả thần khuyển gác cổng cũng nể phục sự công bằng! Ngồi ngoan ngoãn khi cả ba đầu cùng nghiêng tai lắng nghe, Cerberus vui vẻ để Hercules đeo dây da rồi bước theo chàng hướng về bậc thang bình minh."
            }
        },
        {
            id: "d8",
            slug: "sunlight-climb",
            theme: "light",
            align: "left-narrow",
            restP: 0.824,
            layers: {
                scene: "assets/layers/cerberus/d8-scene.webp",
                mid: "assets/layers/cerberus/d8-mid.webp",
                near: "assets/layers/cerberus/d8-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/cerberus/w-mist-wall.webp", start: 0.864, end: 0.896 },
            en: {
                label: "Into Golden Morning",
                headline: "Emerging Together Into Fresh Greek Sunlight",
                body: "Stepping out of misty cave arches into dazzling Peloponnesian sunshine, three giant hounds blinked playfully at bright butterflies and olive blossoms while Hercules raised his shield arm skyward in proud triumph."
            },
            vi: {
                label: "Bước Ra Nắng Mai",
                headline: "Cùng Nhau Đón Ánh Bình Minh Hy Lạp",
                body: "Rời khỏi vòm hang sương khói ra giữa nắng vàng rực rỡ của đất trời Hy Lạp, cả ba chiếc đầu của Cerberus thích thú ngắm hoa ô liu trong gió sớm bên bước chân hiên ngang của người anh hùng."
            }
        },
        {
            id: "d9",
            slug: "finale",
            theme: "light",
            align: "finale-hind",
            restP: 0.955,
            layers: {
                scene: "assets/layers/cerberus/d9-scene.webp",
                mid: "assets/layers/cerberus/d9-mid.webp",
                near: "assets/layers/cerberus/d9-near.webp"
            },
            transition: null,
            en: {
                label: "All Twelve Labors Complete",
                headline: "Twelve Seals Shining—Hercules Walks Free!",
                body: "When polite Cerberus wagged cheerfully atop Mycenae's sunlit courtyard, startled King Eurystheus popped right back into his favorite bronze jar and cried: 'Twelve out of twelve! Take the kind dog safely home to Hades—you are free forever!'"
            },
            vi: {
                label: "Trọn Vẹn Mười Hai Chiến Công",
                headline: "Đủ Mười Hai Dấu Triện—Huyền Thoại Hoàn Thành!",
                body: "Thấy chú chó khổng lồ ba đầu ngoan ngoãn vẫy đuôi trên sân điện Mycenae, vua Eurystheus giật mình chui tọt vào chiếc vò đồng quen thuộc mà reo lên: 'Đủ cả mười hai kỳ công rồi! Mau đưa bạn chó về với thần Hades—từ nay ngươi hoàn toàn tự do!'"
            }
        }
    ],
    fieldGuide: {
        en: [
            {
                title: "Respecting Rules & Promises",
                text: "Instead of sneaking in or breaking a promise, Hercules asked Hades honestly, kept weapons aside, and gently escorted Cerberus right back home when his test ended."
            },
            {
                title: "What Does 'Cerberus' Mean?",
                text: "Scholars trace Cerberus (Kerberos) to ancient Greek words hinting at 'spotted' or 'guardian dog'—a bright reminder that myths loved faithful animal companions!"
            },
            {
                title: "Twelve Labors Complete",
                text: "From the Nemean Lion's golden pelt to holding the starry sky and returning Cerberus cleanly, Hercules finished all twelve challenges using courage, wit, and kindness."
            },
            {
                title: "Keyboard & Language Tips",
                text: "Use the EN / VI button at the top right anytime to switch languages without losing your place, or press Down Arrow, Page Down, or Space to step between chapters."
            }
        ],
        vi: [
            {
                title: "Tôn Trọng Luật Lệ & Lời Hứa",
                text: "Thay vì lén lút hay dùng vũ lực, Hercules thẳng thắn xin phép thần Hades, cất vũ khí đúng hẹn và đưa Cerberus trở về an toàn sau khi vua Eurystheus kiểm chứng xong."
            },
            {
                title: "Ý Nghĩa Tên Gọi Cerberus",
                text: "Tên Cerberus (Kerberos) trong tiếng Hy Lạp cổ mang nghĩa 'chú chó đốm' hay 'người bạn canh gác trung thành'—biểu tượng của sự gắn bó giữa người anh hùng và muôn loài."
            },
            {
                title: "Khép Lại Hành Trình 12 Chiến Công",
                text: "Từ bộ da Sư Tử Nemea vàng rực, đôi lần nâng cả bầu trời cho tới cái ôm thuần phục Cerberus, Hercules đã khép lại trọn vẹn cả 12 kỳ công bằng lòng dũng cảm, trí tuệ và sự nhân hậu."
            },
            {
                title: "Mẹo Đọc Song Ngữ & Phím Tắt",
                text: "Nhấn nút EN / VI ở góc trên bên phải bất kỳ lúc nào để đổi ngôn ngữ ngay tại trang đang đọc, hoặc nhấn Phím Xuống, Page Down hay Phím Cách để sang cảnh tiếp theo."
            }
        ]
    }
};
