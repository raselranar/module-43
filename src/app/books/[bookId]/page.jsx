const page = async ({ params }) => {
  const { bookId } = await params;

  return <div>book id: {bookId}</div>;
};
export default page;
