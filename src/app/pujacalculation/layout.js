// Internal accounts: keep them out of search engines.
export const metadata = { title: "পূজার হিসাব", robots: { index: false, follow: false } };

export default function Layout({ children }) {
  return children;
}
