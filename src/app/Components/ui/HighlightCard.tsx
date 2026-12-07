
interface HighlightCardProps {
  number: string;
  title: string;
  description: string;
}

export default function HighlightCard({
  number,
  title,
  description,
}: HighlightCardProps) {
  return (
    <div className="cursor-pointer highlight-card min-h-52.5 border-r border-b border-border p-7 md:p-9 lg:p-10 flex flex-col justify-between transition-colors duration-300 hover:bg-mist">
      <span className="text-sm font-semibold text-pink">
        {number}
      </span>

      <div className="mt-6 text">
        <h4 className="font-semibold text-ink">
          {title}
        </h4>

        <p className="mt-2 text-base leading-relaxed text-gray-500">
          {description}
        </p>
      </div>
    </div>
  );
}
