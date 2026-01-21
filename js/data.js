const siteData = {
    // ================= VEHICLES =================
    vehicles: {
        cars: [
            {
                id: 'elegy',
                name: 'Annis Elegy RH8',
                price: '$ 95,000',
                speed: '190 km/h',
                accel: '4.2 s',
                trunk: '50 kg',
                desc: 'Легендарный японский спорткар.',
                image: 'https://wiki.majestic-rp.ru/uploads/images/vehicles/car/elegy.png'
            },
            {
                id: 'banshee',
                name: 'Bravado Banshee',
                price: '$ 240,000',
                speed: '210 km/h',
                accel: '3.8 s',
                trunk: '40 kg',
                desc: 'Американская классика с мощным V8.',
                image: 'https://wiki.majestic-rp.ru/uploads/images/vehicles/car/banshee.png'
            },
            {
                id: 'turismo',
                name: 'Grotti Turismo R',
                price: '$ 1,500,000',
                speed: '315 km/h',
                accel: '2.9 s',
                trunk: '20 kg',
                desc: 'Гиперкар для трека.',
                image: 'https://wiki.majestic-rp.ru/uploads/images/vehicles/car/turismor.png'
            },
            {
                id: 'chiron19',
                name: 'Truffade Shiron',
                price: '$ 29,600,000',
                speed: '360 km/h',
                accel: '2.4 s',
                trunk: '70 kg',
                desc: 'Роскошь и скорость в одном флаконе.',
                image: 'https://wiki.majestic-rp.ru/uploads/images/vehicles/irl/chiron19.png'
            }
        ],
        helicopters: [
            {
                id: 'volatus',
                name: 'Buckingham Volatus',
                price: '$ 300,000,000',
                speed: '280 km/h',
                desc: 'Элитный вертолет с высокой скоростью.',
                image: 'https://wiki.majestic-rp.ru/uploads/images/vehicles/helicopter/volatus.png'
            },
            {
                id: 'swift2',
                name: 'Buckingham Swift Deluxe',
                price: '$ 240,000,000',
                speed: '270 km/h',
                desc: 'Золотой стандарт частной авиации.',
                image: 'https://wiki.majestic-rp.ru/uploads/images/vehicles/helicopter/swift2.png'
            }
        ],
        motorcycles: [
            {
                id: 'bati',
                name: 'Pegassi Bati 801',
                price: '$ 15,000',
                speed: '210 km/h',
                desc: 'Спортбайк с отличным соотношением цены.',
                image: 'https://wiki.majestic-rp.ru/uploads/images/vehicles/motorcycle/bati.png'
            },
            {
                id: 'hakuchou',
                name: 'Shitzu Hakuchou',
                price: '$ 35,000',
                speed: '220 km/h',
                desc: 'Мощный байк для дрэг-рейсинга.',
                image: 'https://wiki.majestic-rp.ru/uploads/images/vehicles/motorcycle/hakuchou.png'
            }
        ],
        trucks: [
            {
                id: 'pounder',
                name: 'MTL Pounder',
                price: '$ 600,000',
                speed: '110 km/h',
                desc: 'Тяжелый грузовик для крупных поставок.',
                image: 'https://wiki.majestic-rp.ru/uploads/images/vehicles/commercial/pounder.png'
            }
        ],
        boats: [
            {
                id: 'seashark',
                name: 'Speedophile Seashark',
                price: '$ 17,000',
                speed: '100 km/h',
                desc: 'Водный мотоцикл для активного отдыха.',
                image: 'https://wiki.majestic-rp.ru/uploads/images/vehicles/boat/seashark.png'
            }
        ],
        bicycles: [
            {
                id: 'bmx',
                name: 'BMX',
                price: '$ 2,500',
                speed: '40 km/h',
                desc: 'Классический трюковой велосипед.',
                image: 'https://wiki.majestic-rp.ru/uploads/images/vehicles/bicycle/bmx.png'
            }
        ]
    },

    // ================= BUSINESSES =================
    businesses: {
        stores: [
            {
                id: 'shop_1',
                name: 'Магазин 24/7 #1',
                price: '$ 5,000,000',
                income: '$ 15,000 / день',
                type: 'Магазин',
                image: 'https://wiki.majestic-rp.ru/images/icons/business.png' // Generic
            },
            {
                id: 'shop_2',
                name: 'АЗС "Globe Oil"',
                price: '$ 25,000,000',
                income: '$ 50,000 / день',
                type: 'Заправка',
                image: 'https://wiki.majestic-rp.ru/images/icons/fuel.png' // Generic
            },
            {
                id: 'shop_3',
                name: 'Gun Shop #5',
                price: '$ 15,000,000',
                income: '$ 30,000 / день',
                type: 'Оружие',
                image: 'https://wiki.majestic-rp.ru/images/icons/gun.png' // Generic
            }
        ]
    },

    // ================= REAL ESTATE =================
    properties: {
        apartments: [
            {
                id: 'apt_1',
                name: 'Апартаменты #1024',
                price: '$ 150,000',
                garage: '2 места',
                class: 'Эконом',
                image: 'https://wiki.majestic-rp.ru/images/icons/house.png'
            },
            {
                id: 'house_1',
                name: 'Дом в Миррор-Парк',
                price: '$ 2,500,000',
                garage: '6 мест',
                class: 'Комфорт',
                image: 'https://wiki.majestic-rp.ru/images/icons/house_high.png'
            },
            {
                id: 'mansion_1',
                name: 'Особняк Вайнвуд',
                price: '$ 50,000,000',
                garage: '10 мест',
                class: 'Люкс',
                image: 'https://wiki.majestic-rp.ru/images/icons/mansion.png'
            }
        ]
    },

    // ================= CLOTHES =================
    clothes: {
        men: [
            {
                id: 'hoodie_white',
                name: 'Худи (Белое)',
                price: '$ 500',
                brand: 'Binco',
                image: 'https://wiki.majestic-rp.ru/uploads/images/clothes/male/tops/hoodie_white.png'
            },
            {
                id: 'jeans_black',
                name: 'Джинсы (Черные)',
                price: '$ 300',
                brand: 'Suburban',
                image: 'https://wiki.majestic-rp.ru/uploads/images/clothes/male/legs/jeans_black.png'
            }
        ],
        women: [
            {
                id: 'dress_red',
                name: 'Платье (Красное)',
                price: '$ 1,200',
                brand: 'Ponsonbys',
                image: 'https://wiki.majestic-rp.ru/uploads/images/clothes/female/tops/dress_red.png'
            }
        ]
    },

    // ================= CRAFTING =================
    crafting: [
        {
            item: 'Бронежилет (Light)',
            faction: 'LSPD / FIB',
            recipe: '5x Ткань, 2x Кевлар',
            time: '30 сек'
        },
        {
            item: 'Эпинефрин',
            faction: 'EMS',
            recipe: '2x Адреналин, 1x Шприц',
            time: '15 сек'
        },
        {
            item: 'Тяжелый дробовик',
            faction: 'Gangs',
            recipe: '15x Сталь, 5x Дерево, 5000$',
            time: '2 мин'
        }
    ]
};
