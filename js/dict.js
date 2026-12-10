// Korean -> English dictionaries for auction car names. Add words to WORD (whole word) or SUB (part of a word).
const DICT={
"BRAND": {
"기아": "Kia",
"현대": "Hyundai",
"벤츠": "Mercedes-Benz",
"BMW": "BMW",
"제네시스": "Genesis",
"아우디": "Audi",
"KG모빌리티(쌍용)": "KGM (SsangYong)",
"르노(삼성)": "Renault (Samsung)",
"쉐보레(대우)": "Chevrolet",
"쉐보레": "Chevrolet",
"폭스바겐": "Volkswagen",
"토요타": "Toyota",
"렉서스": "Lexus",
"랜드로버": "Land Rover",
"지프": "Jeep",
"포드": "Ford",
"폴스타": "Polestar",
"링컨": "Lincoln",
"포르쉐": "Porsche",
"볼보": "Volvo",
"혼다": "Honda",
"미니": "MINI",
"마세라티": "Maserati",
"테슬라": "Tesla",
"푸조": "Peugeot",
"닛산": "Nissan",
"캐딜락": "Cadillac",
"GMC": "GMC",
"재규어": "Jaguar",
"크라이슬러": "Chrysler",
"쉐보레(GM대우)": "Chevrolet",
"르노코리아(삼성)": "Renault Korea (Samsung)",
"르노코리아": "Renault Korea",
"KGM": "KGM (SsangYong)",
"도요타": "Toyota",
"쌍용": "SsangYong",
"대우": "Daewoo",
"르노삼성": "Renault Samsung",
"인피니티": "Infiniti",
"시트로엥": "Citroen",
"피아트": "Fiat",
"벤틀리": "Bentley",
"람보르기니": "Lamborghini",
"페라리": "Ferrari",
"롤스로이스": "Rolls-Royce",
"애스턴마틴": "Aston Martin",
"DS": "DS",
"BYD": "BYD"
},
"SUB": [
[
"그랜드스타렉스",
"Grand Starex"
],
[
"트레일블레이저",
"Trailblazer"
],
[
"그랜드카니발",
"Grand Carnival"
],
[
"글래디에이터",
"Gladiator"
],
[
"콰트로포르테",
"Quattroporte"
],
[
"에스컬레이드",
"Escalade"
],
[
"익스프레스밴",
"Express Van"
],
[
"액티브투어러",
"Active Tourer"
],
[
"베스트셀렉션",
"Best Selection"
],
[
"팰리세이드",
"Palisade"
],
[
"맥스크루즈",
"Maxcruz"
],
[
"베라크루즈",
"Veracruz"
],
[
"익스플로러",
"Explorer"
],
[
"에비에이터",
"Aviator"
],
[
"레인지로버",
"Range Rover"
],
[
"디스커버리",
"Discovery"
],
[
"레니게이드",
"Renegade"
],
[
"하이브리드",
"Hybrid"
],
[
"스포티지",
"Sportage"
],
[
"스타리아",
"Staria"
],
[
"포터II",
"Porter II"
],
[
"아이오닉",
"IONIQ"
],
[
"아르카나",
"Arkana"
],
[
"프라이드",
"Pride"
],
[
"벨로스터",
"Veloster"
],
[
"노틸러스",
"Nautilus"
],
[
"컨티넨탈",
"Continental"
],
[
"프리우스",
"Prius"
],
[
"파나메라",
"Panamera"
],
[
"컨트리맨",
"Countryman"
],
[
"콜로라도",
"Colorado"
],
[
"스프린터",
"Sprinter"
],
[
"그래비티",
"Gravity"
],
[
"마이바흐",
"Maybach"
],
[
"e-트론",
"e-tron"
],
[
"제네시스",
"Genesis"
],
[
"플래티넘",
"Platinum"
],
[
"뉴QM6",
"New QM6"
],
[
"일렉트릭",
"Electric"
],
[
"그랜저",
"Grandeur"
],
[
"카니발",
"Carnival"
],
[
"쏘렌토",
"Sorento"
],
[
"쏘나타",
"Sonata"
],
[
"아반떼",
"Avante"
],
[
"싼타페",
"Santa Fe"
],
[
"렉스턴",
"Rexton"
],
[
"셀토스",
"Seltos"
],
[
"티볼리",
"Tivoli"
],
[
"말리부",
"Malibu"
],
[
"모하비",
"Mohave"
],
[
"스파크",
"Spark"
],
[
"스팅어",
"Stinger"
],
[
"토레스",
"Torres"
],
[
"에쿠스",
"Equus"
],
[
"코란도",
"Korando"
],
[
"트랙스",
"Trax"
],
[
"스토닉",
"Stonic"
],
[
"다마스",
"Damas"
],
[
"올란도",
"Orlando"
],
[
"임팔라",
"Impala"
],
[
"캡티바",
"Captiva"
],
[
"카렌스",
"Carens"
],
[
"마이티",
"Mighty"
],
[
"아베오",
"Aveo"
],
[
"크루즈",
"Cruze"
],
[
"포르테",
"Forte"
],
[
"마티즈",
"Matiz"
],
[
"아슬란",
"Aslan"
],
[
"카이런",
"Kyron"
],
[
"쎄라토",
"Cerato"
],
[
"엑센트",
"Accent"
],
[
"캐스퍼",
"Casper"
],
[
"티구안",
"Tiguan"
],
[
"파사트",
"Passat"
],
[
"아테온",
"Arteon"
],
[
"투아렉",
"Touareg"
],
[
"코세어",
"Corsair"
],
[
"이보크",
"Evoque"
],
[
"체로키",
"Cherokee"
],
[
"랭글러",
"Wrangler"
],
[
"컴패스",
"Compass"
],
[
"라브4",
"RAV4"
],
[
"어코드",
"Accord"
],
[
"파일럿",
"Pilot"
],
[
"알티마",
"Altima"
],
[
"맥시마",
"Maxima"
],
[
"카이엔",
"Cayenne"
],
[
"박스터",
"Boxster"
],
[
"기블리",
"Ghibli"
],
[
"르반떼",
"Levante"
],
[
"시에라",
"Sierra"
],
[
"라이즈",
"Rise"
],
[
"폴스타",
"Polestar"
],
[
"스포츠",
"Sport"
],
[
"클래스",
"-Class"
],
[
"시리즈",
" Series"
],
[
"가솔린",
"Gasoline"
],
[
"포터",
"Porter"
],
[
"투싼",
"Tucson"
],
[
"니로",
"Niro"
],
[
"레이",
"Ray"
],
[
"봉고",
"Bongo"
],
[
"모닝",
"Morning"
],
[
"코나",
"Kona"
],
[
"라보",
"Labo"
],
[
"베뉴",
"Venue"
],
[
"쏘울",
"Soul"
],
[
"로체",
"Lotze"
],
[
"골프",
"Golf"
],
[
"제타",
"Jetta"
],
[
"티록",
"T-Roc"
],
[
"폴로",
"Polo"
],
[
"벨라",
"Velar"
],
[
"캠리",
"Camry"
],
[
"큐브",
"Cube"
],
[
"마칸",
"Macan"
],
[
"쿠퍼",
"Cooper"
],
[
"모델",
"Model"
],
[
"화물",
" Cargo"
],
[
"현재",
"present"
],
[
"올뉴",
"All New "
],
[
"더뉴",
"The New "
],
[
"신형",
"New "
],
[
"디젤",
"Diesel"
],
[
"터보",
"Turbo"
],
[
"뉴",
"New "
],
[
"스타렉스",
"Starex"
],
[
"특장",
"Special-body"
],
[
"트럭",
"Truck"
],
[
"왜건",
"Wagon"
],
[
"웨건",
"Wagon"
],
[
"장애인용",
"Disabled-use"
],
[
"해치백",
"Hatchback"
],
[
"세이프티팩",
"Safety Pack"
],
[
"액티언",
"Actyon"
],
[
"장축저상",
"Long Low-floor"
],
[
"저상",
"Low-floor"
],
[
"싱글컴프",
"Single Comp"
],
[
"듀얼컴프",
"Dual Comp"
],
[
"트윈컴프",
"Twin Comp"
],
[
"시빅",
"Civic"
],
[
"뷰티풀",
"Beautiful"
],
[
"뷰티",
"Beauty"
],
[
"디자인라인",
"Design Line"
],
[
"하이-슈퍼",
"Hi-Super"
],
[
"렌터카용",
"Rental"
],
[
"렌터카",
"Rental"
],
[
"피버",
"Fever"
],
[
"에코",
"Eco"
],
[
"수직형",
"Vertical"
],
[
"2단",
"2-tier"
],
[
"케어플러스",
"Care Plus"
],
[
"크로스컨트리",
"Cross Country"
],
[
"패키지",
"Package"
],
[
"전기",
"Electric"
],
[
"에어로타운",
"Aero Town"
],
[
"에어로",
"Aero"
],
[
"표준형",
"Standard"
],
[
"휠체어",
"Wheelchair"
],
[
"리프트",
"Lift"
],
[
"얼티밋에디션",
"Ultimate Edition"
],
[
"얼티밋",
"Ultimate"
],
[
"메트로",
"Metro"
],
[
"밀리언스페셜",
"Million Special"
],
[
"알칸타라팩",
"Alcantara Pack"
],
[
"코어",
"Core"
],
[
"수동식",
"Manual"
],
[
"카고",
"Cargo"
],
[
"모던",
"Modern"
],
[
"스폐셜",
"Special"
],
[
"스페셜",
"Special"
],
[
"어메이징",
"Amazing"
],
[
"냉온장탑차",
"Hot/Cold Box Truck"
],
[
"스마트팩",
"Smart Pack"
],
[
"아머",
"Armor"
],
[
"스포트백",
"Sportback"
],
[
"프리미어",
"Premier"
],
[
"도요타",
"Toyota"
],
[
"익스클루시브",
"Exclusive"
],
[
"프레스티지",
"Prestige"
],
[
"노블레스",
"Noblesse"
],
[
"시그니처",
"Signature"
],
[
"인스퍼레이션",
"Inspiration"
],
[
"캘리그래피",
"Calligraphy"
],
[
"프리미엄",
"Premium"
],
[
"럭셔리",
"Luxury"
],
[
"스마트",
"Smart"
],
[
"트렌디",
"Trendy"
],
[
"그랜드",
"Grand"
],
[
"스포츠백",
"Sportback"
],
[
"킹캡",
"King Cab"
],
[
"더블캡",
"Double Cab"
],
[
"슈퍼캡",
"Super Cab"
],
[
"경찰용",
"Police"
],
[
"그란카브리오",
"GranCabrio"
],
[
"그랑",
"Grand"
],
[
"그립컨트롤",
"Grip Control"
],
[
"기어에디션",
"Gear Edition"
],
[
"다용도탑차",
"Multi-purpose Box Truck"
],
[
"라인팩",
"Line Pack"
],
[
"라이트",
"Light"
],
[
"라인",
"Line"
],
[
"럭스",
"Lux"
],
[
"렌트카",
"Rental"
],
[
"룩스",
"Luxe"
],
[
"리프",
"Leaf"
],
[
"마스터",
"Master"
],
[
"머스탱",
"Mustang"
],
[
"무라노",
"Murano"
],
[
"밸류",
"Value"
],
[
"베스트",
"Best"
],
[
"볼트",
"Bolt"
],
[
"블루",
"Blue"
],
[
"새도우",
"Shadow"
],
[
"세븐",
"Seven"
],
[
"센서리",
"Sensory"
],
[
"슈팅브레이크",
"Shooting Brake"
],
[
"스타일에디션",
"Style Edition"
],
[
"스팩",
"Spec"
],
[
"스펙",
"Spec"
],
[
"썸멈",
"Summum"
],
[
"섬멈",
"Summum"
],
[
"쏠라티",
"Solati"
],
[
"아이코닉",
"Iconic"
],
[
"아트컬렉션",
"Art Collection"
],
[
"악티브",
"Active"
],
[
"액티브",
"Active"
],
[
"알뤼르",
"Allure"
],
[
"어드밴스드",
"Advanced"
],
[
"어드밴스",
"Advance"
],
[
"에센셜",
"Essential"
],
[
"에티션",
"Edition"
],
[
"에디션",
"Edition"
],
[
"오딧세이",
"Odyssey"
],
[
"와일드트랙",
"Wildtrak"
],
[
"와일드",
"Wild"
],
[
"위트",
"Wit"
],
[
"유니크",
"Unique"
],
[
"이그제큐티브",
"Executive"
],
[
"주년",
"th Anniversary"
],
[
"카운티",
"County"
],
[
"콜레오스",
"Koleos"
],
[
"쿨멘",
"Coolmen"
],
[
"클럽맨",
"Clubman"
],
[
"택시",
"Taxi"
],
[
"토러스",
"Taurus"
],
[
"티지",
"TG"
],
[
"파워",
"Power"
],
[
"팝",
"Pop"
],
[
"퍼스트",
"First"
],
[
"프리미에르",
"Premiere"
],
[
"하이트림",
"High Trim"
],
[
"화이트",
"White"
],
[
"활어차",
"Live Fish Truck"
],
[
"그레이",
"Grey"
],
[
"플레이",
"Play"
],
[
"브레이크",
"Brake"
],
[
"레이스",
"Race"
],
[
"어드밴티지",
"Advantage"
],
[
"에비뉴",
"Avenue"
],
[
"팩",
" Pack"
],
[
"블랙",
"Black "
],
[
"스파이더",
"Spyder"
],
[
"(일반인)",
"(general use)"
],
[
"일반인",
"General use"
],
[
"(하이)",
"(High)"
],
[
"그린시티",
"Green City"
],
[
"레더",
"Leather"
],
[
"무쏘",
"Musso"
],
[
"미닫이탑차",
"Sliding-door Box Truck"
],
[
"브라운",
"Brown"
],
[
"스타일패키지",
"Style Package"
],
[
"시그니쳐",
"Signature"
],
[
"시에나",
"Sienna"
],
[
"재즈",
"Jazz"
],
[
"쿠가",
"Kuga"
],
[
"트랜디",
"Trendy"
],
[
"티타늄",
"Titanium"
],
[
"펠린",
"Feline"
],
[
"피카소",
"Picasso"
]
],
"WORD": {
"더": "The",
"올": "All",
"디": "The",
"뉴": "New",
"프레스티지": "Prestige",
"프리미엄": "Premium",
"모던": "Modern",
"노블레스": "Noblesse",
"럭셔리": "Luxury",
"시그니처": "Signature",
"익스클루시브": "Exclusive",
"트렌디": "Trendy",
"스마트": "Smart",
"4매틱": "4MATIC",
"4매틱+": "4MATIC+",
"렌터카": "(ex-rental)",
"기본형": "Base",
"스페셜": "Special",
"콰트로": "quattro",
"초장축": "Super Long",
"아방가르드": "Avantgarde",
"스포츠": "Sport",
"화물": "Cargo",
"르블랑": "Le Blanc",
"플러스": "Plus",
"최고급형": "Top Trim",
"스타일": "Style",
"밴": "Van",
"스탠다드": "Standard",
"카고": "Cargo",
"슈퍼캡": "Super Cab",
"캘리그래피": "Calligraphy",
"프리미어": "Premier",
"인스퍼레이션": "Inspiration",
"다이나믹": "Dynamic",
"다이내믹": "Dynamic",
"디럭스": "Deluxe",
"킹캡": "King Cab",
"프라임": "Prime",
"스포츠팩": "Sport Pack",
"더블캡": "Double Cab",
"리미티드": "Limited",
"엣지": "Edge",
"롱레인지": "Long Range",
"블루모션": "BlueMotion",
"에디션": "Edition",
"투어러": "Tourer",
"고급형": "High Trim",
"라인": "Line",
"쿠페": "Coupe",
"에어": "Air",
"싱글모터": "Single Motor",
"플래티넘": "Platinum",
"초이스": "Choice",
"마스터": "Master",
"M스포츠팩": "M Sport Pack",
"M스포츠": "M Sport",
"어스": "Earth",
"블랙": "Black",
"택시": "Taxi",
"장애인": "(disabled-use)",
"패밀리": "Family",
"라운지": "Lounge",
"하이리무진": "Hi-Limousine",
"내장탑차": "Box Truck",
"그랜드": "Grand",
"블루텍": "BlueTEC",
"마스터즈": "Masters",
"롱": "Long",
"레인지": "Range",
"윙바디": "Wing Body",
"5도어": "5-door",
"4도어": "4-door",
"베스트셀렉션": "Best Selection",
"리저브": "Reserve",
"테크노": "Techno",
"프레지던트": "President",
"밸류": "Value",
"그란투리스모(GT)": "Gran Turismo (GT)",
"카브리올레": "Cabriolet",
"냉동탑차": "Freezer Truck",
"냉장탑차": "Refrigerated Truck",
"엘레강스": "Elegance",
"컴포트": "Comfort",
"탑": "Top",
"노바": "Nova",
"볼드": "Bold",
"베리": "Very",
"하이내장탑차": "High Box Truck",
"스포트백": "Sportback",
"라이트": "Light",
"블루이피션시": "BlueEfficiency",
"골드": "Gold",
"비지니스": "Business",
"라벨": "Label",
"엘리트": "Elite",
"넥스트": "Next",
"x라인": "xLine",
"플러스형": "Plus",
"수동식": "Manual",
"표준캡": "Standard Cab",
"서밋": "Summit",
"슈퍼": "Super",
"슈프림": "Supreme",
"일반캡": "Regular Cab",
"인스크립션": "Inscription",
"LED팩": "LED Pack",
"로얄": "Royal",
"클럽": "Club",
"인텔리전트": "Intelligent",
"칸": "Khan",
"라인플러스": "Line Plus",
"퍼포먼스": "Performance",
"클래식": "Classic",
"프로": "Pro",
"유라시아": "Eurasia",
"컨버터블": "Convertible",
"장축": "Long Wheelbase",
"트랜스폼": "Transform",
"에어로다이나믹": "Aerodynamic",
"에어로다이니믹": "Aerodynamic",
"파이니스트": "Finest",
"블랙프리미엄": "Black Premium",
"크로스오버": "Crossover",
"루비콘": "Rubicon",
"밀리언": "Million",
"마이스터": "Meister",
"디자인": "Design",
"에이스": "Ace",
"하이": "High",
"쇼콜라브라운": "Chocolate Brown",
"팩": "Pack",
"온라인": "Online",
"VIP팩": "VIP Pack",
"네오": "Neo",
"어반": "Urban",
"헤리티지": "Heritage",
"잉크": "Ink",
"코치": "Coach",
"세이프티": "Safety",
"론지튜드": "Longitude",
"살룬": "Saloon",
"컬렉션": "Collection",
"장축고상": "Long High-deck",
"모멘텀": "Momentum",
"일반인": "(general use)",
"5링크": "5-link",
"드라이브": "Drive",
"전동식": "Electric",
"프라임팩": "Prime Pack",
"모던피버": "Modern Fever",
"그란쿠페": "Gran Coupe",
"밸류플러스": "Value Plus",
"브릴리언트": "Brilliant",
"R라인": "R-Line",
"판넬밴": "Panel Van",
"오버랜드": "Overland",
"조이": "Joy",
"5시트": "5-seat",
"투리스모": "Turismo",
"마이핏": "My Fit",
"버스": "Bus",
"모던플러스": "Modern Plus",
"액티브투어러": "Active Tourer",
"클러비": "Clubby",
"파크": "Park",
"투어링": "Touring",
"리얼": "Real",
"익스트림": "Extreme",
"베이직": "Basic",
"에투알": "Etoile",
"화이트바디": "White Body",
"블랙수트": "Black Suit",
"올스페이스": "Allspace",
"에스": "S",
"드날리": "Denali",
"세단": "Sedan",
"셀리브리티": "Celebrity",
"아웃도어": "Outdoor",
"블랙라벨": "Black Label",
"하이슈퍼": "High Super",
"모던스페셜": "Modern Special",
"어린이보호차": "(school bus)",
"스타일피버": "Style Fever",
"리빅": "Livic",
"컨비니언스": "Convenience",
"앰뷸런스": "Ambulance",
"일반형": "Standard",
"유로코치": "Euro Coach",
"퍼펙트": "Perfect",
"보그": "Vogue",
"영업용": "(commercial)",
"라인에디션": "Line Edition",
"GT라인": "GT-Line",
"디럭스팩": "Deluxe Pack",
"2.0터보": "2.0 Turbo",
"아반트": "Avant",
"파워게이트": "Power Gate",
"에코부스트": "EcoBoost",
"포트폴리오": "Portfolio",
"노블": "Noble",
"법인전용": "(corporate)",
"퓨어": "Pure",
"그란루쏘": "GranLusso",
"섬멈": "Summum",
"스마트스페셜": "Smart Special",
"크리에이티브": "Creative",
"그루브": "Groove",
"스타": "Star",
"어드벤처": "Adventure",
"4모션": "4MOTION",
"트윈컴프": "Twin Comp",
"아트": "Art",
"스페셜에디션": "Special Edition",
"바이퓨얼": "Bi-Fuel",
"랜드마크": "Landmark",
"테크": "Tech",
"마제스티": "Majesty",
"레드라인": "Redline",
"밀레니얼": "Millennial",
"엑셀런스": "Excellence",
"어린이버스": "(school bus)",
"리무진": "Limousine",
"경제형": "Economy",
"하이퍼": "Hyper",
"엔트리": "Entry",
"F스포츠": "F Sport",
"사하라": "Sahara",
"터보디젤": "Turbo Diesel",
"패션": "Fashion",
"스페셜팩": "Special Pack",
"월드컵": "World Cup",
"이노베이션": "Innovation",
"미드": "Mid",
"럭셔리라인": "Luxury Line",
"롱카고": "Long Cargo",
"드림": "Dream",
"현재)": "present)",
"일렉트릭": "Electric",
"하이브리드": "Hybrid",
"가솔린": "Gasoline",
"디젤": "Diesel",
"터보": "Turbo",
"비전100": "Vision100",
"기아": "Kia",
"렉스턴W": "Rexton W",
"코란도C": "Korando C",
"디스커버리5": "Discovery 5",
"모델": "Model",
"뉴기아": "New Kia",
"뉴라이즈": "New Rise",
"LF쏘나타": "LF Sonata",
"YF쏘나타": "YF Sonata",
"NF쏘나타": "NF Sonata",
"제네시스DH": "Genesis DH",
"신형K5": "New K5",
"3인승(스마트)": "3-seater (Smart)",
"세부등급": "",
"없음": "",
"도요타": "Toyota",
"렌터카용": "(ex-rental)",
"장애인용": "(disabled-use)",
"레이": "Ray",
"이-밸류": "E-Value",
"(일반인)": "(general use)",
"(하이)": "(High)"
}
};
