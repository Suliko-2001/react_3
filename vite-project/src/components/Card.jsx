function Card() {
  return (
    <div className="w-87.5 rounded-2.5 bg-white p-7.75 flex flex-col items-center">
      <span className="text-lg text-[#6E728E] font-bold">Basic</span>
      <span className="text-7xl text-[#4A4D60]"></span>
      <span>$19.99</span>

      <div>
        <div className="w-full h-px bg-[#DBDCE2] mt-3 mb-3"></div>
        <span className="text-[15px] text-[#6E728E] font-bold">Basic</span>
        <span>500 GB Storage</span>
        <div className="w-full h-px bg-[#DBDCE2] mt-3 mb-3"></div>
        <span className="text-[15px] text-[#6E728E] font-bold">Basic</span>
        <span>2 Users Allowed</span>
        <div className="w-full h-px bg-[#DBDCE2] mt-3 mb-3"></div>
        <span className="text-[15px] text-[#6E728E] font-bold">Basic</span>
        <span>Send up to 3 GB</span>
        <div className="w-full h-px bg-[#DBDCE2] mt-3 mb-3"></div>
        <span className="text-[15px] text-[#6E728E] font-bold">Basic</span>
      </div>
    </div>
  );
}
export default Card;
