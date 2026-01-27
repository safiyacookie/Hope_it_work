interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
}

export default function StatCard({
  title,
  value,
  description,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-lg p-5 shadow-sm">
      <p className="text-sm text-gray-500 mb-1">{title}</p>

      <h2 className="text-2xl font-semibold">
        {typeof value === "number"
          ? value.toLocaleString("id-ID")
          : value}
      </h2>

      <p className="text-xs text-gray-400 mt-1">{description}</p>
    </div>
  );
}
