import { useState } from "react";
import ImageCard from "./ImageCard";
import "./App.css";

const App = () => {
  const [category, setCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
  const images = [
    {
      id: 1,
      title: "Beautiful Nature",
      category: "Nature",
      image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600"
    },
    {
      id: 2,
      title: "Mountain View",
      category: "Nature",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600"
    },
    {
      id: 3,
      title: "Ocean View",
      category: "Nature",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600"
    },
    {
      id: 4,
      title: "Forest",
      category: "Nature",
      image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600"
    },
    {
      id: 5,
      title: "Waterfall",
      category: "Nature",
      image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=600"
    },
    {
      id: 6,
      title: "Sunset",
      category: "Nature",
      image: "https://images.unsplash.com/photo-1472120435266-53107fd0c44a?w=600"
    },
    {
      id: 7,
      title: "Cute Cat",
      category: "Animals",
      image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600"
    },
    {
      id: 8,
      title: "Beautiful Dog",
      category: "Animals",
      image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=600"
    },
    {
      id: 9,
      title: "Lion",
      category: "Animals",
      image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600"
    },
    {
      id: 10,
      title: "Elephant",
      category: "Animals",
      image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=600"
    },
    {
      id: 11,
      title: "Bird",
      category: "Animals",
      image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=600"
    },
    {
      id: 12,
      title: "Butterfly",
      category: "Animals",
      image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=600"
    },
    {
      id: 13,
      title: "Modern Building",
      category: "Architecture",
      image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600"
    },
    {
      id: 14,
      title: "City Building",
      category: "Architecture",
      image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=600"
    },
    {
      id: 15,
      title: "Modern House",
      category: "Architecture",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600"
    },
    {
      id: 16,
      title: "Beautiful Interior",
      category: "Architecture",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"
    },
    {
      id: 17,
      title: "City Street",
      category: "Architecture",
      image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600"
    },
    {
      id: 18,
      title: "Building Design",
      category: "Architecture",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600"
    },
    {
      id: 19,
      title: "Green Garden",
      category: "Nature",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600"
    },
    {
      id: 20,
      title: "Beautiful Flowers",
      category: "Nature",
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600"
    }
  ];
  const categories = ["All", "Nature", "Animals", "Architecture"];

  const filteredImages =
    category === "All"
      ? images
      : images.filter((item) => item.category === category);

  return (
    <div className="app">
      <header>
        <h1>My Image Gallery</h1>
        <p>Explore Beautiful Images</p>
      </header>

      <div className="filter-buttons">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="gallery">
        {filteredImages.map((item) => (
          <ImageCard
            key={item.id}
            title={item.title}
            category={item.category}
            image={item.image}
            onImageClick={setSelectedImage}
          />
        ))}
      </div>

      {selectedImage && (
        <div
          className="image-modal"
          onClick={() => setSelectedImage(null)}
        >
          <button className="close-btn">X</button>
          <img src={selectedImage} alt="Selected" />
        </div>
      )}

      <footer>
        <p>© 2026 My Image Gallery</p>
      </footer>
    </div>
  );
};

export default App;