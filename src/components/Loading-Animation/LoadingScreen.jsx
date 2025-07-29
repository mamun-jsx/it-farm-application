const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <div className="w-12 h-12 border-4 border-[#04622E] border-t-transparent border-solid rounded-full animate-spin"></div>
    </div>
  );
};

export default LoadingScreen;
