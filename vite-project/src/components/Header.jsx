function Header() {
  return (
    <>
      <header className="flex flex-col justify-center items-center pt-17.75">
        <h1 className="">Our Pricing</h1>
        <div className="flex gap-6 mt-10">
          <span className="text-[#6E728E]">Annually</span>
          <label className="relative inline-flex items-center cursor-pointer text-gray-900 gap-3">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-indigo-600 transition-colors duration-200"></div>
            <span className="dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5"></span>
          </label>
          <span>Monthly</span>
        </div>
      </header>
    </>
  );
}

export default Header;
