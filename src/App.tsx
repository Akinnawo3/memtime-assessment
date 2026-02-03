import { FC, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Layout } from "./components/layout/Layout";
import { ClientProjectTree } from "./components/hierarchy/ClientProjectTree";
import { Card } from "./components/ui/Card";
import { TimeEntriesList } from "./components/time-entiries/TimeEntriesList";
import { TimeEntryForm } from "./components/time-entiries/TimeEntriesForm";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const AppContent: FC = () => {
  const [editingEntry, setEditingEntry] = useState<any>(null);

  return (
    <Layout>
      <Routes>
        <Route
          path="/"
          element={
            <Card title="Client Hierarchy" className="mb-6">
              <ClientProjectTree />
            </Card>
          }
        />

        <Route
          path="/time-entries"
          element={
            <div className="space-y-6">
              <Card title="My Time Entries">
                <TimeEntriesList onEditEntry={setEditingEntry} />
              </Card>

              {editingEntry && (
                <Card title="Edit Time Entry">
                  <TimeEntryForm
                    entry={editingEntry}
                    onSuccess={() => {
                      setEditingEntry(null);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    onCancel={() => setEditingEntry(null)}
                  />
                </Card>
              )}
            </div>
          }
        />

        <Route
          path="/new-entry"
          element={
            <Card title="New Time Entry">
              <TimeEntryForm
                onSuccess={() => {
                  alert("Time entry created successfully!");
                }}
              />
            </Card>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

export const App: FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </QueryClientProvider>
  );
};
