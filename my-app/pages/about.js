import Link from "next/link";
import { Card } from "react-bootstrap";
import BookDetails from "@/components/BookDetails";
import PageHeader from "@/components/PageHeader";

export function getStaticProps() {
  return new Promise((resolve, reject) => {
    fetch("https://openlibrary.org/works/OL262460W.json")
      .then((res) => res.json())
      .then((data) => {
        resolve({ props: { book: data } });
      })
      .catch((err) => reject(err));
  });
}

export default function About(props) {
  return (
    <>
      <PageHeader text="About the Developer : Maksim Voronov" />

      <p>
        Hi! I'm a student in the WEB422 course at Seneca Polytechnic, where I'm
        learning how to build modern web applications with React and Next.js.
        This assignment was a great way to practice fetching data from a real
        public API.
      </p>
      <p>
        The book I picked is <strong>The Lost World</strong> by Arthur Conan
        Doyle. I just really like this book. It is funny, especially the
        arguments between Professor Challenger and Professor Summerlee, and
        the characters are great. You can see more of his books on
        the <Link href="/books?author=Arthur Conan Doyle">searching for Arthur Conan Doyle</Link>.
      </p>

      <BookDetails book={props.book} workId="OL262460W" showFavouriteBtn={false} />
    </>
  );
}