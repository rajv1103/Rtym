const AvatarIcon = ({ firstname }) => {
  console.log("AvatarIcon username:", firstname);
  const letter = firstname?.[0]?.toUpperCase() || "U"; // safe check

  return (
    <div className="bg-blue-400 w-10 h-10 rounded-full flex items-center justify-center">
      <span className="text-xl font-medium text-white">{letter}</span>
    </div>
  );
};

export default AvatarIcon;
