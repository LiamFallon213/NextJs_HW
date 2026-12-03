const REPO_URL = "https://github.com/LiamFallon213/NextJs_HW";

// A simple component: one paragraph with the repo link and the final project idea.
// No state or browser-only code, so it doesn't need "use client".
export default function GitHubLink() {
  return (
    <p>
      The code for this site is on GitHub at{" "}
      <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
        {REPO_URL}
      </a>
      . For my final project I&apos;d like to cover{" "}
      {/* TODO: rewrite this in your own words */}
      API interactions and backend logic. I plan to showcase it by{" "}
      Making an akinator style system that is able to guess a "Magic the Gathhering Card"..
    </p>
  );
}
