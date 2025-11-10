"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovie() {
      const res = await fetch(`/api/movies/${id}`);
      const data = await res.json();
      setMovie(data);
      setLoading(false);
    }
    fetchMovie();
  }, [id]);

  if (loading) return <div>กำลังโหลด...</div>;
  if (!movie) return <div>ไม่พบข้อมูลภาพยนตร์</div>;

  return (
    <div
      style={{
        padding: "20px",
        color: "#fff",
        fontFamily: "sans-serif",
        background: "#000",
        minHeight: "100vh",
      }}
    >
      <Link href="/movies" style={{ color: "#0af" }}>
        ← กลับไปหน้าหลัก
      </Link>

      <h1 style={{ marginTop: "20px" }}>{movie.title}</h1>
      <img
        src={movie.image}
        alt={movie.title}
        style={{ width: "300px", borderRadius: "10px", marginTop: "10px" }}
      />
      <p style={{ marginTop: "15px", fontSize: "1.1rem" }}>{movie.detail}</p>
      <p>
        <b>Director:</b> {movie.director}
      </p>
      <p>
        <b>Year:</b> {movie.year}
      </p>
    </div>
  );
}
