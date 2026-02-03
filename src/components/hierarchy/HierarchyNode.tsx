import { FC, useState } from "react";
import { Client, Project, Task } from "../../api/types";

interface HierarchyNodeProps {
  client: Client;
  projects?: Project[];
  tasksByProjectId?: Record<number, Task[]>;
  loading?: boolean;
  error?: string;
}

export const HierarchyNode: FC<HierarchyNodeProps> = ({ client, projects = [], tasksByProjectId = {}, loading, error }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="ml-4">
      <button onClick={() => setIsExpanded(!isExpanded)} className="flex items-center text-left w-full hover:bg-gray-50 p-2 rounded-lg">
        <span className="mr-2 text-gray-400">{isExpanded ? "▼" : "▶"}</span>
        <span className="font-semibold text-gray-900">{client.name}</span>
        {client.status === "inactive" && <span className="ml-2 px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded">Inactive</span>}
      </button>

      {isExpanded && (
        <div className="ml-6 border-l border-gray-200 pl-4">
          {loading ? (
            <div className="py-2 text-sm text-gray-500">Loading projects...</div>
          ) : error ? (
            <div className="py-2 text-sm text-red-600">{error}</div>
          ) : projects.length === 0 ? (
            <div className="py-2 text-sm text-gray-400">No projects</div>
          ) : (
            projects.map((project) => (
              <div key={project.id} className="mt-2">
                <div className="flex items-center p-2 rounded-lg hover:bg-gray-50">
                  <span className="text-gray-500 mr-2">└─</span>
                  <span className="font-medium text-gray-800">{project.name}</span>
                  {project.status === "inactive" && <span className="ml-2 px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded">Inactive</span>}
                </div>

                {tasksByProjectId[project.id] && (
                  <div className="ml-6 border-l border-gray-200 pl-4">
                    {tasksByProjectId[project.id].map((task) => (
                      <div key={task.id} className="mt-1 flex items-center p-2 rounded-lg hover:bg-gray-50">
                        <span className="text-gray-400 mr-2">└─</span>
                        <span className="text-gray-700">{task.name}</span>
                        {task.status === "inactive" && <span className="ml-2 px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded">Inactive</span>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
