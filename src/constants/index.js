import { facebook, instagram, shieldTick, support, truckFast, twitter } from "../red/icons";
import { bigShoe1, bigShoe2, bigShoe3, customer1, customer2, shoe4, shoe5, shoe6, shoe7, thumbnailShoe1, thumbnailShoe2, thumbnailShoe3 } from "../red/images";

export const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about-us", label: "About Us" },
    { href: "#products", label: "Products" },
    { href: "#contact-us", label: "Contact Us" },
];

export const shoes = [
    {
        thumbnail: thumbnailShoe1,
        bigShoe: bigShoe1,
    },
    {
        thumbnail: thumbnailShoe2,
        bigShoe: bigShoe2,
    },
    {
        thumbnail: thumbnailShoe3,
        bigShoe: bigShoe3,
    },
];

export const statistics = [
    { value: '3', label: 'Brands' },
    { value: '423+', label: 'Shops' },
    { value: '12300k+', label: 'Customers' },
];

export const products = [
    {
        imgURL: shoe4,
        name: "Red Tape  Sneaker",
        price: "₹1,950.00",
    },
    {
        imgURL: shoe5,
        name: "White Mesh Shoes",
        price: "₹1379.00",
    },
    {
        imgURL: shoe6,
        name: "Red Tape Casual Shoes",
        price: "₹1,280.00",
    },
    {
        imgURL: shoe7,
        name: "Men Athleisure Shoes",
        price: "₹2,070.00",
    },
];

export const services = [
    {
        imgURL: truckFast,
        label: "Free shipping",
        subtext: "Enjoy seamless shopping with our complimentary shipping service."
    },
    {
        imgURL: shieldTick,
        label: "Secure Payment",
        subtext: "Experience worry-free transactions with our secure payment options."
    },
    {
        imgURL: support,
        label: "Love to help you",
        subtext: "Our dedicated team is here to assist you every step of the way."
    },
];

export const reviews = [
    {
        imgURL: customer1,
        customerName: 'Mukesh Rana',
        rating: 4.5,
        feedback: "The attention to detail and the quality of the product exceeded my expectations. Highly recommended!"
    },
    {
        imgURL: customer2,
        customerName: 'Ritu Kamra',
        rating: 4.5,
        feedback: "The product not only met but exceeded my expectations. I'll definitely be a returning customer!"
    }
];


export const footerLinks = [
    {
        title: "What's in Store",
        links: [
            { name: "Men", link: "/" },
            { name: "Women", link: "/" },
            { name: "Kids", link: "/" },
            { name: "Accessories", link: "/" },
            { name: "Gifting", link: "/" },
          
        ],
    },
    {
        title: "Help",
        links: [
            { name: "About us", link: "/" },
            { name: "FAQs", link: "/" },
            { name: "How it works", link: "/" },
            { name: "Privacy policy", link: "/" },
            { name: "Payment policy", link: "/" },
        ],
    },
    {
        title: "Get in touch",
        links: [
            { name: "customer@redtape.com", link: "mailto:customer@redtape.com" },
            { name: "+917836850000", link: "tel:+917836850000" },
        ],
    },
];

export const socialMedia = [
    { src: facebook, alt: "facebook logo" },
    { src: twitter, alt: "twitter logo" },
    { src: instagram, alt: "instagram logo" },
];