"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/api/movies");
      const data = await res.json();
      setMovies(data);
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) return <div style={{ color: "#fff" }}>กำลังโหลดข้อมูล...</div>;

  return (
    <div
      style={{
        backgroundColor: "#000",
        minHeight: "100vh",
        padding: "40px",
        color: "#fff",
        fontFamily: "Segoe UI, Helvetica, Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "2rem", marginBottom: "20px" }}>
        🍿 Movies 
      </h1>

      {/* GRID Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {movies.map((movie) => (
          <div
            key={movie.id}
            style={{
              backgroundColor: "#111",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 0 10px rgba(0,0,0,0.5)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 0 20px rgba(255,255,255,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 0 10px rgba(0,0,0,0.5)";
            }}
          >
            <img
              src={movie.image}
              alt={movie.title}
              style={{
                width: "100%",
                height: "320px",
                objectFit: "cover",
                borderBottom: "2px solid #222",
              }}
            />
            <div style={{ padding: "15px" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "5px" }}>
                {movie.title}
              </h2>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "#ccc",
                  marginBottom: "10px",
                  minHeight: "40px",
                }}
              >
                {movie.detail.slice(0, 80)}...
              </p>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "#888",
                  marginBottom: "10px",
                }}
              >
                🎬 {movie.director} | 📅 {movie.year}
              </p>

              <Link
                href={`/movies/${movie.id}`}
                style={{
                  display: "inline-block",
                  backgroundColor: "#E50914",
                  color: "#fff",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  fontWeight: "bold",
                  fontSize: "0.9rem",
                  textDecoration: "none",
                  transition: "background 0.3s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#b00610")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#E50914")
                }
              >
                ดูรายละเอียดเพิ่มเติม →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
