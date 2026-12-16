/**
 * The price and the answers to people's main worries, in the first screen of a service page.
 * Clarity (Nov-Dec 2026): most visitors never scroll past the first screen, and the FAQ items
 * they tapped most were the same few worries, so these sit right under the headline.
 */
export function HeroQuickFacts({ price, facts }: { price: string; facts: string[] }) {
  return (
    <div className="mb-6 md:mb-8">
      <p className="text-white font-semibold text-lg mb-3">{price}</p>
      <ul className="space-y-1.5">
        {facts.map((f) => (
          <li key={f} className="flex items-start gap-2 text-blue-100 text-base">
            <svg className="w-5 h-5 mt-0.5 shrink-0 text-accent-light" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
            </svg>
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
