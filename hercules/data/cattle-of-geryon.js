window.HERCULES_LABOR = {
    id: "cattle-of-geryon",
    prevLaborId: "belt-of-hippolyta",
    nextLaborId: "apples-of-hesperides",
    meta: {
        en: {
            pageTitle: "Hercules: The Cattle of Geryon",
            pageDescription: "An interactive 2.5D parallax adventure through Hercules's tenth great labor: The Cattle of Geryon, in English and Vietnamese.",
            coverTitle: "HERCULES",
            laborTitle: "The Cattle of Geryon"
        },
        vi: {
            pageTitle: "Hercules: Đàn Bò Đỏ Của Geryon",
            pageDescription: "Hành trình 2.5D tương tác kể về chiến công thứ mười của Hercules: Đàn Bò Đỏ Của Geryon, dành cho độc giả nhỏ tuổi 10-13.",
            coverTitle: "HERCULES",
            laborTitle: "Đàn Bò Đỏ Của Geryon"
        }
    },
    scenes: [
        {
            id: "r1",
            slug: "cover",
            theme: "light",
            align: "cover-hind",
            restP: 0.0,
            readingP: 0.045,
            layers: {
                scene: "assets/layers/geryon/r1-scene.webp",
                mid: "assets/layers/geryon/r1-mid.webp",
                near: "assets/layers/geryon/r1-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.080, end: 0.112 },
            en: {
                label: "Island of Erytheia",
                headline: "The Tenth Great Labor: The Cattle of Geryon",
                body: "Beyond the western sea where sunset stains the cliffs crimson waited radiant red cattle—guarded by a giant with three bodies."
            },
            vi: {
                label: "Đảo Hoàng Hôn Erytheia",
                headline: "Chiến Công Thứ Mười: Đàn Bò Đỏ Của Geryon",
                body: "Nơi chân trời phương Tây nhuộm sắc đỏ rực rỡ có đàn bò quý tỏa sáng—được canh giữ bởi người khổng lồ ba thân Geryon."
            }
        },
        {
            id: "r2",
            slug: "western-desert",
            theme: "light",
            align: "left-narrow",
            restP: 0.150,
            layers: {
                scene: "assets/layers/geryon/r2-scene.webp",
                mid: "assets/layers/geryon/r2-mid.webp",
                near: "assets/layers/geryon/r2-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/geryon/w-pillar-stone.webp", start: 0.192, end: 0.224 },
            en: {
                label: "Blazing Desert March",
                headline: "Two Standing Cliffs Mark the Edge of the Map",
                body: "Trekking across scorching western dunes for King Eurystheus's tenth quest, Hercules set two tall stone pillars overlooking the western strait before raising his bow playfully toward the midday sun."
            },
            vi: {
                label: "Băng Qua Sa Mạc Nắng Cháy",
                headline: "Dựng Hai Trụ Đá Nơi Eo Biển Phương Tây",
                body: "Băng qua những triền cát bỏng rát trong thử thách thứ mười, Hercules dựng hai trụ đá lớn bên eo biển tận cùng thế giới rồi ngẩng đầu nhìn vầng thái dương rực lửa giữa trưa."
            }
        },
        {
            id: "r3",
            slug: "golden-goblet",
            theme: "light",
            align: "right-cave",
            restP: 0.264,
            layers: {
                scene: "assets/layers/geryon/r3-scene.webp",
                mid: "assets/layers/geryon/r3-mid.webp",
                near: "assets/layers/geryon/r3-near.webp"
            },
            transition: {
                type: "doors",
                left: "assets/layers/geryon/w-gibraltar-left.webp",
                right: "assets/layers/geryon/w-gibraltar-right.webp",
                start: 0.304,
                end: 0.336
            },
            en: {
                label: "Gift of Helios",
                headline: "Sailing Ocean Waves Inside a Golden Cup",
                body: "Rather than taking offense at the bold traveler's grit, Sun God Helios admired Hercules's fearless spirit and lent him a gleaming golden goblet-boat wide enough to glide swiftly over rolling western swells to Erytheia."
            },
            vi: {
                label: "Món Quà Của Thần Mặt Trời",
                headline: "Vượt Đại Dương Trên Chiếc Thuyền Cốc Vàng",
                body: "Chẳng những không giận sự bạo dạn ấy, thần Mặt Trời Helios còn mến phục ý chí của Hercules và cho chàng mượn chiếc cốc vàng khổng lồ làm thuyền lướt sóng tới đảo Erytheia."
            }
        },
        {
            id: "r4",
            slug: "red-herd",
            theme: "light",
            align: "left-narrow",
            restP: 0.376,
            layers: {
                scene: "assets/layers/geryon/r4-scene.webp",
                mid: "assets/layers/geryon/r4-mid.webp",
                near: "assets/layers/geryon/r4-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/geryon/w-desert-wave.webp", start: 0.416, end: 0.448 },
            en: {
                label: "Sunset Meadow",
                headline: "Ruby-Coated Cattle Shining Like Evening Coals",
                body: "Mooring the golden cup safely inside a rocky cove, Hercules climbed wind-carved bluffs to spot Geryon's prized ruby-red cattle grazing peacefully along the bright sunset pastures below."
            },
            vi: {
                label: "Đồng Cỏ Ánh Tà Dương",
                headline: "Đàn Bò Đỏ Rực Lấp Lánh Giữa Hoàng Hôn",
                body: "Neo chiếc thuyền vàng gọn gàng trong vịnh đá, Hercules leo lên sườn dốc lộng gió và trông thấy đàn bò đỏ thắm quý giá đang thảnh thơi gặm cỏ trên thảo nguyên."
            }
        },
        {
            id: "r5",
            slug: "two-headed-orthrus",
            theme: "light",
            align: "left-narrow",
            restP: 0.488,
            layers: {
                scene: "assets/layers/geryon/r5-scene.webp",
                mid: "assets/layers/geryon/r5-mid.webp",
                near: "assets/layers/geryon/r5-near.webp"
            },
            transition: { type: "wipe-lr", wipe: "assets/layers/geryon/w-goblet-rim.webp", start: 0.528, end: 0.560 },
            en: {
                label: "Guard at the Gate",
                headline: "Outsmarting Two-Headed Hound Orthrus",
                body: "When Orthrus, the giant two-headed sheepdog, barked down the stone ridge, Hercules vaulted nimbly over a boulder and tapped the hound's heavy collar ring neatly with his olive club—sending Orthrus tumbling dazed into soft clover."
            },
            vi: {
                label: "Vượt Qua Cửa Ải",
                headline: "Nhanh Trí Vượt Chú Chó Hai Đầu Orthrus",
                body: "Khi chú chó khổng lồ hai đầu Orthrus sủa vang chạy xuống triền đá, Hercules nhanh nhẹn bật qua tảng đá lớn và gõ nhẹ cây chùy gỗ vào vòng cổ khiến nó lăn choáng trên thảm cỏ êm."
            }
        },
        {
            id: "r6",
            slug: "three-bodied-geryon",
            theme: "light",
            align: "upper-left-compact",
            restP: 0.600,
            layers: {
                scene: "assets/layers/geryon/r6-scene.webp",
                mid: "assets/layers/geryon/r6-mid.webp",
                near: "assets/layers/geryon/r6-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.640, end: 0.672 },
            en: {
                label: "Three Shields at Once",
                headline: "Precision Beats Triple Giant Strength",
                body: "Towering warrior Geryon marched onto the ridge raising three bronze shields above three joined torsos. Standing steady between mossy boulders, Hercules loosed one swift arrow cleanly through the wooden shield straps, knocking all three bronze shields tumbling down the slope."
            },
            vi: {
                label: "Ba Tấm Khiên Cùng Lúc",
                headline: "Sự Chính Xác Thắng Sức Mạnh Ba Thân",
                body: "Người khổng lồ Geryon vươn ba tấm khiên đồng cùng lúc bước ra chặn đường. Bình tĩnh đứng vững bên mỏm đá, Hercules bắn một mũi tên chuẩn xác làm đứt dây đeo, khiến cả ba chiếc khiên rơi lăn xuống dốc."
            }
        },
        {
            id: "r7",
            slug: "cup-crossing",
            theme: "light",
            align: "right-cliff",
            restP: 0.712,
            layers: {
                scene: "assets/layers/geryon/r7-scene.webp",
                mid: "assets/layers/geryon/r7-mid.webp",
                near: "assets/layers/geryon/r7-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/geryon/w-pillar-stone.webp", start: 0.752, end: 0.784 },
            en: {
                label: "Returning the Sun Boat",
                headline: "Keeping a Promise Across Golden Tides",
                body: "Guiding the calm crimson cattle gently into Helios's spacious golden vessel, Hercules ferried the whole herd smoothly back to shore—and carefully handed the gleaming sun goblet right back to Helios as promised."
            },
            vi: {
                label: "Trả Lại Thuyền Vàng",
                headline: "Giữ Trọn Lời Hứa Giữa Sóng Biển Hoàng Hôn",
                body: "Dẫn đàn bò đỏ ngoan ngoãn bước lên lòng chiếc cốc khổng lồ, Hercules đưa cả đàn vượt sóng trở về đất liền an toàn rồi trân trọng trao trả báu vật lại cho thần Mặt Trời Helios."
            }
        },
        {
            id: "r8",
            slug: "long-march-home",
            theme: "light",
            align: "left-narrow",
            restP: 0.824,
            layers: {
                scene: "assets/layers/geryon/r8-scene.webp",
                mid: "assets/layers/geryon/r8-mid.webp",
                near: "assets/layers/geryon/r8-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/geryon/w-desert-wave.webp", start: 0.864, end: 0.896 },
            en: {
                label: "Patience Across Continents",
                headline: "Droving Every Calf Safely Over Stone Bridges",
                body: "Herding hundreds of brisk calves across dusty mountain passes tested endurance more than any duel. Stepping steadily beside slow stragglers with his walking crook, Hercules kept every calf safe through wind and rain toward Greece."
            },
            vi: {
                label: "Hành Trình Qua Muôn Dặm Núi",
                headline: "Kiên Nhẫn Dẫn Từng Chú Bò Qua Cầu Đá",
                body: "Dẫn đàn bò đi qua biết bao đèo dốc và cầu đá đòi hỏi sự bền bỉ còn hơn cả những trận đấu sức. Hercules kiên nhẫn đi sau cùng chăm từng chú bò non trở về Hy Lạp bình an."
            }
        },
        {
            id: "r9",
            slug: "finale",
            theme: "light",
            align: "finale-hind",
            restP: 0.955,
            layers: {
                scene: "assets/layers/geryon/r9-scene.webp",
                mid: "assets/layers/geryon/r9-mid.webp",
                near: "assets/layers/geryon/r9-near.webp"
            },
            transition: null,
            en: {
                label: "Ten Seals Complete",
                headline: "Endurance Wins the Far Western Quest",
                body: "Inside Mycenae's twilight courtyard, ten red royal seals now shone upon Eurystheus's long scroll as glowing crimson cattle lowed peacefully along the high terrace—leaving only two final legends yet to come!"
            },
            vi: {
                label: "Mười Dấu Triện Hoàn Thành",
                headline: "Lòng Kiên Trì Chinh Phục Phương Tây Xa Xôi",
                body: "Tại sân thành Mycenae trong ánh chiều vàng, mười dấu triện son đã rạng ngời trên cuộn giấy hoàng gia bên đàn bò đỏ hiền hòa—chỉ còn hai thử thách huyền thoại cuối cùng!"
            }
        }
    ],
    fieldGuide: {
        en: [
            {
                title: "The Pillars of Hercules",
                text: "Ancient sailors called the steep rocky headlands framing the Strait of Gibraltar 'the Pillars of Hercules'—marking the gateway between the Mediterranean Sea and the wide Atlantic Ocean."
            },
            {
                title: "Helios's Golden Goblet",
                text: "Greek poets imagined Helios riding a fiery chariot westward by day, then drifting smoothly back eastward overnight inside a floating golden cup shaped like a lotus bowl."
            },
            {
                title: "Trustworthiness Matters",
                text: "Borrowing an extraordinary ship from Helios worked because Hercules always returned tools and gifts intact—proving heroes keep promises even on the longest journeys."
            },
            {
                title: "Keyboard & Language Tips",
                text: "Use the EN / VI button at the top right anytime to switch languages without losing your place, or press Down Arrow, Page Down, or Space to step between chapters."
            }
        ],
        vi: [
            {
                title: "Hai Trụ Đá Của Hercules",
                text: "Người xưa gọi hai mũi đá sừng sững hai bên eo biển Gibraltar là 'Hai Trụ Đá Hercules'—cánh cổng nối Địa Trung Hải với Đại Tây Dương bao la."
            },
            {
                title: "Chiếc Thuyền Cốc Vàng Của Helios",
                text: "Thần thoại Hy Lạp kể rằng ban ngày thần Helios đánh cỗ xe mặt trời sang phương Tây, rồi ban đêm ngồi chiếc cốc vàng trôi êm trở về phương Đông đón bình minh."
            },
            {
                title: "Giá Trị Của Chữ Tín",
                text: "Hercules mượn được báu vật của thần Mặt Trời và hoàn trả nguyên vẹn đúng hẹn—nhắc rằng người anh hùng luôn biết giữ lời hứa ngay cả sau chặng đường gian nan."
            },
            {
                title: "Mẹo Đọc Song Ngữ & Phím Tắt",
                text: "Nhấn nút EN / VI ở góc trên bên phải bất kỳ lúc nào để đổi ngôn ngữ ngay tại trang đang đọc, hoặc nhấn Phím Xuống, Page Down hay Phím Cách để sang cảnh tiếp theo."
            }
        ]
    }
};
