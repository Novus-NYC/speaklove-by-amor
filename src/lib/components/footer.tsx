import Link from "next/link";
import { newTab, brand, routes, c, links } from "../content";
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
            <span className="sr-only">{newTab}</span>
          </a>
        ))}
      </div>
    </footer>
  );
}
