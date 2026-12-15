interface PagePlaceholderProps {
  title: string;
  description: string;
}

// Temporary content for routes that exist in the navigation but aren't built yet.
const PagePlaceholder = ({ title, description }: PagePlaceholderProps) => (
  <section className="flex flex-col gap-3 px-6 sm:px-12">
    <h1 className="h1-bold text-dark100_light900">{title}</h1>
    <p className="paragraph-regular text-dark400_light700">{description}</p>
    <p className="body-medium text-light-400">Coming soon.</p>
  </section>
);

export default PagePlaceholder;
