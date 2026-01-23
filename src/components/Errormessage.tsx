interface ErrorMessageProps {
  children: React.ReactNode;
}

export default function ErrorMessage({ children }: ErrorMessageProps) {
  return (
    <div className="w-full p-10 mb-10 border-4 bg-red-500 text-white text-center">
      {children}
    </div>
  );
}
