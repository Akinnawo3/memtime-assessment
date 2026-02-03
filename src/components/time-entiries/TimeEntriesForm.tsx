import { FC, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { TimeEntry, TimeEntryFormData } from "../../api/types";
import { useCreateTimeEntry, useUpdateTimeEntry } from "../../hooks/useApi";
import { Button } from "../ui/Button";
import { ErrorMessage } from "../ui/ErrorMessage";

interface TimeEntryFormProps {
  entry?: TimeEntry;
  onSuccess?: () => void;
  onCancel?: () => void;
}

// Helper function to convert datetime-local to ISO string
const toISOString = (datetimeLocal: string): string => {
  return `${datetimeLocal}:00Z`;
};

export const TimeEntryForm: FC<TimeEntryFormProps> = ({ entry, onSuccess, onCancel }) => {
  const [serverError, setServerError] = useState<string>();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TimeEntryFormData>({
    defaultValues: {
      taskId: undefined,
      comment: "",
      start: "",
      end: "",
    },
  });

  const createMutation = useCreateTimeEntry();
  const updateMutation = useUpdateTimeEntry();

  const isLoading = createMutation.isPending || updateMutation.isPending;

  const onSubmit = async (formData: TimeEntryFormData) => {
    setServerError(undefined);

    try {
      const apiData = {
        ...formData,
        start: toISOString(formData.start),
        end: toISOString(formData.end),
        taskId: Number(formData.taskId),
      };

      if (entry) {
        await updateMutation.mutateAsync({ id: entry.id, data: apiData });
      } else {
        await createMutation.mutateAsync(apiData);
      }

      reset({
        taskId: undefined,
        comment: "",
        start: "",
        end: "",
      });

      onSuccess?.();

      navigate("/time-entries");
    } catch (error: any) {
      let errorMessage = "An error occurred";

      if (error?.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error?.data?.error) {
        errorMessage = error.data.error;
      } else if (error?.message) {
        errorMessage = error.message;
      } else if (typeof error === "string") {
        errorMessage = error;
      }

      console.log("Displaying error message:", errorMessage);
      setServerError(errorMessage);
    }
  };

  useEffect(() => {
    if (entry) {
      reset({
        taskId: entry.taskId,
        comment: entry.comment || "",
        start: entry.start ? entry.start.slice(0, 16) : "",
        end: entry.end ? entry.end.slice(0, 16) : "",
      });
    } else {
      reset({
        taskId: undefined,
        comment: "",
        start: "",
        end: "",
      });
    }
  }, [entry, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {serverError && <ErrorMessage message={serverError} variant="error" />}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Task ID</label>
        <input
          type="number"
          {...register("taskId", {
            required: "Task ID is required",
            min: { value: 1, message: "Task ID must be positive" },
            valueAsNumber: true,
          })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
        {errors.taskId && <p className="mt-1 text-sm text-red-600">{errors.taskId.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
        <textarea
          {...register("comment", {
            required: "Comment is required",
            minLength: { value: 3, message: "Comment must be at least 3 characters" },
          })}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
        {errors.comment && <p className="mt-1 text-sm text-red-600">{errors.comment.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
          <input
            type="datetime-local"
            {...register("start", {
              required: "Start time is required",
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.start && <p className="mt-1 text-sm text-red-600">{errors.start.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
          <input
            type="datetime-local"
            {...register("end", {
              required: "End time is required",
              validate: (value, formValues) => {
                if (!value || !formValues.start) return true;
                if (new Date(value) <= new Date(formValues.start)) {
                  return "End time must be after start time";
                }
                return true;
              },
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.end && <p className="mt-1 text-sm text-red-600">{errors.end.message}</p>}
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="primary" loading={isLoading}>
          {entry ? "Update Time Entry" : "Create Time Entry"}
        </Button>
      </div>
    </form>
  );
};
