import { ChevronLeftIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

export function TaskDetail() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const name = searchParams.get("name");
  const description = searchParams.get("description");
  const createdAtString = searchParams.get("createdAt");
  const createdAt = createdAtString ? new Date(createdAtString) : null;

  return (
    <div className="h-screen w-screen bg-slate-500 p-6 flex justify-center">
      <div className="w-[500px] space-y-4">
        <div className="flex justify-center relative mb-6 text-slate-100">
          <button
            onClick={() => navigate(-1)}
            className="absolute left-0 top-0 bottom-0"
          >
            <ChevronLeftIcon />
          </button>
          <h1 className="text-3xl text-slate-100 font bold text-center">
            Task Details
          </h1>
        </div>
        <div className="bg-slate-200 p-4 rounded-md">
          <div className="flex relative">
            <h2 className="text-xl text-slate-700 font-bold">{name}</h2>
            <h3 className="text-l font-bold text-slate-700 absolute right-0 top-0 bottom-0">
              {createdAt?.toLocaleDateString("pt-BR")}
            </h3>
          </div>
          <p className="text-slate-700">{description}</p>
        </div>
      </div>
    </div>
  );
}