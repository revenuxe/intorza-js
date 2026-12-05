export default function ServiceHeroHeading({ title }: { title: string }) {
  const forIndex = title.toLowerCase().indexOf(" for ");
  const words = title.trim().split(/\s+/);
  const split = Math.ceil(words.length / 2);
  const main = forIndex > 0 ? title.slice(0, forIndex) : words.slice(0, split).join(" ");
  const accent = forIndex > 0 ? title.slice(forIndex + 1) : words.slice(split).join(" ");
  return (
    <h1 className="service-unified-heading">
      <span>{main}</span>
      {accent && (
        <>
          {" "}
          <span className="service-title-accent">{accent}</span>
        </>
      )}
    </h1>
  );
}
