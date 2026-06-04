import { FaProjectDiagram } from 'react-icons/fa';

export const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-1/2 flex-col justify-between bg-gradient-to-br from-indigo-700 via-indigo-800 to-slate-900 p-12 text-white lg:flex">
        <div className="flex items-center gap-3">
          <FaProjectDiagram className="h-10 w-10 text-indigo-200" />
          <span className="text-xl font-bold tracking-tight">Project Manager</span>
        </div>
        <div>
          <h1 className="text-4xl font-bold leading-tight">
            Organize work.
            <br />
            Ship faster.
          </h1>
          <p className="mt-4 max-w-md text-indigo-100">
            Secure authentication powered by your backend API. Sign in to manage
            projects in one place.
          </p>
        </div>
        <p className="text-sm text-indigo-200/80">
          &copy; {new Date().getFullYear()} Project Management
        </p>
      </aside>

      <main className="flex w-full flex-1 items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center lg:hidden">
            <FaProjectDiagram className="mx-auto h-10 w-10 text-indigo-600" />
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-xl shadow-gray-200/50">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
              {subtitle && <p className="mt-2 text-sm text-gray-500">{subtitle}</p>}
            </div>
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
