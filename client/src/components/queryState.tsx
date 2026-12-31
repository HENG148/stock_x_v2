import { ReactNode } from "react";

interface QueryStateProps {
  isLoading: boolean;
  isError: boolean;
  isEmpty?: boolean;
  loadingText?: string;
  errorText?: string;
  emptyText?: string;
  children: ReactNode;
}

export function QueryState({
  isLoading,
  isError,
  isEmpty = false,
  loadingText = "Loading...",
  errorText = "Something went wrong.",
  emptyText = "Nothing to show yet.",
  children,
}: QueryStateProps) {
  if (isLoading) return <p className="text-sm text-gray-500">{loadingText}</p>;
  if (isError) {
    return (
      <p role="alert" className="text-sm text-red-600">
        {errorText}
      </p>
    );
  }
  if (isEmpty) return <p className="text-sm text-gray-500">{emptyText}</p>;
  return <>{children}</>;
}