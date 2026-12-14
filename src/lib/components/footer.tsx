import Link from "next/link";
import { brand, routes, c, links } from "../content";
import { Message } from "./ui";
export default function Footer() {
  return (
    <footer>
      <div>
        <strong>{brand}</strong>
        <p>
          {c.who} · {c.city}
        </p>
        <Message />
      </div>
      <div>
        {routes.map(([href, name]) => (
          <Link key={href} href={href}>
            {name}
          </Link>
        ))}
      </div>
      <div>
        {Object.values(links).map(([url, text]) => (
          <a key={url} target="_blank" rel="noopener noreferrer" href={url}>
            {text}
          </a>
        ))}
      </div>
    </footer>
  );
}
