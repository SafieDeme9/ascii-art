interface ErrorMessageProps {
  children: React.ReactNode;
}

export default function ErrorMessage({ children }: ErrorMessageProps) {
  return (
    <div className="w-full p-10 mb-10 bg-red-100 border border-red-400 text-red-700 rounded">
      {children}
    </div>
  );
}
