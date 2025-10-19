interface JobCardProps {
  id: number;
  company: string;
  position: string;
  status: string;
  onDelete: (id: number) => void;
}

export default function JobCard({
  id,
  company,
  position,
  status,
  onDelete,
}: JobCardProps) {
  return (
    <div className="border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
      <h2 className="text-2xl font-semibold">{company}</h2>
      <p className="text-gray-600 mt-2">{position}</p>
      <span className="inline-block mt-4 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
        {status}
      </span>
      <button
        className="mt-4 inline-block bg-red-600 text-white py-1 px-4 rounded-lg hover:bg-red-700 transition-colors align-right"
        onClick={() => onDelete(id)}
        title="Delete application"
      >
        Delete
      </button>
    </div>
  );
}
