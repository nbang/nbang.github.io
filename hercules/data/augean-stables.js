window.HERCULES_LABOR = {
    id: "augean-stables",
    prevLaborId: "erymanthian-boar",
    nextLaborId: "stymphalian-birds",
    meta: {
        en: {
            pageTitle: "Hercules: The Augean Stables",
            pageDescription: "An interactive 2.5D parallax adventure through Hercules's fifth great labor: The Augean Stables, in English and Vietnamese.",
            coverTitle: "HERCULES",
            laborTitle: "The Augean Stables"
        },
        vi: {
            pageTitle: "Hercules: Chuồng Bò Vua Augeas",
            pageDescription: "Hành trình 2.5D tương tác kể về chiến công thứ năm của Hercules: Chuồng Bò Vua Augeas, dành cho độc giả nhỏ tuổi 10-13.",
            coverTitle: "HERCULES",
            laborTitle: "Chuồng Bò Vua Augeas"
        }
    },
    scenes: [
        {
            id: "a1",
            slug: "cover",
            theme: "light",
            align: "cover-hind",
            restP: 0.0,
            readingP: 0.045,
            layers: {
                scene: "assets/layers/stables/a1-scene.webp",
                mid: "assets/layers/stables/a1-mid.webp",
                near: "assets/layers/stables/a1-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.080, end: 0.112 },
            en: {
                label: "Kingdom of Elis",
                headline: "The Fifth Great Labor: The Augean Stables",
                body: "King Eurystheus thought a messy thirty-year chore would finally embarrass Hercules—until the hero turned two wild rivers into his broom."
            },
            vi: {
                label: "Vương Quốc Elis",
                headline: "Chiến Công Thứ Năm: Chuồng Bò Vua Augeas",
                body: "Vua Eurystheus tưởng việc dọn chuồng bò suốt ba mươi năm chưa rửa sẽ khiến Hercules bẽ mặt—nào ngờ chàng mượn sức hai dòng sông."
            }
        },
        {
            id: "a2",
            slug: "bargain",
            theme: "light",
            align: "left-narrow",
            restP: 0.150,
            layers: {
                scene: "assets/layers/stables/a2-scene.webp",
                mid: "assets/layers/stables/a2-mid.webp",
                near: "assets/layers/stables/a2-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/stables/w-barn-beam.webp", start: 0.192, end: 0.224 },
            en: {
                label: "The One-Day Wager",
                headline: "A Proud King Laughs at an Impossible Deal",
                body: "Proud King Augeas owned thousands of snow-white immortal cattle, yet nobody had swept his giant stables in thirty years. Keeping his royal orders secret, Hercules offered to clean the entire valley before sunset in exchange for one tenth of the herd."
            },
            vi: {
                label: "Giao Kèo Một Ngày",
                headline: "Vị Vua Kiêu Ngạo Cười Nhạo Lời Hứa",
                body: "Vua Augeas có hàng nghìn con bò trắng bất tử nhưng suốt ba mươi năm chưa từng quét dọn chuồng trại. Giấu kín lệnh của vua Eurystheus, Hercules đề nghị dọn sạch toàn bộ khu chuồng trước hoàng hôn để đổi lấy một phần mười đàn bò."
            }
        },
        {
            id: "a3",
            slug: "untouched-stables",
            theme: "light",
            align: "right-cave",
            restP: 0.264,
            layers: {
                scene: "assets/layers/stables/a3-scene.webp",
                mid: "assets/layers/stables/a3-mid.webp",
                near: "assets/layers/stables/a3-near.webp"
            },
            transition: {
                type: "doors",
                left: "assets/layers/stables/w-gate-left.webp",
                right: "assets/layers/stables/w-gate-right.webp",
                start: 0.304,
                end: 0.336
            },
            en: {
                label: "Miles of Stalls",
                headline: "Bigger Than Shovels Could Ever Clear",
                body: "Stepping beneath the grand timber colonnades, Hercules saw hills of dusty golden straw, packed valley mud, and cobblestone aisles stretching farther than a man could walk with a wheelbarrow in a week. No hand broom would win this race against the sun."
            },
            vi: {
                label: "Khu Chuồng Bạt Ngàn",
                headline: "Lớn Hơn Mọi Sức Người Cầm Xẻng",
                body: "Bước vào dãy chuồng gỗ đá rộng mênh mông, Hercules thấy những đống rơm cũ khô bụi và bùn đất trải dài hút tầm mắt. Nếu chỉ dùng xẻng và xe cút kít thì cả tuần lễ cũng không sao dọn xuể trước khi mặt trời lặn."
            }
        },
        {
            id: "a4",
            slug: "two-rivers",
            theme: "light",
            align: "left-narrow",
            restP: 0.376,
            layers: {
                scene: "assets/layers/stables/a4-scene.webp",
                mid: "assets/layers/stables/a4-mid.webp",
                near: "assets/layers/stables/a4-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/stables/w-water-wall.webp", start: 0.416, end: 0.448 },
            en: {
                label: "Looking From Higher Ground",
                headline: "Two Gleaming Rivers Right Beside the Ridge",
                body: "Climbing a grassy hilltop with young Prince Phyleus, Augeas's thoughtful son, Hercules studied the whole slope of Elis at once. Winding steadily through the valley right above the stables flowed two fast turquoise rivers: the Alpheus and the Peneus."
            },
            vi: {
                label: "Nhìn Từ Trên Đồi Cao",
                headline: "Hai Dòng Sông Uốn Lượn Ngay Phía Trên",
                body: "Cùng hoàng tử trẻ Phyleus trèo lên ngọn đồi cỏ, Hercules quan sát toàn cảnh thung lũng Elis từ trên cao. Ngay phía trên dãy chuồng xuôi dốc có hai dòng sông xanh ngọc cuồn cuộn chảy quanh: sông Alpheus và sông Peneus."
            }
        },
        {
            id: "a5",
            slug: "herding-cattle",
            theme: "light",
            align: "left-narrow",
            restP: 0.488,
            layers: {
                scene: "assets/layers/stables/a5-scene.webp",
                mid: "assets/layers/stables/a5-mid.webp",
                near: "assets/layers/stables/a5-near.webp"
            },
            transition: { type: "wipe-lr", wipe: "assets/layers/stables/w-stone-pillar.webp", start: 0.528, end: 0.560 },
            en: {
                label: "Clearing the Barns Safely",
                headline: "Gentle Steps to Sunny Clover Meadows",
                body: "Before touching a single stone, Hercules and young Phyleus swung open the wide oak gates and guided every cow calmly up onto sunlit clover pastures. With every animal safe on high ground, the real engineering could begin."
            },
            vi: {
                label: "Đưa Đàn Bò Lên Đồi",
                headline: "An Toàn Ra Đồng Cỏ Đầy Nắng",
                body: "Trước khi động tới một viên đá nào, Hercules cùng hoàng tử Phyleus mở rộng cổng gỗ, nhẹ nhàng dẫn toàn bộ đàn bò trắng lên những đồng cỏ cao đầy nắng. Khi cả đàn đã an toàn, công việc kiến thiết mới bắt đầu."
            }
        },
        {
            id: "a6",
            slug: "opening-channels",
            theme: "light",
            align: "upper-left-compact",
            restP: 0.600,
            layers: {
                scene: "assets/layers/stables/a6-scene.webp",
                mid: "assets/layers/stables/a6-mid.webp",
                near: "assets/layers/stables/a6-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.640, end: 0.672 },
            en: {
                label: "Two Opposite Arches",
                headline: "Smart Openings In and Out of the Yard",
                body: "With steady strength, Hercules lifted giant limestone blocks neatly out of two opposite outer walls of the stables. Opening both an entrance arch uphill and an exit arch downhill guaranteed water would rush cleanly through without flooding the farm."
            },
            vi: {
                label: "Hai Cửa Vòm Đối Diện",
                headline: "Mở Lối Nước Vào Và Lối Thoát Ra",
                body: "Bằng sức mạnh vững chãi, Hercules nhấc gọn từng tảng đá vôi lớn khỏi hai bức tường đối diện nhau của khu chuồng. Có cửa đón nước từ trên cao và cửa thoát xuôi dòng giúp nước chảy xuyên qua mà không làm ngập ruộng vườn."
            }
        },
        {
            id: "a7",
            slug: "turning-rivers",
            theme: "light",
            align: "right-cliff",
            restP: 0.712,
            layers: {
                scene: "assets/layers/stables/a7-scene.webp",
                mid: "assets/layers/stables/a7-mid.webp",
                near: "assets/layers/stables/a7-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/stables/w-barn-beam.webp", start: 0.752, end: 0.784 },
            en: {
                label: "Carving the Canal",
                headline: "Guiding Twin Torrents Down the Slope",
                body: "Above the upper pasture, Hercules swung an iron pick and heaved mossy river boulders aside to carve a wide rocky trench. As the final barrier gave way, bright foaming turquoise waves poured eagerly down toward the waiting archway."
            },
            vi: {
                label: "Khơi Dòng Kênh Mới",
                headline: "Dẫn Hai Ngọn Sông Xuống Triền Dốc",
                body: "Phía trên đồng cỏ, Hercules vung cuốc sắt và bẩy những tảng đá rêu khổng lồ sang bên để mở một con kênh thẳng tắp. Khi tảng đá cuối cùng lăn đi, làn nước xanh ngọc tung bọt trắng xóa đổ ầm xuống hướng cửa vòm."
            }
        },
        {
            id: "a8",
            slug: "rushing-water",
            theme: "light",
            align: "left-narrow",
            restP: 0.824,
            layers: {
                scene: "assets/layers/stables/a8-scene.webp",
                mid: "assets/layers/stables/a8-mid.webp",
                near: "assets/layers/stables/a8-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/stables/w-water-wall.webp", start: 0.864, end: 0.896 },
            en: {
                label: "Nature Does the Sweeping",
                headline: "Sparkling Clean Before the Evening Sun",
                body: "Roaring smoothly through every stone hall, the combined Alpheus and Peneus washed decades of tangled straw and valley dust out to open floodplains below. Within hours, golden limestone cobblestones gleamed spotless in the afternoon light."
            },
            vi: {
                label: "Thiên Nhiên Giúp Sức",
                headline: "Sạch Bóng Tinh Tươm Trước Lúc Hoàng Hôn",
                body: "Cuộn chảy qua từng gian chuồng đá, hai dòng Alpheus và Peneus hợp sức cuốn phăng lớp rơm bụi suốt ba mươi năm ra vùng đất trống bên dưới. Chỉ sau vài giờ, nền đá vôi ánh vàng đã sạch bóng dưới nắng chiều."
            }
        },
        {
            id: "a9",
            slug: "finale",
            theme: "light",
            align: "finale-hind",
            restP: 0.955,
            layers: {
                scene: "assets/layers/stables/a9-scene.webp",
                mid: "assets/layers/stables/a9-mid.webp",
                near: "assets/layers/stables/a9-near.webp"
            },
            transition: null,
            en: {
                label: "A Witness for Justice",
                headline: "Rebuilt Walls and a Broken Royal Word",
                body: "Hercules sealed both stable arches and led both rivers gently back to their banks. When King Augeas broke his promise upon hearing Eurystheus's name, young Prince Phyleus stood beside Hercules as an honest witness before the entire kingdom."
            },
            vi: {
                label: "Nhân Chứng Của Lẽ Phải",
                headline: "Xây Lại Tường Thành Và Giữ Trọn Lời Hứa",
                body: "Hercules dựng lại hai bức tường chuồng và đưa hai con sông trở về dòng cũ êm đềm. Khi vua Augeas bội ước vì biết lệnh từ Eurystheus, hoàng tử Phyleus dũng cảm đứng ra làm chứng cho công lao chân chính của người anh hùng."
            }
        }
    ],
    fieldGuide: {
        en: [
            {
                title: "Engineering Instead of Shoveling",
                text: "Ancient Greek myths celebrate sharp thinking as much as muscle. Instead of lifting tons by hand, Hercules solved an impossible scale problem using gravity, slope, and water power."
            },
            {
                title: "Real Rivers of Elis",
                text: "Elis in the western Peloponnese really lies between the Alpheus and Peneus river valleys. Storytellers wove real local geography directly into the adventure."
            },
            {
                title: "Why Prince Phyleus Matters",
                text: "Prince Phyleus spoke up truthfully even against his own royal father when Augeas tried to cheat Hercules—showing young readers that fairness matters more than power."
            },
            {
                title: "Keyboard & Language Tips",
                text: "Use the EN / VI button at the top right anytime to switch languages without losing your place, or press Down Arrow, Page Down, or Space to step between chapters."
            }
        ],
        vi: [
            {
                title: "Tư Duy Kỹ Thuật Thay Sức Cày",
                text: "Thần thoại Hy Lạp đề cao trí tuệ ngang hàng với sức mạnh. Thay vì xúc rơm bằng tay suốt hàng tháng, Hercules tận dụng độ dốc địa hình, trọng lực và thủy lực để hoàn thành chỉ trong một ngày."
            },
            {
                title: "Hai Dòng Sông Thật Ở Vùng Elis",
                text: "Vùng Elis ở phía tây bán đảo Peloponnese ngoài đời thực quả thực nằm giữa lưu vực sông Alpheus và Peneus—địa danh có thật tạo nên nét sinh động cho truyền thuyết."
            },
            {
                title: "Tấm Gương Trung Thực Của Phyleus",
                text: "Hoàng tử Phyleus dám nói lên sự thật bảo vệ công sức của Hercules ngay cả khi cha mình tìm cách quỵt thưởng—bài học đẹp về lòng công minh và trọng chữ tín."
            },
            {
                title: "Mẹo Đọc Song Ngữ & Phím Tắt",
                text: "Nhấn nút EN / VI ở góc trên bên phải bất kỳ lúc nào để đổi ngôn ngữ ngay tại trang đang đọc, hoặc nhấn Phím Xuống, Page Down hay Phím Cách để sang cảnh tiếp theo."
            }
        ]
    }
};
