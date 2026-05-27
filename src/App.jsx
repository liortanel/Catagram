import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./components/Header";
import Feed from "./components/Feed";
import Sidebar from "./components/Sidebar";
import Profile from "./components/Profile";
import PostModal from "./components/PostModal";
import userData from "./data/userData";
import { fakeComments, captions } from "./data/commentsData";
import "./App.css";
function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState("feed");
  const [selectedPost, setSelectedPost] = useState(null);
  useEffect(() => {
    async function fetchCats() {
      try {
        const response = await axios.get(
          "https://api.thecatapi.com/v1/images/search",
          {
            params: { limit: 10, mime_types: "jpg,png" },
          }
        );
        const fakeDates = [
          "HACE 2 HORAS",
          "HACE 5 HORAS",
          "HACE 1 DÍA",
          "HACE 2 DÍAS",
          "HACE 3 DÍAS",
          "HACE 4 DÍAS",
          "HACE 5 DÍAS",
          "HACE 1 SEMANA",
          "HACE 2 SEMANAS",
          "HACE 3 SEMANAS",
        ];
        const parsedPosts = response.data.map((cat, index) => ({
          id: cat.id,
          imageUrl: cat.url,
          caption: captions[index % captions.length],
          likes: Math.floor(Math.random() * 800) + 50,
          comments: fakeComments[index % fakeComments.length],
          date: fakeDates[index % fakeDates.length],
        }));
        setPosts(parsedPosts);
      } catch (error) {
        console.error("Error al cargar imágenes:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchCats();
  }, []);
  return (
    <div className="app">
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        user={userData}
      />
      <main className="main-content">
        {currentView === "feed" ? (
          <div className="feed-layout">
            <div className="feed-column">
              <Feed
                posts={posts}
                user={userData}
                onSelectPost={setSelectedPost}
                loading={loading}
              />
            </div>
            <Sidebar user={userData} setCurrentView={setCurrentView} />
          </div>
        ) : (
          <Profile user={userData} posts={posts} />
        )}
      </main>
      {}
      {selectedPost && currentView === "feed" && (
        <PostModal
          post={selectedPost}
          user={userData}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </div>
  );
}
export default App;
