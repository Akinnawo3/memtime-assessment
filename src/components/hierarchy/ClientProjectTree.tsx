import { FC, useState } from "react";
import type { Client, Project } from "../../api/types";
import { useClients, useProjects, useTasks } from "../../hooks/useApi";
import { ErrorMessage } from "../ui/ErrorMessage";
import { LoadingSpinner } from "../ui/LoadingSpinner";
import { Pagination } from "../ui/Pagination";

const PAGE_SIZE = 10;

export const ClientProjectTree: FC = () => {
  const [clientPage, setClientPage] = useState(1);
  const [expandedClients, setExpandedClients] = useState<Set<number>>(new Set());

  const {
    data: clients = [],
    isLoading: clientsLoading,
    error: clientsError,
  } = useClients({
    limit: PAGE_SIZE,
    offset: (clientPage - 1) * PAGE_SIZE,
  });

  const toggleClient = (clientId: number) => {
    setExpandedClients((prev) => {
      const next = new Set(prev);
      if (next.has(clientId)) {
        next.delete(clientId);
      } else {
        next.add(clientId);
      }
      return next;
    });
  };

  if (clientsLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (clientsError) {
    return <ErrorMessage title="Failed to load clients" message="There was an error loading the client hierarchy. Please try again." onRetry={() => window.location.reload()} />;
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {clients.map((client) => (
          <ClientNode key={client.id} client={client} isExpanded={expandedClients.has(client.id)} onToggle={() => toggleClient(client.id)} />
        ))}
      </div>

      <Pagination
        currentPage={clientPage}
        totalPages={Math.ceil(100 / PAGE_SIZE)} // Assuming 100 total for demo
        onPageChange={setClientPage}
      />
    </div>
  );
};

interface ClientNodeProps {
  client: Client;
  isExpanded: boolean;
  onToggle: () => void;
}

const ClientNode: FC<ClientNodeProps> = ({ client, isExpanded, onToggle }) => {
  const {
    data: projects = [],
    isLoading: projectsLoading,
    error: projectsError,
  } = useProjects(
    client.id,
    { limit: 100 },
    {
      enabled: isExpanded,
    },
  );

  return (
    <div className="border rounded-lg cursor-pointer">
      <button onClick={onToggle} className="w-full p-4 text-left hover:bg-gray-50 flex items-center justify-between">
        <div className="flex items-center">
          <span className="mr-2">{isExpanded ? "▼" : "▶"}</span>
          <span className="font-semibold">{client.name}</span>
          {client.status === "inactive" && <span className="ml-2 px-2 py-1 text-xs bg-gray-100 rounded">Inactive</span>}
        </div>
        <span className="text-sm text-gray-500">
          {/* {projects.length} project{projects.length !== 1 ? "s" : ""} */}
        </span>
      </button>

      {isExpanded && (
        <div className="pl-8 pr-4 pb-4">
          {projectsLoading ? (
            <div className="py-4 text-center">
              <LoadingSpinner />
            </div>
          ) : projectsError ? (
            <ErrorMessage variant="warning" message="Failed to load projects" />
          ) : projects.length === 0 ? (
            <div className="py-4 text-center text-gray-500">No projects found</div>
          ) : (
            projects.map((project) => <ProjectNode key={project.id} project={project} />)
          )}
        </div>
      )}
    </div>
  );
};

interface ProjectNodeProps {
  project: Project;
}

const ProjectNode: FC<ProjectNodeProps> = ({ project }) => {
  const { data: tasks = [], isLoading: tasksLoading, error: tasksError } = useTasks(project.id, { limit: 100 });

  return (
    <div className="mt-3 border-l-2 border-gray-200 pl-4">
      <div className="flex items-center p-2">
        <span className="font-medium">{project.name}</span>
        {project.status === "inactive" && <span className="ml-2 px-2 py-1 text-xs bg-gray-100 rounded">Inactive</span>}
        <span className="ml-auto text-sm text-gray-500">
          {tasks.length} task{tasks.length !== 1 ? "s" : ""}
        </span>
      </div>

      {tasksLoading ? (
        <div className="pl-4 py-2">
          <LoadingSpinner size="sm" />
        </div>
      ) : tasksError ? (
        <div className="pl-4 py-2 text-sm text-red-600">Failed to load tasks</div>
      ) : (
        tasks.length > 0 && (
          <div className="pl-4 space-y-1">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center p-2 text-sm">
                <span className="text-gray-500 mr-2">•</span>
                <span>{task.name}</span>
                {task.status === "inactive" && <span className="ml-2 px-2 py-0.5 text-xs bg-gray-100 rounded">Inactive</span>}
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
};
