import { isSponsoredHref, trackBrandUrl } from "@/lib/brandAffiliates";

function outboundLink(href: string, label: string, key: string) {
  const tracked = trackBrandUrl(href);
  const sponsored = isSponsoredHref(tracked);
  return (
    <a
      key={key}
      href={tracked}
      className="underline decoration-teal underline-offset-4"
      target="_blank"
      rel={sponsored ? "sponsored nofollow noopener" : "noopener noreferrer"}
    >
      {label}
    </a>
  );
}

export function RichText({ text }: { text: string }) {
  const parts = text.split(
    /(\[[^\]]+\]\(https?:\/\/[^)\s]+\)|https?:\/\/[^\s]+|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi,
  );
  return (
    <p>
      {parts.map((part, index) => {
        const markdownLink = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/i);
        if (markdownLink) {
          return outboundLink(markdownLink[2], markdownLink[1], `${markdownLink[2]}-${index}`);
        }
        if (part.startsWith("http")) {
          const bare = part.replace(/[.,)]$/, "");
          return (
            <span key={`${bare}-${index}`}>
              {outboundLink(bare, bare, `${bare}-${index}`)}
              {part.slice(bare.length)}
            </span>
          );
        }
        if (part.includes("@")) {
          return (
            <a key={`${part}-${index}`} href={`mailto:${part}`} className="underline decoration-teal underline-offset-4">
              {part}
            </a>
          );
        }
        return <span key={`${part.slice(0, 12)}-${index}`}>{part}</span>;
      })}
    </p>
  );
}
