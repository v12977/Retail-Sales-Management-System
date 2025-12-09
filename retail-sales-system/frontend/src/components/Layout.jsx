function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <aside className="w-72 bg-white border-r shadow-sm p-6 hidden md:block">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Filters</h2>

        {/* Placeholder for real filters */}
        <div className="space-y-6 text-gray-700">

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Multi-select Filters</h3>
            <p className="text-sm text-gray-500">(Coming soon)</p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Date Range</h3>
            <p className="text-sm text-gray-500">(Coming soon)</p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Tags</h3>
            <p className="text-sm text-gray-500">(Coming soon)</p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Categories</h3>
            <p className="text-sm text-gray-500">(Coming soon)</p>
          </div>

        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">

        {/* Header */}
        <header className="bg-white shadow p-4">
          <h1 className="text-3xl font-bold text-center text-gray-800">
            Retail Sales Dashboard
          </h1>
        </header>

        {/* Page Content */}
        <main className="p-8">
          {children}
        </main>

      </div>
    </div>
  );
}

export default Layout;
