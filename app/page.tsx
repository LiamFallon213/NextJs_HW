import Link from "next/link";

// Home page: just links to the three assignment pages.
export default function Home() {
  return (
    <div>
      <h1>NextJS Homework</h1>
      <ul>
        <li>
          <Link href="/count">Count</Link> – two counters from one component, using different props
        </li>
        <li>
          <Link href="/githublink">GitHub Link</Link> – link to this project&apos;s repo and my final project idea
        </li>
        <li>
          <Link href="/store">Store</Link> – searchable product table from fakestoreapi.com
        </li>
      </ul>
    </div>
  );
}
