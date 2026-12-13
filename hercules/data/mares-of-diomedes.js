window.HERCULES_LABOR = {
    id: "mares-of-diomedes",
    prevLaborId: "cretan-bull",
    nextLaborId: "belt-of-hippolyta",
    meta: {
        en: {
            pageTitle: "Hercules: The Mares of Diomedes",
            pageDescription: "An interactive 2.5D parallax adventure through Hercules's eighth great labor: The Mares of Diomedes, in English and Vietnamese.",
            coverTitle: "HERCULES",
            laborTitle: "The Mares of Diomedes"
        },
        vi: {
            pageTitle: "Hercules: Đàn Ngựa Chiến Của Diomedes",
            pageDescription: "Hành trình 2.5D tương tác kể về chiến công thứ tám của Hercules: Đàn Ngựa Chiến Của Diomedes, dành cho độc giả nhỏ tuổi 10-13.",
            coverTitle: "HERCULES",
            laborTitle: "Đàn Ngựa Chiến Của Diomedes"
        }
    },
    scenes: [
        {
            id: "m1",
            slug: "cover",
            theme: "light",
            align: "cover-hind",
            restP: 0.0,
            readingP: 0.045,
            layers: {
                scene: "assets/layers/mares/m1-scene.webp",
                mid: "assets/layers/mares/m1-mid.webp",
                near: "assets/layers/mares/m1-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.080, end: 0.112 },
            en: {
                label: "Coast of Thrace",
                headline: "The Eighth Great Labor: The Mares of Diomedes",
                body: "Four fierce war horses kept chained in bronze could never be broken by ropes—only space, sea tides, and kindness calmed their spirit."
            },
            vi: {
                label: "Bờ Biển Thrace",
                headline: "Chiến Công Thứ Tám: Đàn Ngựa Chiến Của Diomedes",
                body: "Bốn con chiến mã hung hãn bị xích bằng đồng chẳng bao giờ chịu khuất phục trước roi vọt—chỉ có không gian rộng mở, biển cả và lòng kiên nhẫn mới làm chúng dịu lại."
            }
        },
        {
            id: "m2",
            slug: "voyage-north",
            theme: "light",
            align: "left-narrow",
            restP: 0.150,
            layers: {
                scene: "assets/layers/mares/m2-scene.webp",
                mid: "assets/layers/mares/m2-mid.webp",
                near: "assets/layers/mares/m2-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/mares/w-bronze-post.webp", start: 0.192, end: 0.224 },
            en: {
                label: "Sailing With Abderus",
                headline: "To the Misty Headlands of Thrace",
                body: "Sailing far north to King Diomedes's coastal realm of Bistonia, Hercules brought along loyal young squire Abderus. As rocky basalt headlands broke through misty sunrise waves, both friends mapped the shoreline before ever setting foot on sand."
            },
            vi: {
                label: "Đồng Hành Cùng Abderus",
                headline: "Hướng Về Bờ Đá Sương Mù Phương Bắc",
                body: "Dong buồm lên vương quốc Bistonia ven biển Thrace, Hercules đi cùng người bạn trẻ trung thành Abderus. Khi những vách đá sẫm màu hiện ra qua màn sương sớm, cả hai quan sát kỹ địa hình bờ biển trước lúc cập bến."
            }
        },
        {
            id: "m3",
            slug: "bronze-stalls",
            theme: "light",
            align: "right-cave",
            restP: 0.264,
            layers: {
                scene: "assets/layers/mares/m3-scene.webp",
                mid: "assets/layers/mares/m3-mid.webp",
                near: "assets/layers/mares/m3-near.webp"
            },
            transition: {
                type: "doors",
                left: "assets/layers/mares/w-stable-left.webp",
                right: "assets/layers/mares/w-stable-right.webp",
                start: 0.304,
                end: 0.336
            },
            en: {
                label: "The Locked Stables",
                headline: "No Wonder the Herd Stayed Untamed",
                body: "Slipping quietly into the stone stables at dusk, Hercules saw why Diomedes's four royal mares reared so wildly: cramped dark stalls and heavy bronze chains kept them restless and fearful. Breaking open the bronze clasps, he gave the proud steeds back their breath."
            },
            vi: {
                label: "Chuồng Đồng Giam Cầm",
                headline: "Hiểu Vì Sao Đàn Ngựa Luôn Nổi Loạn",
                body: "Lẻn vào khu chuồng đá lúc chiều muộn, Hercules nhận ra lý do bốn con ngựa quý trở nên bất kham: xích đồng nặng trĩu và gian chuồng chật hẹp khiến chúng luôn hoảng loạn. Chàng phá bỏ khóa đồng, trả lại hơi thở tự do cho đàn ngựa."
            }
        },
        {
            id: "m4",
            slug: "moonlit-gallop",
            theme: "light",
            align: "left-narrow",
            restP: 0.376,
            layers: {
                scene: "assets/layers/mares/m4-scene.webp",
                mid: "assets/layers/mares/m4-mid.webp",
                near: "assets/layers/mares/m4-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/mares/w-surf-wall.webp", start: 0.416, end: 0.448 },
            en: {
                label: "Moonlit Chase",
                headline: "Guiding the Stampede Toward Open Sea Air",
                body: "As palace alarm torches flared far behind them across dark hills, Hercules and Abderus sprinted effortlessly beside the thundering herd. Rather than blocking the wild horses' run, they steered all four gleaming mares toward a broad windswept coastal headland."
            },
            vi: {
                label: "Đuổi Theo Dưới Ánh Trăng",
                headline: "Dẫn Cả Đàn Ra Mũi Đất Gió Biển",
                body: "Khi ánh đuốc báo động của cung điện bừng lên phía xa, Hercules và Abderus chạy song song giữ nhịp cùng bốn con chiến mã phi nước đại. Thay vì chặn đầu, hai chàng khéo léo hướng đàn ngựa chạy dọc ra mũi đất rộng ven biển."
            }
        },
        {
            id: "m5",
            slug: "peninsula-pasture",
            theme: "light",
            align: "left-narrow",
            restP: 0.488,
            layers: {
                scene: "assets/layers/mares/m5-scene.webp",
                mid: "assets/layers/mares/m5-mid.webp",
                near: "assets/layers/mares/m5-near.webp"
            },
            transition: { type: "wipe-lr", wipe: "assets/layers/mares/w-basalt-pillar.webp", start: 0.528, end: 0.560 },
            en: {
                label: "Breezy Headland",
                headline: "Green Clover Quietly Slows Four Fiery Hearts",
                body: "Surrounded on three sides by cool singing sea breeze and wide sweet clover, the royal mares stopped galloping in circles and raised their ears toward open water. With Abderus keeping watch from the overlook rocks, Hercules spotted his smart defensive plan."
            },
            vi: {
                label: "Thảo Nguyên Trên Mũi Đá",
                headline: "Gió Biển Và Cỏ Xanh Xoa Dịu Đàn Ngựa",
                body: "Được bao bọc ba mặt bởi tiếng sóng rì rào và đồng cỏ ngọt lịm, bốn con chiến mã dần chậm bước và lắng tai nghe gió biển. Trong lúc Abderus đứng gác trên mỏm đá cao, Hercules nảy ra kế sách phòng thủ thông minh."
            }
        },
        {
            id: "m6",
            slug: "carving-moat",
            theme: "light",
            align: "upper-left-compact",
            restP: 0.600,
            layers: {
                scene: "assets/layers/mares/m6-scene.webp",
                mid: "assets/layers/mares/m6-mid.webp",
                near: "assets/layers/mares/m6-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.640, end: 0.672 },
            en: {
                label: "Opening the Sea Moat",
                headline: "Turning a Peninsula Into a Safe Island",
                body: "At the narrow stone neck linking the headland to shore, Hercules levered heavy basalt boulders aside and dug a deep wide trench straight from bay to bay. As ocean waves surged roaring through the new canal, the green pasture became an instant island sanctuary."
            },
            vi: {
                label: "Đào Kênh Ngăn Sóng",
                headline: "Biến Bán Đảo Thành Hòn Đảo An Toàn",
                body: "Tại dải đất hẹp nối bán đảo với đất liền, Hercules bẩy từng tảng đá bazan lớn và đào một con kênh sâu nối thông hai vịnh biển. Làn nước xanh ùa vào biến đồng cỏ thành một hòn đảo tách biệt hoàn toàn."
            }
        },
        {
            id: "m7",
            slug: "holding-line",
            theme: "light",
            align: "right-cliff",
            restP: 0.712,
            layers: {
                scene: "assets/layers/mares/m7-scene.webp",
                mid: "assets/layers/mares/m7-mid.webp",
                near: "assets/layers/mares/m7-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/mares/w-bronze-post.webp", start: 0.752, end: 0.784 },
            en: {
                label: "Protected by the Tide",
                headline: "A Moat Stops a Chasing Army Without a Fight",
                body: "By golden sunrise, King Diomedes's riders reached the cliff edge only to pull their reins up short before swirling deep tidal water. Safe behind his flooded canal, Hercules needed zero battle to protect the herd and honor young Abderus's bright teamwork."
            },
            vi: {
                label: "Dòng Nước Giữ Bình Yên",
                headline: "Con Kênh Chặn Đứng Quân Đuổi Theo",
                body: "Lúc bình minh rực rỡ, quân lính của vua Diomedes phóng tới bờ vực rồi đành dừng ngựa trước dòng nước biển cuồn cuộn chảy xiết. Nhờ con kênh đào thông minh, Hercules chẳng cần giao tranh mà vẫn bảo vệ trọn vẹn đàn ngựa."
            }
        },
        {
            id: "m8",
            slug: "oats-patience",
            theme: "light",
            align: "left-narrow",
            restP: 0.824,
            layers: {
                scene: "assets/layers/mares/m8-scene.webp",
                mid: "assets/layers/mares/m8-mid.webp",
                near: "assets/layers/mares/m8-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/mares/w-surf-wall.webp", start: 0.864, end: 0.896 },
            en: {
                label: "Gentle Trust",
                headline: "Wild War Mares Step Forward for Golden Oats",
                body: "Once the noise of pursuit was gone, Hercules knelt peacefully in the sunlit grass holding armfuls of sweet golden oats and soft leather halters. One by one, the four shining mares bowed their necks to feed gently from the hero's calm hands."
            },
            vi: {
                label: "Niềm Tin Dịu Êm",
                headline: "Bốn Chiến Mã Tiến Lại Bên Nắm Yến Mạch Vàng",
                body: "Khi tiếng hò hét đuổi bắt đã tan biến, Hercules quỳ xuống thảm cỏ nắng ấm với ôm yến mạch vàng thơm và dây cương da mềm. Từng con ngựa quý cúi đầu tiến lại, hiền hòa ăn ngay trên bàn tay điềm tĩnh của chàng."
            }
        },
        {
            id: "m9",
            slug: "finale",
            theme: "light",
            align: "finale-hind",
            restP: 0.955,
            layers: {
                scene: "assets/layers/mares/m9-scene.webp",
                mid: "assets/layers/mares/m9-mid.webp",
                near: "assets/layers/mares/m9-near.webp"
            },
            transition: null,
            en: {
                label: "Free in the Sunlit Hills",
                headline: "Kindness Proves Stronger Than Bronze Chains",
                body: "Back atop Mycenae's sunlit terrace, awestruck King Eurystheus gazed at the four calm glossy steeds—then gave them freedom to run across Mount Olympus's wide green foothills, where legends remembered both Hercules's clever canal and gentle touch."
            },
            vi: {
                label: "Tự Do Trên Sườn Đồi Nắng",
                headline: "Sự Kiên Nhẫn Thắng Mọi Xích Xiềng",
                body: "Trở về sân thành Mycenae ngập nắng, vua Eurystheus trầm trồ ngắm bốn chú ngựa óng mượt hiền hòa rồi cho thả chúng chạy nhảy tự do trên vùng đồi cỏ xanh mướt dưới chân đỉnh Olympus."
            }
        }
    ],
    fieldGuide: {
        en: [
            {
                title: "Engineering a Natural Barrier",
                text: "Just like redirecting rivers in Elis, Hercules solved Diomedes's overwhelming army using a coastal trench—showing how smart geography beats unfair odds without unnecessary fighting."
            },
            {
                title: "Why Thrace Was Famous for Horses",
                text: "Ancient Thrace (modern northern Greece and Bulgaria) truly was celebrated across the ancient world for swift horses, coastal pastures, and skilled riders."
            },
            {
                title: "Young Abderus's Legacy",
                text: "According to Greek tradition, the northern coastal city of Abdera was named in honor of Hercules's loyal young companion Abderus."
            },
            {
                title: "Keyboard & Language Tips",
                text: "Use the EN / VI button at the top right anytime to switch languages without losing your place, or press Down Arrow, Page Down, or Space to step between chapters."
            }
        ],
        vi: [
            {
                title: "Dùng Địa Hình Tạo Hàng Rào Tự Nhiên",
                text: "Giống như cách đổi dòng sông ở Elis, Hercules dùng con kênh nước biển để ngăn đội quân truy đuổi—một giải pháp trí tuệ tránh giao chiến vô ích."
            },
            {
                title: "Vùng Thrace Nổi Tiếng Về Ngựa Quý",
                text: "Vùng Thrace cổ đại (nay thuộc miền bắc Hy Lạp và Bulgaria) ngoài đời thực rất nổi tiếng với những đồng cỏ ven biển và các giống ngựa phi nước đại trứ danh."
            },
            {
                title: "Dấu Ấn Của Người Bạn Trẻ Abderus",
                text: "Theo truyền thuyết Hy Lạp, thành phố cảng Abdera ở phía bắc được đặt tên để vinh danh người đồng hành trung thành Abderus."
            },
            {
                title: "Mẹo Đọc Song Ngữ & Phím Tắt",
                text: "Nhấn nút EN / VI ở góc trên bên phải bất kỳ lúc nào để đổi ngôn ngữ ngay tại trang đang đọc, hoặc nhấn Phím Xuống, Page Down hay Phím Cách để sang cảnh tiếp theo."
            }
        ]
    }
};
