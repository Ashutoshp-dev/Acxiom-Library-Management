"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import BookList from "../../components/BookList";
import CategoryFilter from "../../components/CategoryFilter";
import { booksData } from "../../data/books";

export default function UserPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [selected, setSelected] = useState("All");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
  }, [status]);

  const available = booksData.filter((b) => b.available);
  const categories = [...new Set(available.map((b) => b.category))];
  const filtered =
    selected === "All"
      ? available
      : available.filter((b) => b.category === selected);

  return (
    <div>
      <Navbar role="user" />
      <h1 className="text-2xl font-bold text-center mt-6">
        Available Books
      </h1>
      <CategoryFilter
        selected={selected}
        setSelected={setSelected}
        categories={categories}
      />
      <BookList books={filtered} isAdmin={false} />
    </div>
  );
}
