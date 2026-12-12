window.HERCULES_LABOR = {
    id: "erymanthian-boar",
    prevLaborId: "ceryneian-hind",
    nextLaborId: "augean-stables",
    meta: {
        en: {
            pageTitle: "Hercules: The Erymanthian Boar",
            pageDescription: "An interactive 2.5D parallax adventure through Hercules's fourth great labor: The Erymanthian Boar, in English and Vietnamese.",
            coverTitle: "HERCULES",
            laborTitle: "The Erymanthian Boar"
        },
        vi: {
            pageTitle: "Hercules: Lợn Rừng Erymanthus",
            pageDescription: "Hành trình 2.5D tương tác kể về chiến công thứ tư của Hercules: Lợn Rừng Erymanthus, dành cho độc giả nhỏ tuổi 10-13.",
            coverTitle: "HERCULES",
            laborTitle: "Lợn Rừng Erymanthus"
        }
    },
    scenes: [
        {
            id: "b1",
            slug: "cover",
            theme: "light",
            align: "cover-hind",
            restP: 0.0,
            readingP: 0.045,
            layers: {
                scene: "assets/layers/boar/b1-scene.webp",
                mid: "assets/layers/boar/b1-mid.webp",
                near: "assets/layers/boar/b1-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.080, end: 0.112 },
            en: {
                label: "Mount Erymanthus",
                headline: "The Fourth Great Labor: The Erymanthian Boar",
                body: "High in the snowy pines of Arcadia stomped a wild giant boar that had to be captured alive."
            },
            vi: {
                label: "Đỉnh Núi Erymanthus",
                headline: "Chiến Công Thứ Tư: Lợn Rừng Erymanthus",
                body: "Trên dãy núi tuyết Arcadia, một con lợn rừng khổng lồ tung hoành buộc Hercules phải bắt sống trở về."
            }
        },
        {
            id: "b2",
            slug: "orchards",
            theme: "light",
            align: "left-narrow",
            restP: 0.150,
            layers: {
                scene: "assets/layers/boar/b2-scene.webp",
                mid: "assets/layers/boar/b2-mid.webp",
                near: "assets/layers/boar/b2-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/boar/w-cedar-trunk.webp", start: 0.192, end: 0.224 },
            en: {
                label: "Orchards of Psophis",
                headline: "Following Giant Tracks Uphill",
                body: "Before dawn below Mount Erymanthus, Hercules knelt beside shattered stone fences and snapped olive boughs. Massive hoofprints pressed straight through mud and early frost toward the misty alpine ridges above Psophis."
            },
            vi: {
                label: "Vườn Cây Psophis",
                headline: "Lần Theo Dấu Chân Lên Đỉnh Núi",
                body: "Trước bình minh dưới chân núi Erymanthus, Hercules quỳ xuống bên những bức tường đá đổ sập và cành ô liu gãy vụn. Những dấu chân khổng lồ in hằn qua lớp bùn tuyết dẫn thẳng lên sườn núi sương mù phía trên làng Psophis."
            }
        },
        {
            id: "b3",
            slug: "pholus-cave",
            theme: "light",
            align: "right-cave",
            restP: 0.264,
            layers: {
                scene: "assets/layers/boar/b3-scene.webp",
                mid: "assets/layers/boar/b3-mid.webp",
                near: "assets/layers/boar/b3-near.webp"
            },
            transition: {
                type: "doors",
                left: "assets/layers/boar/w-pine-left.webp",
                right: "assets/layers/boar/w-pine-right.webp",
                start: 0.304,
                end: 0.336
            },
            en: {
                label: "The Hearth of Pholus",
                headline: "Warm Bread and Wise Advice",
                body: "At dusk Hercules paused in the warm sandstone cave of Pholus, a kind centaur who shared roasted bread beside crackling embers. Over supper, Pholus warned the hero that no spear or net alone could slow a charging mountain boar."
            },
            vi: {
                label: "Hang Ấm Của Pholus",
                headline: "Bếp Lửa Hồng Và Lời Khuyên Quý",
                body: "Chiều tối, Hercules ghé qua hang đá ấm áp của Pholus, một nhân mã hiền lành mời chàng bánh nướng thơm lừng bên bếp than hồng. Qua bữa tối, Pholus dặn người anh hùng rằng không mũi giáo hay tấm lưới đơn thuần nào cản nổi cú húc của con quái thú."
            }
        },
        {
            id: "b4",
            slug: "winter-clue",
            theme: "light",
            align: "left-narrow",
            restP: 0.376,
            layers: {
                scene: "assets/layers/boar/b4-scene.webp",
                mid: "assets/layers/boar/b4-mid.webp",
                near: "assets/layers/boar/b4-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/boar/w-drift-wall.webp", start: 0.416, end: 0.448 },
            en: {
                label: "The Winter Clue",
                headline: "Use Deep Snow Against Brute Force",
                body: "High on the windy ridge, Pholus pointed down into steep sunlit snow gullies. Even the heaviest creature loses its speed when waist-deep snowdrifts swallow every charging step, turning pure strength against itself."
            },
            vi: {
                label: "Mẹo Tuyết Mùa Đông",
                headline: "Mượn Tuyết Dày Thắng Sức Trâu",
                body: "Trên sườn núi đầy gió, Pholus chỉ xuống những khe núi phủ đầy tuyết sâu lấp lánh ánh nắng. Ngay cả con vật nặng nề nhất cũng phải chậm lại khi đôi chân lún sâu trong lớp tuyết dày không thể lấy đà."
            }
        },
        {
            id: "b5",
            slug: "waking-boar",
            theme: "light",
            align: "left-narrow",
            restP: 0.488,
            layers: {
                scene: "assets/layers/boar/b5-scene.webp",
                mid: "assets/layers/boar/b5-mid.webp",
                near: "assets/layers/boar/b5-near.webp"
            },
            transition: { type: "wipe-lr", wipe: "assets/layers/boar/w-glacier-pillar.webp", start: 0.528, end: 0.560 },
            en: {
                label: "Waking the Giant",
                headline: "Thunder Through the Frosted Pines",
                body: "Tracking the giant boar to its cedar thicket, Hercules climbed a mossy boulder and struck his olive club with a booming crack. Startled by the echo, the roaring beast burst through powder snow and bolted straight up the slope."
            },
            vi: {
                label: "Đánh Thức Quái Thú",
                headline: "Tiếng Vang Chấn Động Rừng Thông",
                body: "Tìm thấy hang ổ giữa bụi tuyết tùng, Hercules bước lên tảng đá lớn và nện mạnh cây chùy gỗ xuống vách đá vang rền. Giật mình bởi tiếng động, con lợn rừng khổng lồ tung lớp tuyết trắng phóng thẳng lên triền núi."
            }
        },
        {
            id: "b6",
            slug: "uphill-chase",
            theme: "light",
            align: "upper-left-compact",
            restP: 0.600,
            layers: {
                scene: "assets/layers/boar/b6-scene.webp",
                mid: "assets/layers/boar/b6-mid.webp",
                near: "assets/layers/boar/b6-near.webp"
            },
            transition: { type: "zoom-forward", start: 0.640, end: 0.672 },
            en: {
                label: "Uphill Blizzard",
                headline: "Steering Every Step Toward the Peak",
                body: "Across razorback trails and swirling mountain flurries, Hercules stayed right on the boar's heels. Keeping below the slope, he cut off every downward turn and drove the stubborn giant higher toward the deep summit bowls."
            },
            vi: {
                label: "Vượt Bão Tuyết Lên Đỉnh",
                headline: "Chặn Mọi Lối Xuống Núi",
                body: "Giữa gió tuyết xoay vần trên sống núi dốc đứng, Hercules bám sát phía sau không rời một bước. Chàng giữ vị trí bên dưới con dốc, khéo léo chặn mọi ngả rẽ xuống và lùa con vật lên tận lòng chảo tuyết trên đỉnh."
            }
        },
        {
            id: "b7",
            slug: "snowdrift-trap",
            theme: "light",
            align: "right-cliff",
            restP: 0.712,
            layers: {
                scene: "assets/layers/boar/b7-scene.webp",
                mid: "assets/layers/boar/b7-mid.webp",
                near: "assets/layers/boar/b7-near.webp"
            },
            transition: { type: "wipe-rl", wipe: "assets/layers/boar/w-cedar-trunk.webp", start: 0.752, end: 0.784 },
            en: {
                label: "Caught in the Drift",
                headline: "Stopped Softly by Deep Winter Snow",
                body: "With one huge leap, the boar plunged belly-deep into a massive crest of powdery snow. Puffing clouds of warm frost over its snowy snout, the tired giant could charge no more while Hercules stepped calmly forward with coiled hemp rope."
            },
            vi: {
                label: "Mắc Kẹt Trong Tuyết",
                headline: "Bị Tuyết Mềm Khóa Chặt Bước Chân",
                body: "Sau cú nhảy cuối cùng, con lợn rừng sụt sâu tận bụng vào đụn tuyết trắng khổng lồ. Phì phò thổi hơi ấm qua chiếc mõm phủ đầy tuyết, con vật mệt lử đành chịu thua khi Hercules ung dung cầm cuộn dây thừng bước tới."
            }
        },
        {
            id: "b8",
            slug: "homeward-march",
            theme: "light",
            align: "left-narrow",
            restP: 0.824,
            layers: {
                scene: "assets/layers/boar/b8-scene.webp",
                mid: "assets/layers/boar/b8-mid.webp",
                near: "assets/layers/boar/b8-near.webp"
            },
            transition: { type: "wipe-bt", wipe: "assets/layers/boar/w-drift-wall.webp", start: 0.864, end: 0.896 },
            en: {
                label: "Homeward March",
                headline: "Bound Alive and Carried Down the Trail",
                body: "Knotting strong rope safely around the weary boar without leaving a scratch, Hercules hoisted the massive creature across his broad shoulders. Down sunlit cedar slopes they marched together all the way to the gates of Mycenae."
            },
            vi: {
                label: "Đường Về Thành",
                headline: "Vác Sống Quái Thú Xuống Sườn Núi",
                body: "Trói gọn gàng bằng dây thừng chắc chắn mà không làm con vật bị thương, Hercules nhấc bổng con lợn rừng khổng lồ vắt ngang đôi vai vững chãi. Chàng sải bước qua triền rừng thông đầy nắng trở về cổng thành Mycenae."
            }
        },
        {
            id: "b9",
            slug: "finale",
            theme: "light",
            align: "finale-boar",
            restP: 0.955,
            layers: {
                scene: "assets/layers/boar/b9-scene.webp",
                mid: "assets/layers/boar/b9-mid.webp",
                near: "assets/layers/boar/b9-near.webp"
            },
            transition: null,
            en: {
                label: "The Bronze Jar",
                headline: "A Terrified King Dives Into Storage",
                body: "Seeing the huge snorting beast still alive on Hercules's shoulders, cowardly King Eurystheus dove straight inside a giant sunken bronze jar, peeking wide-eyed over the rim while the whole courtyard burst into cheers."
            },
            vi: {
                label: "Chiếc Chum Đồng",
                headline: "Vị Vua Hốt Hoảng Chui Tọt Vào Chum",
                body: "Thấy con lợn rừng khổng lồ vẫn còn sống nguyên trên vai Hercules, vua Eurystheus hoảng hồn nhảy tọt vào chiếc chum đồng lớn chôn dưới sân thành, thò đôi mắt tròn xoe nhìn ra giữa tiếng reo hò của mọi người."
            }
        }
    ],
    fieldGuide: {
        en: [
            {
                title: "Pholus and Chiron the Wise Centaurs",
                text: "Unlike wild centaurs in battle myths, Pholus and Chiron were famous for hospitality, learning, and strategy. In Greek stories, heroes succeed fastest when they listen to good advice before charging in."
            },
            {
                title: "Why Deep Snow Beat the Boar",
                text: "Heavy hooves sink deeply into powdery alpine snowdrifts while broad sandals and smart terrain choices kept Hercules nimble. Using winter weather as an ally turned brute force upside down."
            },
            {
                title: "Eurystheus's Famous Bronze Jar",
                text: "Ancient Greek vase painters loved illustrating King Eurystheus hiding in his sunken storage pithos while Hercules marched up with the live boar. Those big buried jars normally held olive oil or grain."
            },
            {
                title: "Keyboard & Language Tips",
                text: "Use the EN / VI button at the top right anytime to switch languages without losing your place, or press Down Arrow, Page Down, or Space to step between chapters."
            }
        ],
        vi: [
            {
                title: "Pholus Và Chiron: Những Nhân Mã Hiền Triết",
                text: "Khác với nhóm nhân mã nóng nảy, Pholus và Chiron nổi tiếng hiếu khách, thông thái và giàu mưu lược. Thần thoại Hy Lạp thường nhắc rằng lắng nghe lời khuyên đúng đắn giúp người anh hùng tìm ra lối thắng thông minh."
            },
            {
                title: "Vì Sao Tuyết Sâu Thắng Được Sức Mạnh",
                text: "Thân hình nặng nề khiến móng con lợn rừng lún sâu trong lớp tuyết xốp trên đỉnh núi, trong khi bước chân linh hoạt giúp Hercules làm chủ địa hình và bắt sống mà không cần giao chiến đẫm máu."
            },
            {
                title: "Chiếc Chum Đồng Nổi Tiếng Trong Tranh Cổ",
                text: "Các nghệ nhân vẽ bình gốm Hy Lạp cổ đại rất thích cảnh vua Eurystheus sợ sệt núp trong chiếc chum đồng chôn dưới đất (vốn dùng để trữ dầu ô liu và ngũ cốc) khi Hercules vác lợn rừng về trình diện."
            },
            {
                title: "Mẹo Đọc Song Ngữ & Phím Tắt",
                text: "Nhấn nút EN / VI ở góc trên bên phải bất kỳ lúc nào để đổi ngôn ngữ ngay tại trang đang đọc, hoặc nhấn Phím Xuống, Page Down hay Phím Cách để sang cảnh tiếp theo."
            }
        ]
    }
};
