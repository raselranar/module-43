import BooksCard from "./BooksCard";
const BooksPage = async () => {
  const res = await fetch("http://localhost:4000/books");
  const data = await res.json();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-4 mt-8">
      {data.map((item) => (
        <BooksCard key={item.id} data={item} />
      ))}
    </div>
  );
};
export default BooksPage;
