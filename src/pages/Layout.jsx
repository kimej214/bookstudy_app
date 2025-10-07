import { Link, Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 헤더 */}
      <header className="py-4">
        <nav className="flex justify-center gap-6">
          <Link to="/">Home</Link>
          <Link to="/Counter">Counter</Link>
          <Link to="/TodoApp">TodoList</Link>
          <Link to="/Diary">Diary</Link>
        </nav>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="flex-grow px-4">
        <Outlet />
      </main>

      {/* 푸터 */}
      <footer className="fixed bottom-0 left-0 w-full bg-black text-white py-4 text-center">
        &copy; 2025
      </footer>
    </div>
  );
};

export default Layout;
