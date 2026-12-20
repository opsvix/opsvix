
const Grid = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="  w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 gap-y-15 ">
      {children}
    </div>
  );
};

export default Grid;