const product = {

  id: 1,

  name: "iPhone 15 Pro",

  price: 129999,

  rating: 4.8,

  description:
    "The iPhone 15 Pro features a titanium design, A17 Pro chip, and advanced camera system.",

  images: [

    "https://images.unsplash.com/photo-1592750475338-74b7b21085ab",

    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",

    "https://images.unsplash.com/photo-1580910051074-3eb694886505"

  ],

  specs: [

    {
      label: "Display",
      value: "6.1 inch Super Retina XDR"
    },

    {
      label: "Storage",
      value: "256 GB"
    },

    {
      label: "RAM",
      value: "8 GB"
    },

    {
      label: "Camera",
      value: "48 MP"
    },

    {
      label: "Battery",
      value: "3274 mAh"
    }

  ],

  colors: [

    "Black",

    "Blue",

    "White"

  ],

  sizes: [

    "128 GB",

    "256 GB",

    "512 GB"

  ]

};

export const relatedProducts = [

  {
    id: 2,
    name: "Samsung S24",
    price: 89999,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },

  {
    id: 3,
    name: "Google Pixel 9",
    price: 79999,
    image:
      "https://images.unsplash.com/photo-1580910051074-3eb694886505"
  },

  {
    id: 4,
    name: "OnePlus 13",
    price: 69999,
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab"
  }

];

export const reviews = [

  {
    id: 1,
    name: "Niharika",
    rating: 5,
    comment:
      "Amazing phone and excellent camera quality."
  },

  {
    id: 2,
    name: "Rahul",
    rating: 4,
    comment:
      "Performance is great and battery life is good."
  },

  {
    id: 3,
    name: "Sneha",
    rating: 5,
    comment:
      "Best smartphone experience."
  }

];

export default product;