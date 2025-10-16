"use client";
import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import BookList from "../../components/BookList";
import CategoryFilter from "../../components/CategoryFilter";
import { booksData } from "../../data/books";

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [books, setBooks] = useState(booksData);
  const [selected, setSelected] = useState("All");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
  }, [status]);

  const toggleBook = (id) => {
    const updated = books.map((b) =>
      b.id === id ? { ...b, available: !b.available } : b
    );
    setBooks(updated);
  };

  const categories = [...new Set(books.map((b) => b.category))];
  const filtered =
    selected === "All" ? books : books.filter((b) => b.category === selected);

  return (
    <div>
      <Navbar role="admin" />
      <h1 className="text-2xl font-bold text-center mt-6">Manage Books</h1>
      <CategoryFilter
        selected={selected}
        setSelected={setSelected}
        categories={categories}
      />
      <BookList books={filtered} toggleBook={toggleBook} isAdmin={true} />
    </div>
  );
}
