import Logo from "@/components/logo";

export default function NotFound() {
    return (
      <div className="flex flex-col justify-center items-center text-center min-h-screen p-10">
        <Logo  />
            <h1 className="text-3xl font-bold mt-4">404 - Page Not Found</h1>
        <p className="mt-4 items-center">The page you're looking for does not exist.</p>
      </div>
    );
  }