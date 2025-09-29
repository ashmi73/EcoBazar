import { IpreHeader, IpreCall, CategoriesData, PopularProduct, BannersData } from "../types/types";
import { NavItem } from "../types/types";
import { BANNER_IMAGE, CLIENT_IMAGE, COMPANY_LOGO, INSTAGRAM_IMAGE, LATEST_News_IMAGE, PRODUCTS_IMAGE, STATICS_IMAGE } from "./StaticImg";

export const preHeaderData: IpreHeader = {
    title: "Store Location: Lincoln-344, Illinois, chicago, USA"
}

export const preCalldata: IpreCall = {
    title: "(219) 555-0114"
}

export const navItems: NavItem[] = [
    {
        name: "Home",
        path: "/home"
    },
    {
        name: "Shop",
        path: "/shop"
    },
    {
        name: "Pages",
        path: "/pages"
    },
    {
        name: "Blog",
        path: "/blog"
    },
    {
        name: "About Us",
        path: "/about"
    },
    {
        name: "Contact Us",
        path: "/contact"
    },
];


export const CategoryData: CategoriesData = [
    {
        title: "Fresh Fruit",
        image: STATICS_IMAGE.Fruits,
    },

    {
        title: "Fresh Vegetables",
        image: STATICS_IMAGE.Vegetables,
    },

    {
        title: "Meat & Fish",
        image: STATICS_IMAGE.Meat,
    },

    {
        title: "Snacks",
        image: STATICS_IMAGE.Snacks,
    },

    {
        title: "Beverages",
        image: STATICS_IMAGE.Beverages,
    },

    {
        title: "Beauty & Health",
        image: STATICS_IMAGE.Beauty,
    },

    {
        title: "Bread & Bakery",
        image: STATICS_IMAGE.Bread,
    },

    {
        title: "Baking Needs",
        image: STATICS_IMAGE.Baking,
    },

    {
        title: "Cooking",
        image: STATICS_IMAGE.cooking,
    },

    {
        title: "Diabetic Food",
        image: STATICS_IMAGE.diabetic,
    },

    {
        title: "Dish Detergents",
        image: STATICS_IMAGE.dish,
    },

    {
        title: "Oils",
        image: STATICS_IMAGE.oil,
    },
];

export const PopularProducts: PopularProduct[] = [
    {
        id: 1,
        title: "Green Apple",
        image: PRODUCTS_IMAGE.apple,
        price: "$14.99"
    },
    {
        id: 2,
        title: "Fresh Indian Malta",
        image: PRODUCTS_IMAGE.malta,
        price: "$20.00"
    },
    {
        id: 3,
        title: "Chinese Cabbage",
        image: PRODUCTS_IMAGE.cabbage,
        price: "$12.00",
    },

    {
        id: 4,
        title: "Green Lettuce",
        image: PRODUCTS_IMAGE.lettuce,
        price: "$9.00",
    },

    {
        id: 5,
        title: "Eggplant",
        image: PRODUCTS_IMAGE.eggPlant,
        price: "$34.00",
    },
    {
        id: 6,
        title: "Big Potatoes",
        image: PRODUCTS_IMAGE.potato,
        price: "$20.00",
    },

    {
        id: 7,
        title: "Corns",
        image: PRODUCTS_IMAGE.corn,
        price: "$20.00",
    },

    {
        id: 8,
        title: " Fresh Cauliflower",
        image: PRODUCTS_IMAGE.cauliflower,
        price: "$12.00",
    },

    {
        id: 9,
        title: "Green Capsicum",
        image: PRODUCTS_IMAGE.capsicum,
        price: "$9.00",
    },

    {
        id: 10,
        title: "Green Chill",
        image: PRODUCTS_IMAGE.chill,
        price: "$34.00",
    },
    {
        id: 11,
        title: "Green Apple",
        price: "$12.00",
        image: PRODUCTS_IMAGE.GreenApple
    },
    {
        id: 12,
        title: "Red Chili",
        price: "$12.00",
        image: PRODUCTS_IMAGE.RedChill
    },
    {
        id: 13,
        title: "Red Tomato",
        price: "$9.00",
        image: PRODUCTS_IMAGE.RedTomato
    },
    {
        id: 14,
        title: "Surjapur Mango",
        price: "$34.00",
        image: PRODUCTS_IMAGE.Surjapur
    }, 
]


export const BannerData: BannersData = [
    {
        id: 35,
        title: "Sale of the Month",
        subtitle: "Best Deals",
        image: BANNER_IMAGE.saleOfMonth,
        price: "",
    },

    {
        id: 36,
        title: "Low-Fat meat",
        subtitle: "85% Fat Free",
        price: "$79.99",
        image: BANNER_IMAGE.lowFatMeat
    },

    {
        id: 37,
        title: "Fresh Fruit",
        subtitle: "Summer Sale",
        price: "64% OFF",
        image: BANNER_IMAGE.freshFruits,
    },
]
export const LatestNews = [
    {
        id: 38,
        img: LATEST_News_IMAGE.orange,
        titleA: 'Food',
        titleB: 'By Admin',
        titleC: "65 Comments",
        subtitle: "Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.",
    },
    {
        id: 39,
        img: LATEST_News_IMAGE.salad,
        titleA: 'Food',
        titleB: 'By Admin',
        titleC: '65 Comments',
        subtitle: "Eget lobortis lorem lacinia. Vivamus pharetra semper,",
    },
    {
        id: 40,
        img: LATEST_News_IMAGE.egg,
        titleA: 'Food',
        titleB: '  Admin',
        titleC: '65 Comments',
        subtitle: "Maecenas blandit risus elementum mauris malesuada.",
    },
];

export const Testimonials = [
   {
            id: 41,
            img:CLIENT_IMAGE.RobertFox,
            subtitle: "Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna dictum, bibendum cursus velit sodales. Donec sed neque eget",
            name: "Robert Fox",
            person: "Customer",
        },
        {
            id: 42,
            img: CLIENT_IMAGE.Dianne,
            subtitle: "Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna dictum, bibendum cursus velit sodales. Donec sed neque eget",
            name: "Dianne Russell",
            person: "Customer",
        },
        {
            id: 43,
            img: CLIENT_IMAGE.Eleanor,
            subtitle: "Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna dictum, bibendum cursus velit sodales. Donec sed neque eget",
            name: "Eleannor pena",
            person: "Customer",
        },
]
export const CompanyLogo = [
    {
        image: COMPANY_LOGO.steps,
    },
    {
        image: COMPANY_LOGO.mango,
    },
    {
        image: COMPANY_LOGO.foodNetwork,
    },
    {
        image: COMPANY_LOGO.foodUK,
    },
    {
        image: COMPANY_LOGO.bookOff,
    },
    {
        image: COMPANY_LOGO.Gseries,
    },
];

export const Instagram = [
    {
        image: INSTAGRAM_IMAGE.tomato,
    },
    {
        image: INSTAGRAM_IMAGE.leaf,
    },
    {
        image: INSTAGRAM_IMAGE.Leaftwo,
    },
    {
        image: INSTAGRAM_IMAGE.Chill,
    },
    {
        image: INSTAGRAM_IMAGE.Saag,
    },
    {
        image: INSTAGRAM_IMAGE.water,
    },
]

export const products = [
    {
        id: 44,
        title: "Big Potatoes",
        img: PRODUCTS_IMAGE.potato,
        price: "$14.99",
        quantity: 1,
        Image: [
            PRODUCTS_IMAGE.potato,
            PRODUCTS_IMAGE.potato,
            PRODUCTS_IMAGE.potato,
            PRODUCTS_IMAGE.potato,
        ],
    },
    {
        id: 45,
        title : "Chines Cabbage",
        img: PRODUCTS_IMAGE.cabbage,
        price: "$12.00",
        quantity: 1,
        Image: [
            PRODUCTS_IMAGE.cabbage,
            PRODUCTS_IMAGE.cabbage,
            PRODUCTS_IMAGE.cabbage,
            PRODUCTS_IMAGE.cabbage,
        ],
    },
    {
        id: 46,
        title: "Ladies Finger",
        img: PRODUCTS_IMAGE.corn,
        price: "$14.99",
        quantity: 1,
        Image: [
            PRODUCTS_IMAGE.corn,
            PRODUCTS_IMAGE.corn,
            PRODUCTS_IMAGE.corn,
            PRODUCTS_IMAGE.corn,
        ],
    },
    {
        id: 47,
        title: "Eggplant",
        img: PRODUCTS_IMAGE.eggPlant,
        price: "$14.99",
        quantity: 1,
        Image: [
            PRODUCTS_IMAGE.eggPlant,
            PRODUCTS_IMAGE.eggPlant,
            PRODUCTS_IMAGE.eggPlant,
            PRODUCTS_IMAGE.eggPlant,
        ],
    },
    {
        id:48,
        title: "fresh Cauliflower",
        img: PRODUCTS_IMAGE.cauliflower,
        price: "$14.99",
        quantity: 1,
        Image: [
            PRODUCTS_IMAGE.cauliflower,
            PRODUCTS_IMAGE.cauliflower,
            PRODUCTS_IMAGE.cauliflower,
            PRODUCTS_IMAGE.cauliflower,
        ],
    },
    {
        id:49,
        title: "Green Apple",
        img: PRODUCTS_IMAGE.GreenApple,
        price: "$14.99",
        quantity: 1,
        Image: [
            PRODUCTS_IMAGE.GreenApple,
            PRODUCTS_IMAGE.GreenApple,
            PRODUCTS_IMAGE.GreenApple,
            PRODUCTS_IMAGE.GreenApple,
        ],
    },
    {
        id: 50,
        title: "Green Capsicum",
        img: PRODUCTS_IMAGE.capsicum,
        price: "$14.99",
        quantity: 1,
        Image: [
            PRODUCTS_IMAGE.capsicum,
            PRODUCTS_IMAGE.capsicum,
            PRODUCTS_IMAGE.capsicum,
            PRODUCTS_IMAGE.capsicum,
        ],
    },
    {
        id: 51,
        title: "Green Chill",
        img: PRODUCTS_IMAGE.chill,
        price: "$14.99",
        quantity: 1,
        Image: [
            PRODUCTS_IMAGE.chill,
            PRODUCTS_IMAGE.chill,
            PRODUCTS_IMAGE.chill,
            PRODUCTS_IMAGE.chill,
        ],
    },
    {
        id:52,
        title: "Green Cucumber",
        img: PRODUCTS_IMAGE.cucumber,
        price: "$14.99",
        quantity: 1,
        Image: [
            PRODUCTS_IMAGE.cucumber,
            PRODUCTS_IMAGE.cucumber,
            PRODUCTS_IMAGE.cucumber,
            PRODUCTS_IMAGE.cucumber,
        ],
    },
    {
        id: 53,
        title: "Green Lettuce",
        img: PRODUCTS_IMAGE.lettuce,
        price: "$14.99",
        quantity: 1,
        Image: [
            PRODUCTS_IMAGE.lettuce,
            PRODUCTS_IMAGE.lettuce,
            PRODUCTS_IMAGE.lettuce,
            PRODUCTS_IMAGE.lettuce,
        ],
    },
    {
        id: 54,
        title:"ladies Finger",
        img: PRODUCTS_IMAGE.ladyfinger,
        price: "$14.99",
        quantity: 1,
        Image:[
            PRODUCTS_IMAGE.ladyfinger,
            PRODUCTS_IMAGE.ladyfinger,
            PRODUCTS_IMAGE.ladyfinger,
            PRODUCTS_IMAGE.ladyfinger,
        ]
    },
    {
        id:55,
        title:"Green Capsicum",
        img: PRODUCTS_IMAGE.capsicum,
        price: "$14.99",
        quantity: 1,
        Image: [
            PRODUCTS_IMAGE.capsicum,
            PRODUCTS_IMAGE.capsicum,
            PRODUCTS_IMAGE.capsicum,
            PRODUCTS_IMAGE.capsicum,
        ]
    },
    {
        id:56,
        title: 'Red Chili',
        img: PRODUCTS_IMAGE.RedChill,
        price: "$14.99",
        quantity: 1,
        Image: [
            PRODUCTS_IMAGE.RedChill,
            PRODUCTS_IMAGE.RedChill,
            PRODUCTS_IMAGE.RedChill,
            PRODUCTS_IMAGE.RedChill,
        ]
    },
    {
        id: 57,
        title: "Red Tomato",
        img: PRODUCTS_IMAGE.RedTomato,
        price: "$14.99",
        quantity: 1,
        Image: [
            PRODUCTS_IMAGE.RedTomato,
            PRODUCTS_IMAGE.RedTomato,
            PRODUCTS_IMAGE.RedTomato,
            PRODUCTS_IMAGE.RedTomato,
        ]
    },
    {
        id: 58,
        title: "fresh Mango",
        img: PRODUCTS_IMAGE.Surjapur,
        price: "$14.99",
        quantity: 1,
        Image: [
            PRODUCTS_IMAGE.Surjapur,
            PRODUCTS_IMAGE.Surjapur,
            PRODUCTS_IMAGE.Surjapur,
            PRODUCTS_IMAGE.Surjapur,
        ]
    },
]

export const SaleProduct = [
    {
        id:59,
        image:PRODUCTS_IMAGE.RedChill,
        title: "Red Capsicum",
        price: "$32.00"
    },
    {
        id:60,
        image: PRODUCTS_IMAGE.Surjapur,
        title: "Surjapur Mango",
        price: "$24.00"
    },
    {
        id:61,
        image: PRODUCTS_IMAGE.capsicum,
        title: "Green Capsicum",
        price: "$32.00"
    },
]