import img4 from "../img/4.webp";
import img5 from "../img/5.webp";
import img6 from "../img/6.webp";
import img7 from "../img/7.webp";
import img8 from "../img/8.webp";
import img9 from "../img/9.webp";
import img10 from "../img/10.webp";
import img11 from "../img/11.webp";
import img12 from "../img/12.webp";
import img13 from "../img/13.webp";

const Movielist = [
    {
        id: 1,
        image: img4,
        title: "Hai Jawani Toh Ishq Hona Hai",
        genre: "Commedy/Romentic",
        rating: "8.1/10",
        time: "2h 10m",
        language: "Hindi",

        cast: [
            {
                id: 1,
                name: "Varun Dhawan",
                role: "Actor",
                image: require("../img/19.avif"),
            },
            {
                id: 2,
                name: "Mrunal Thakur",
                role: "Actor",
                image: require("../img/20.avif"),
            },

            {
                id: 3,
                name: "Pooja Hegde",
                role: "Actor",
                image: require("../img/23.avif"),
            },

            {
                id: 4,
                name: "Maniesh Paul",
                role: "Actor",
                image: require("../img/24.avif"),
            },

            {
                id: 5,
                name: "Chunky Panday",
                role: "Actor",
                image: require("../img/25.avif"),
            },
            {
                id: 6,
                name: "Jimmy Sheirgill",
                role: "Actor",
                image: require("../img/26.avif"),
            },

            {
                id: 7,
                name: "Mouni Roy",
                role: "Actor",
                image: require("../img/27.avif"),
            },

            {
                id: 7,
                name: "Rakesh Bedi",
                role: "Actor",
                image: require("../img/28.avif"),
            },
        ],
    },

    {
        id: 2,
        image: img5,
        title: "Chand Mera Dil",
        genre: "Drama/Musical/Romantic",
        rating: "7.5/10",
        time: "2h 20m",
        language: "Hindi",

        cast: [
            {
                id: 3,
                name: "Ananya Panday",
                role: "Chandni",
                image: require("../img/21.avif"),
            },
            {
                id: 4,
                name: "Lakshya",
                role: "Aarav",
                image: require("../img/22.avif"),
            },
        ],
    },

    {
        id: 3,
        image: img6,
        title: "Krishnavataram Part 1: The Heart",
        genre: "Adventure/Devotional/Drama/Romantic",
        rating: "9.1/10",
        time: "2h 29m",
        language: "Hindi",

        cast: [
            {
                id: 5,
                name: "Jackie Shroff",
                role: "as Gopaldas Guruji ",
                image: require("../img/29.avif"),
            },
            {
                id: 6,
                name: "Siddharth Gupta",
                role: "as Krishna ",
                image: require("../img/30.avif"),
            },
            {
                id: 7,
                name: "Sanskruti Jayana",
                role: "as Satyabhama  ",
                image: require("../img/31.avif"),
            },

            {
                id: 8,
                name: "Sushmitha Bhat",
                role: "as Radha   ",
                image: require("../img/32.avif"),
            },

            {
                id: 9,
                name: "Nivaashiyni Krishnan",
                role: "as Rukmini ",
                image: require("../img/33.avif"),
            },

            {
                id: 10,
                name: "Jayaram Karthik",
                role: "as Satrajit",
                image: require("../img/34.avif"),
            },
            {
                id: 11,
                name: "Smrithi Srikanth",
                role: "as Subhadra ",
                image: require("../img/35.avif"),
            },
        ],
    },

    {
        id: 4,
        image: img7,
        title: "Pati Patni Aur Woh Do",
        genre: "Comedy/Romantic",
        rating: "8.4/10",
        time: "1h 57m",
        language: "English",

        cast: [
            {
                id: 7,
                name: "Tom Hardy",
                role: "Lead",
                image: require("../img/21.avif"),
            },
            {
                id: 8,
                name: "Emma Stone",
                role: "Lead",
                image: require("../img/22.avif"),
            },
        ],
    },

    {
        id: 5,
        image: img8,
        title: "Kabanda",
        genre: "Supernatural/Thriller",
        rating: "7.8/10",
        time: "2h 15m",
        language: "Hindi",

        cast: [
            {
                id: 9,
                name: "Vijay Deverakonda",
                role: "Hero",
                image: require("../img/19.avif"),
            },
            {
                id: 10,
                name: "Rashmika Mandanna",
                role: "Heroine",
                image: require("../img/20.avif"),
            },
        ],
    },

    {
        id: 6,
        image: img9,
        title: "Dharpakad",
        genre: "Crime/Drama/Thriller",
        rating: "8.9/10",
        time: "1h 57m",
        language: "Gujarati",

        cast: [
            {
                id: 11,
                name: "Malhar Thakar",
                role: "Lead",
                image: require("../img/21.avif"),
            },
            {
                id: 12,
                name: "Monal Gajjar",
                role: "Lead",
                image: require("../img/22.avif"),
            },
        ],
    },

    {
        id: 7,
        image: img10,
        title: "Obsession",
        genre: "Horror/Thriller",
        rating: "8.9/10",
        time: "1h 50m",
        language: "English",

        cast: [
            {
                id: 13,
                name: "Chris Evans",
                role: "Lead",
                image: require("../img/19.avif"),
            },
            {
                id: 14,
                name: "Ana de Armas",
                role: "Lead",
                image: require("../img/20.avif"),
            },
        ],
    },

    {
        id: 8,
        image: img11,
        title: "Shubh Mangal Dhamal",
        genre: "Comedy",
        rating: "9.3/10",
        time: "2h 15m",
        language: "Gujarati",

        cast: [
            {
                id: 15,
                name: "Yash Soni",
                role: "Hero",
                image: require("../img/21.avif"),
            },
            {
                id: 16,
                name: "Kinjal Rajpriya",
                role: "Heroine",
                image: require("../img/22.avif"),
            },
        ],
    },

    {
        id: 9,
        image: img12,
        title: "Dhabkaaro",
        genre: "Drama",
        rating: "8.6/10",
        time: "2h 9m",
        language: "Gujarati",

        cast: [
            {
                id: 17,
                name: "Pratik Gandhi",
                role: "Lead",
                image: require("../img/19.avif"),
            },
            {
                id: 18,
                name: "Shraddha Dangar",
                role: "Lead",
                image: require("../img/20.avif"),
            },
        ],
    },

    {
        id: 10,
        image: img13,
        title: "Peddi",
        genre: "Action/Drama/Sports",
        rating: "8.6/10",
        time: "3h 9m",
        language: "Hindi",

        cast: [
            {
                id: 19,
                name: "Ram Charan",
                role: "Peddi",
                image: require("../img/21.avif"),
            },
            {
                id: 20,
                name: "Janhvi Kapoor",
                role: "Female Lead",
                image: require("../img/22.avif"),
            },
        ],
    },
];

export default Movielist;