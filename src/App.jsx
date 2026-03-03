// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import BlogListing from "./pages/BlogListing";
import BlogPost from "./pages/BlogPost";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// Admin Pages
import Login from "./admin/Login";
import AdminDashboard from "./admin/adminDashboard";
import PostsManager from "./admin/PostsManager";
import NewPost from "./admin/NewPost";
import EditPost from "./admin/EditPost";
import CategoriesManager from "./admin/CategoriesManager";
import CommentsManager from "./admin/CommentsManager";
import AuthorsManager from "./admin/AuthorsManager";
import Analytics from "./admin/Analytics";
import Settings from "./admin/Settings";

// Import Protected Route
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1220] flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <Routes>
          {/* ========== PUBLIC ROUTES ========== */}
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<BlogListing />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* ========== ADMIN LOGIN ========== */}
          <Route path="/admin/login" element={<Login />} />
          
          {/* ========== PROTECTED ADMIN ROUTES ========== */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/admin/posts" element={
            <ProtectedRoute><PostsManager /></ProtectedRoute>
          } />
          <Route path="/admin/posts/new" element={
            <ProtectedRoute><NewPost /></ProtectedRoute>
          } />
          <Route path="/admin/posts/edit/:slug" element={
            <ProtectedRoute><EditPost /></ProtectedRoute>
          } />
          <Route path="/admin/categories" element={
            <ProtectedRoute><CategoriesManager /></ProtectedRoute>
          } />
          <Route path="/admin/comments" element={
            <ProtectedRoute><CommentsManager /></ProtectedRoute>
          } />
          <Route path="/admin/authors" element={
            <ProtectedRoute><AuthorsManager /></ProtectedRoute>
          } />
          <Route path="/admin/analytics" element={
            <ProtectedRoute><Analytics /></ProtectedRoute>
          } />
          <Route path="/admin/settings" element={
            <ProtectedRoute><Settings /></ProtectedRoute>
          } />
          
          {/* ========== 404 ROUTE ========== */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
